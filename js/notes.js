/* Universal Notes Management System.
   - Reuses the existing Supabase client and owner-role RLS/Storage policies.
   - Never exposes privileged keys or stores PDF binaries in PostgreSQL or workspace snapshots.
   - Serves published PDFs via short-lived signed URLs (5 minutes). */
const subjectNotes = (() => {
  const BUCKET = 'subject-notes';
  const MAX_BYTES = 52428800; // 50 MiB (default Supabase tier-safe limit)
  const SIGNED_URL_TTL = 300; // 5 minutes
  const VALID_SUBJECTS = new Set(['DB', 'CN', 'SE', 'ML', 'BS', 'ERP', 'CO']);

  let cache = []; // All rows visible to current user (owner: draft+published, student: published only)
  let loaded = false;
  let loadingPromise = null;
  let lastError = null;
  let schemaMissing = false;
  let activeViewer = null;
  let uploaderBusy = false;

  const subjectName = c => (typeof S !== 'undefined' && S[c]?.[0]) || c;
  const isOwner = () => typeof account !== 'undefined' && !!account.isOwner;
  const getClient = () => (typeof account !== 'undefined' ? account.client : null);
  const escHtml = v => (typeof esc === 'function' ? esc(v) : String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'));
  const notify = msg => (typeof toast === 'function' ? toast(msg) : undefined);

  function uuid() {
    if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, ch => {
      const r = Math.floor(Math.random() * 16);
      return (ch === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
  }

  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(n < 10240 ? 1 : 0) + ' KB';
    return (n / (1024 * 1024)).toFixed(n < 10 * 1024 * 1024 ? 1 : 0) + ' MB';
  }

  function titleFromFilename(name) {
    const base = String(name || 'Untitled PDF').replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
    return (base || 'Untitled PDF').slice(0, 200);
  }

  function buildStoragePath(subjectCode, docId, fileId) {
    const code = String(subjectCode || '').toUpperCase();
    if (!VALID_SUBJECTS.has(code)) throw Error('Invalid subject code.');
    const idRe = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
    if (!idRe.test(docId) || !idRe.test(fileId)) throw Error('Invalid identifier.');
    return `${code}/${docId}/${fileId}.pdf`;
  }

  function isValidStoragePath(p) {
    return typeof p === 'string' &&
      !p.includes('..') &&
      /^(DB|CN|SE|ML|BS|ERP|CO)\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\.pdf$/.test(p);
  }

  async function hasPdfSignature(file) {
    try {
      if (!file || typeof file.slice !== 'function') return false;
      const head = await file.slice(0, 5).arrayBuffer();
      const bytes = new Uint8Array(head);
      // PDF magic bytes: %PDF- (0x25 0x50 0x44 0x46 0x2D)
      return bytes.length >= 5 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46 && bytes[4] === 0x2d;
    } catch {
      return false;
    }
  }

  async function validatePdfFile(file) {
    if (!file) return { ok: false, error: 'No file selected.' };
    const name = String(file.name || '').trim();
    if (!/\.pdf$/i.test(name)) return { ok: false, error: `"${name || 'File'}" must have a .pdf extension.` };
    const mime = String(file.type || '').toLowerCase();
    if (mime && mime !== 'application/pdf') return { ok: false, error: `"${name}" is not a PDF (detected type: ${mime}).` };
    if (!Number.isFinite(file.size) || file.size <= 0) return { ok: false, error: `"${name}" is empty.` };
    if (file.size > MAX_BYTES) return { ok: false, error: `"${name}" exceeds the ${formatBytes(MAX_BYTES)} limit (${formatBytes(file.size)}).` };
    const sigOk = await hasPdfSignature(file);
    if (!sigOk) return { ok: false, error: `"${name}" failed PDF signature validation (%PDF- header missing).` };
    return { ok: true, name, size: file.size, mime: 'application/pdf' };
  }

  function chaptersFor(subjectCode) {
    const k = typeof courseView === 'function' ? courseView(subjectCode) : null;
    const loadedCourse = typeof loadedCourses !== 'undefined' ? loadedCourses.get(subjectCode) : null;
    const course = k || loadedCourse;
    if (course?.units?.length) {
      return course.units.map(u => ({ id: String(u.id || `ch${u.number}`), label: `Chapter ${u.number}: ${u.title}`, number: u.number }));
    }
    const seed = typeof SUBJECTS !== 'undefined' ? SUBJECTS[subjectCode] : null;
    if (seed?.chapters?.length) {
      return seed.chapters.map((ch, idx) => ({ id: String(ch.id || `ch${idx + 1}`), label: ch.title, number: idx + 1 }));
    }
    return [];
  }

  function chapterLabel(subjectCode, chapterId) {
    if (!chapterId) return '';
    const ch = chaptersFor(subjectCode).find(x => x.id === chapterId || String(x.number) === String(chapterId));
    return ch ? ch.label : String(chapterId);
  }

  function sortNotes(list) {
    return [...list].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || String(b.created_at || '').localeCompare(String(a.created_at || '')));
  }

  function isMissingTableError(err) {
    const msg = String(err?.message || err?.details || '');
    return err?.code === '42P01' || err?.code === 'PGRST205' ||
      /relation\s+["']?(?:public\.)?subject_notes["']?\s+does not exist/i.test(msg) ||
      /could not find the table\s+["']?(?:public\.)?subject_notes["']?/i.test(msg);
  }

  function reset() {
    cache = [];
    loaded = false;
    loadingPromise = null;
    lastError = null;
    schemaMissing = false;
    uploaderBusy = false;
    closeViewer();
  }

  async function refresh(force = false) {
    const client = getClient();
    if (!client) return [];
    if (loaded && !force) return cache;
    if (loadingPromise && !force) return loadingPromise;
    loadingPromise = (async () => {
      try {
        lastError = null;
        schemaMissing = false;
        const { data, error } = await client
          .from('subject_notes')
          .select('id,subject_code,chapter_id,title,description,storage_path,original_filename,mime_type,size_bytes,status,sort_order,created_by,created_at,updated_at,published_at')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false });
        if (error) throw error;
        cache = sortNotes(Array.isArray(data) ? data : []);
        loaded = true;
        refreshSubjectTabs();
        return cache;
      } catch (err) {
        lastError = err;
        if (isMissingTableError(err)) schemaMissing = true;
        return cache;
      } finally {
        loadingPromise = null;
      }
    })();
    return loadingPromise;
  }

  function publishedFor(subjectCode) {
    return sortNotes(cache.filter(n => n.status === 'published' && (!subjectCode || n.subject_code === subjectCode)));
  }

  function allFor(subjectCode) {
    if (!isOwner()) return publishedFor(subjectCode);
    return sortNotes(cache.filter(n => !subjectCode || n.subject_code === subjectCode));
  }

  function hasPublished(subjectCode) {
    return cache.some(n => n.subject_code === subjectCode && n.status === 'published');
  }

  function byId(id) {
    return cache.find(n => n.id === id) || null;
  }

  function refreshSubjectTabs() {
    const tabsEl = typeof document !== 'undefined' ? document.querySelector('.subject-tabs') : null;
    if (!tabsEl || typeof route !== 'string') return;
    const [p, c, focus] = route.split('/');
    if (p !== 'subjects' || !VALID_SUBJECTS.has(c)) return;
    const pages = typeof getSubjectPages === 'function' ? getSubjectPages(c) : [];
    if (!pages.length) return;
    const active = pages.some(([id]) => id === focus) ? focus : (focus === 'notes' ? 'notes' : 'overview');
    tabsEl.innerHTML = pages.map(([id, label]) => `<button data-go="subjects/${c}/${id}" ${active === id ? 'aria-current="page"' : ''}>${label}</button>`).join('');
  }

  async function uploadObject(path, file, onProgress) {
    const client = getClient();
    if (!client) throw Error('Not signed in.');
    if (!isValidStoragePath(path)) throw Error('Invalid storage path.');
    const cfg = window.MISSION9_CONFIG || {};
    const useXhr = typeof XMLHttpRequest === 'function' && cfg.url && cfg.publishableKey && typeof client.auth?.getSession === 'function';

    if (useXhr) {
      const { data: sessData } = await client.auth.getSession();
      const token = sessData?.session?.access_token;
      if (!token) throw Error('Session expired. Please sign in again.');
      const url = `${cfg.url.replace(/\/$/, '')}/storage/v1/object/${BUCKET}/${path.split('/').map(encodeURIComponent).join('/')}`;
      return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', url, true);
        xhr.setRequestHeader('Authorization', 'Bearer ' + token);
        xhr.setRequestHeader('apikey', cfg.publishableKey);
        xhr.setRequestHeader('Content-Type', 'application/pdf');
        xhr.setRequestHeader('x-upsert', 'false');
        xhr.upload.onprogress = e => {
          if (e.lengthComputable && typeof onProgress === 'function') {
            onProgress(Math.round((e.loaded / e.total) * 100));
          }
        };
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            if (typeof onProgress === 'function') onProgress(100);
            resolve({ path });
          } else {
            let msg = `Upload failed (HTTP ${xhr.status}).`;
            try {
              const parsed = JSON.parse(xhr.responseText);
              if (parsed?.message || parsed?.error) msg = parsed.message || parsed.error;
            } catch {}
            reject(Error(msg));
          }
        };
        xhr.onerror = () => reject(Error('Network error while uploading PDF.'));
        xhr.send(file);
      });
    }

    const { error } = await client.storage.from(BUCKET).upload(path, file, { contentType: 'application/pdf', upsert: false });
    if (error) throw error;
    if (typeof onProgress === 'function') onProgress(100);
    return { path };
  }

  async function removeObject(path) {
    const client = getClient();
    if (!client || !isValidStoragePath(path)) return { error: null };
    const { error } = await client.storage.from(BUCKET).remove([path]);
    return { error: error || null };
  }

  async function getSignedUrl(noteOrPath, downloadName = '') {
    const client = getClient();
    if (!client) throw Error('Not signed in.');
    const path = typeof noteOrPath === 'string' ? noteOrPath : noteOrPath?.storage_path;
    if (!isValidStoragePath(path)) throw Error('Invalid document path.');
    const opts = downloadName ? { download: downloadName } : undefined;
    const { data, error } = await client.storage.from(BUCKET).createSignedUrl(path, SIGNED_URL_TTL, opts);
    if (error || !data?.signedUrl) throw error || Error('Could not generate a secure document link.');
    return data.signedUrl;
  }

  async function downloadNote(note) {
    if (!note) return;
    try {
      const safeName = String(note.original_filename || (note.title || 'notes') + '.pdf').replace(/[^\w.\- ]+/g, '_');
      const url = await getSignedUrl(note, safeName);
      const a = document.createElement('a');
      a.href = url;
      a.download = safeName;
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      notify(err?.message || 'Could not download PDF.');
    }
  }

  async function createNote({ file, subjectCode, chapterId = null, title, description = '', status = 'draft', onProgress }) {
    if (!isOwner()) throw Error('Owner access required.');
    const check = await validatePdfFile(file);
    if (!check.ok) throw Error(check.error);
    const code = String(subjectCode || '').toUpperCase();
    if (!VALID_SUBJECTS.has(code)) throw Error('Select a valid subject.');
    const cleanTitle = String(title || '').trim().slice(0, 200);
    if (!cleanTitle) throw Error('Document title is required.');
    const cleanStatus = status === 'published' ? 'published' : 'draft';
    const docId = uuid();
    const fileId = uuid();
    const storagePath = buildStoragePath(code, docId, fileId);
    const existing = allFor(code);
    const maxOrder = existing.reduce((m, n) => Math.max(m, n.sort_order ?? 0), -1);

    await uploadObject(storagePath, file, onProgress);

    const client = getClient();
    const payload = {
      id: docId,
      subject_code: code,
      chapter_id: chapterId ? String(chapterId).trim() : null,
      title: cleanTitle,
      description: String(description || '').trim().slice(0, 2000),
      storage_path: storagePath,
      original_filename: check.name.slice(0, 255),
      mime_type: 'application/pdf',
      size_bytes: check.size,
      status: cleanStatus,
      sort_order: maxOrder + 1
    };

    try {
      const { data, error } = await client.from('subject_notes').insert(payload).select().single();
      if (error) throw error;
      cache = sortNotes([...cache, data]);
      loaded = true;
      refreshSubjectTabs();
      return data;
    } catch (err) {
      // Clean up orphaned Storage object if metadata insert fails.
      await removeObject(storagePath).catch(() => {});
      throw err;
    }
  }

  async function updateNote(id, patch) {
    if (!isOwner()) throw Error('Owner access required.');
    const client = getClient();
    const allowed = {};
    if (patch.title !== undefined) {
      const t = String(patch.title).trim().slice(0, 200);
      if (!t) throw Error('Title cannot be empty.');
      allowed.title = t;
    }
    if (patch.description !== undefined) allowed.description = String(patch.description).trim().slice(0, 2000);
    if (patch.subject_code !== undefined) {
      const c = String(patch.subject_code).toUpperCase();
      if (!VALID_SUBJECTS.has(c)) throw Error('Invalid subject code.');
      allowed.subject_code = c;
    }
    if (patch.chapter_id !== undefined) allowed.chapter_id = patch.chapter_id ? String(patch.chapter_id).trim() : null;
    if (patch.status !== undefined) allowed.status = patch.status === 'published' ? 'published' : 'draft';
    if (patch.sort_order !== undefined) allowed.sort_order = Math.max(0, Math.floor(Number(patch.sort_order) || 0));

    const { data, error } = await client.from('subject_notes').update(allowed).eq('id', id).select().single();
    if (error) throw error;
    cache = sortNotes(cache.map(n => n.id === id ? data : n));
    refreshSubjectTabs();
    return data;
  }

  async function replaceNoteFile(note, file, onProgress) {
    if (!isOwner()) throw Error('Owner access required.');
    if (!note?.id) throw Error('Document not found.');
    const check = await validatePdfFile(file);
    if (!check.ok) throw Error(check.error);

    const oldPath = note.storage_path;
    const newPath = buildStoragePath(note.subject_code, note.id, uuid());
    await uploadObject(newPath, file, onProgress);

    const client = getClient();
    try {
      const { data, error } = await client
        .from('subject_notes')
        .update({
          storage_path: newPath,
          original_filename: check.name.slice(0, 255),
          mime_type: 'application/pdf',
          size_bytes: check.size
        })
        .eq('id', note.id)
        .select()
        .single();
      if (error) throw error;
      cache = sortNotes(cache.map(n => n.id === note.id ? data : n));
      // Safely remove superseded file after metadata now points to the new object.
      const { error: rmErr } = await removeObject(oldPath);
      return { note: data, cleanupWarning: rmErr ? 'New PDF saved, but the superseded file could not be removed automatically.' : null };
    } catch (err) {
      // Preserve existing document and remove the newly uploaded file.
      await removeObject(newPath).catch(() => {});
      throw err;
    }
  }

  async function deleteNote(note) {
    if (!isOwner()) throw Error('Owner access required.');
    if (!note?.id) throw Error('Document not found.');
    const client = getClient();
    // Delete storage object first so no file remains accessible if metadata deletion succeeds.
    const { error: storageErr } = await removeObject(note.storage_path);
    if (storageErr && !/not found/i.test(String(storageErr.message || ''))) {
      const err = Error('Could not remove the PDF file from storage. Retry deletion.');
      err.partial = 'storage';
      throw err;
    }
    const { error: dbErr } = await client.from('subject_notes').delete().eq('id', note.id);
    if (dbErr) {
      const err = Error('PDF file removed, but deleting the database record failed. Click retry to finish.');
      err.partial = 'database';
      throw err;
    }
    cache = cache.filter(n => n.id !== note.id);
    refreshSubjectTabs();
    return true;
  }

  async function reorderNotes(subjectCode, orderedIds) {
    if (!isOwner()) throw Error('Owner access required.');
    const updates = orderedIds.map((id, idx) => updateNote(id, { sort_order: idx }));
    await Promise.all(updates);
    return allFor(subjectCode);
  }

  // ---- In-site PDF Viewer ----
  function closeViewer() {
    const prev = activeViewer?.previousFocus;
    if (activeViewer?.el) {
      if (document.fullscreenElement === activeViewer.el) {
        document.exitFullscreen?.().catch(() => {});
      }
      activeViewer.el.remove();
    }
    if (activeViewer?.keyHandler) document.removeEventListener('keydown', activeViewer.keyHandler);
    activeViewer = null;
    try { if (prev && prev.isConnected) prev.focus({ preventScroll: true }); } catch {}
  }

  async function openViewer(note) {
    if (!note) return;
    const previousFocus = document.activeElement;
    closeViewer();
    const el = document.createElement('div');
    el.className = 'notes-viewer';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', note.title || 'PDF Viewer');
    const chLabel = chapterLabel(note.subject_code, note.chapter_id);
    el.innerHTML = `
      <div class="notes-viewer-bar">
        <div class="notes-viewer-left">
          <button type="button" data-nv-close aria-label="Back">← Back</button>
          <div class="notes-viewer-title">
            <strong>${escHtml(note.title)}</strong>
            <small>${escHtml(subjectName(note.subject_code))}${chLabel ? ' · ' + escHtml(chLabel) : ''} · ${formatBytes(note.size_bytes)}</small>
          </div>
        </div>
        <div class="notes-viewer-actions">
          <button type="button" data-nv-full aria-label="Toggle fullscreen">Fullscreen</button>
          <button type="button" data-nv-download class="cta">Download PDF</button>
          <a class="btn" data-nv-open target="_blank" rel="noopener noreferrer" hidden>Open in new tab ↗</a>
        </div>
      </div>
      <div class="notes-viewer-body">
        <div class="notes-viewer-status" data-nv-status>
          <strong>Loading PDF…</strong>
          <small class="mu">Generating a secure short-lived view link.</small>
        </div>
      </div>
      <div class="notes-viewer-fallback">
        <span>If the PDF does not display inline on your device, use <b>Open in new tab</b> or <b>Download PDF</b>.</span>
        <span>${note.status === 'draft' ? 'Draft preview · owner only' : 'Published note'}</span>
      </div>`;
    document.body.appendChild(el);
    el.querySelector('[data-nv-close]')?.focus?.({ preventScroll: true });

    const keyHandler = e => {
      if (e.key === 'Escape' && document.fullscreenElement !== el) {
        closeViewer();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = [...el.querySelectorAll('button:not([disabled]), a[href]:not([hidden]), iframe, [tabindex]:not([tabindex="-1"])')]
          .filter(n => n.offsetParent !== null || n.tagName === 'IFRAME');
        if (!focusables.length) return;
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (!el.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', keyHandler);
    activeViewer = { el, note, keyHandler, previousFocus };

    el.querySelector('[data-nv-close]').onclick = closeViewer;
    el.querySelector('[data-nv-download]').onclick = () => downloadNote(note);
    el.querySelector('[data-nv-full]').onclick = () => {
      if (document.fullscreenElement === el) document.exitFullscreen?.().catch(() => {});
      else el.requestFullscreen?.().catch(() => notify('Fullscreen is not available on this device.'));
    };

    const body = el.querySelector('.notes-viewer-body');
    const openLink = el.querySelector('[data-nv-open]');
    const loadPdf = async () => {
      body.innerHTML = `<div class="notes-viewer-status"><strong>Loading PDF…</strong><small class="mu">Generating a secure short-lived view link.</small></div>`;
      try {
        const url = await getSignedUrl(note);
        if (!activeViewer || activeViewer.el !== el) return;
        openLink.href = url;
        openLink.hidden = false;
        body.innerHTML = `<iframe class="notes-viewer-frame" title="${escHtml(note.title)}" src="${escHtml(url)}#view=FitH" allow="fullscreen"></iframe>`;
      } catch (err) {
        if (!activeViewer || activeViewer.el !== el) return;
        body.innerHTML = `<div class="notes-viewer-status">
          <strong>Could not open PDF</strong>
          <small class="mu">${escHtml(err?.message || 'The secure link could not be created. Check your connection and try again.')}</small>
          <div class="row" style="gap:8px;justify-content:center;">
            <button type="button" class="cta" data-nv-retry>Retry</button>
            <button type="button" data-nv-dl-err>Download instead</button>
          </div>
        </div>`;
        body.querySelector('[data-nv-retry]').onclick = loadPdf;
        body.querySelector('[data-nv-dl-err]').onclick = () => downloadNote(note);
      }
    };
    loadPdf();
  }

  // ---- Student-facing Subject Notes page ----
  function noteCardHtml(n) {
    const ch = chapterLabel(n.subject_code, n.chapter_id);
    return `<article class="notes-card" data-note-id="${escHtml(n.id)}">
      <div class="notes-card-top">
        <div class="notes-pdf-badge is-published" aria-hidden="true">PDF</div>
        <div>
          <h4>${escHtml(n.title)}</h4>
          ${n.description ? `<p class="mu">${escHtml(n.description)}</p>` : ''}
          <div class="notes-card-meta">
            ${ch ? `<span>${escHtml(ch)}</span>` : ''}
            <span>${formatBytes(n.size_bytes)}</span>
          </div>
        </div>
      </div>
      <div class="notes-card-actions">
        <button type="button" class="cta" data-note-read="${escHtml(n.id)}">Read PDF</button>
        <button type="button" data-note-dl="${escHtml(n.id)}">Download ↓</button>
      </div>
    </article>`;
  }

  function renderSubjectNotes(subjectCode) {
    return `<div class="notes-subject-wrap" id="subject-notes-view" data-subject="${escHtml(subjectCode)}">
      <section class="glass">
        <div class="k">Subject notes</div>
        <h3>${escHtml(subjectName(subjectCode))} Notes</h3>
        <p class="mu">Published PDF study notes managed by your course instructor.</p>
        <div id="subject-notes-body" aria-live="polite" style="margin-top:14px;">
          <p class="mu">Loading notes…</p>
        </div>
      </section>
    </div>`;
  }

  async function mountSubjectNotes(root, subjectCode) {
    const body = root?.querySelector('#subject-notes-body');
    if (!body) return;
    const draw = () => {
      if (!body.isConnected) return;
      if (schemaMissing) {
        body.innerHTML = `<div class="notes-empty-state">
          <div class="notes-pdf-badge" aria-hidden="true">PDF</div>
          <h3>No notes have been uploaded yet</h3>
          <p class="mu">Notes storage is being set up for this subject. Please check back later.</p>
        </div>`;
        return;
      }
      if (lastError && !loaded) {
        body.innerHTML = `<div class="notes-alert is-error">
          <strong>Could not load notes.</strong> ${escHtml(lastError.message || 'Check your connection and try again.')}
          <div style="margin-top:10px;"><button type="button" data-notes-retry>Retry</button></div>
        </div>`;
        return;
      }
      const docs = publishedFor(subjectCode);
      if (!docs.length) {
        body.innerHTML = `<div class="notes-empty-state">
          <div class="notes-pdf-badge" aria-hidden="true">PDF</div>
          <h3>No notes have been uploaded yet</h3>
          <p class="mu">No study notes have been published for ${escHtml(subjectName(subjectCode))} yet. Kindly wait for your instructor to upload them.</p>
        </div>`;
        return;
      }
      const hasChapters = docs.some(d => d.chapter_id);
      if (!hasChapters) {
        body.innerHTML = `<div class="notes-card-grid">${docs.map(noteCardHtml).join('')}</div>`;
      } else {
        const groups = new Map();
        for (const d of docs) {
          const key = d.chapter_id || '__general__';
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(d);
        }
        const keys = [...groups.keys()].sort((a, b) => a === '__general__' ? 1 : b === '__general__' ? -1 : a.localeCompare(b));
        body.innerHTML = keys.map(k => {
          const label = k === '__general__' ? 'General notes' : chapterLabel(subjectCode, k);
          return `<div class="notes-chapter-group"><h4>${escHtml(label)}</h4><div class="notes-card-grid">${groups.get(k).map(noteCardHtml).join('')}</div></div>`;
        }).join('<hr style="border:0;border-top:1px solid var(--line);margin:18px 0;">');
      }
    };

    body.onclick = e => {
      if (e.target.closest('[data-notes-retry]')) {
        body.innerHTML = '<p class="mu">Loading notes…</p>';
        refresh(true).then(draw);
        return;
      }
      const readId = e.target.closest('[data-note-read]')?.dataset.noteRead;
      if (readId) { openViewer(byId(readId)); return; }
      const dlId = e.target.closest('[data-note-dl]')?.dataset.noteDl;
      if (dlId) downloadNote(byId(dlId));
    };

    await refresh(!loaded);
    draw();
  }

  // ---- Creator Console: Notes Manager (owner only) ----
  function renderManager() {
    if (!isOwner()) return '';
    const subjects = (typeof THEORY !== 'undefined' ? THEORY : ['DB', 'CN', 'SE', 'ML', 'BS', 'ERP', 'CO']);
    return `<div class="notes-manager" id="notes-manager">
      <section class="glass student-section">
        <div class="notes-toolbar">
          <label>Subject
            <select id="nm-subject">
              ${subjects.map(c => `<option value="${escHtml(c)}">${escHtml(c)} — ${escHtml(subjectName(c))}</option>`).join('')}
            </select>
          </label>
          <div class="notes-counts" id="nm-counts">
            <span class="notes-pill">Loading…</span>
          </div>
        </div>
        <div id="nm-banner" style="margin-top:12px;"></div>
      </section>

      <section class="glass student-section">
        <h3>Upload PDF notes</h3>
        <p class="mu" style="margin-bottom:12px;">Select one or more PDF files (max ${formatBytes(MAX_BYTES)} each). Files are stored privately in Supabase Storage and served via short-lived links.</p>
        <div id="nm-dropzone" class="notes-dropzone" tabindex="0" role="button" aria-label="Drag and drop PDF files or click to browse">
          <div class="notes-dropzone-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          </div>
          <strong>Drag &amp; drop PDFs here</strong>
          <small>or click to browse your computer · PDF only · multiple files supported</small>
          <button type="button" class="btn" id="nm-browse" style="margin-top:4px;">Browse files</button>
          <input type="file" id="nm-file-input" accept=".pdf,application/pdf" multiple hidden>
        </div>

        <div id="nm-queue" class="notes-queue"></div>
        <div id="nm-progress" class="notes-progress-wrap" hidden></div>
        <div id="nm-upload-status" aria-live="polite" style="margin-top:10px;"></div>

        <div class="notes-queue-actions" id="nm-upload-actions" hidden>
          <button type="button" class="cta" id="nm-upload-publish">Upload &amp; Publish</button>
          <button type="button" class="btn" id="nm-upload-draft">Save as Draft</button>
          <button type="button" class="btn" id="nm-clear-queue">Clear selection</button>
        </div>
      </section>

      <section class="glass student-section">
        <div class="row" style="align-items:center;margin-bottom:8px;">
          <h3 style="margin:0;">Published documents</h3>
          <button type="button" class="btn" id="nm-refresh">Refresh</button>
        </div>
        <div id="nm-published" class="notes-list"><p class="mu">Loading…</p></div>
      </section>

      <section class="glass student-section">
        <h3 style="margin:0 0 8px;">Draft documents</h3>
        <div id="nm-drafts" class="notes-list"><p class="mu">Loading…</p></div>
      </section>

      <input type="file" id="nm-replace-input" accept=".pdf,application/pdf" hidden>
    </div>`;
  }

  function mountManager() {
    const root = document.getElementById('notes-manager');
    if (!root || !isOwner()) return;
    const subSel = root.querySelector('#nm-subject');
    const countsEl = root.querySelector('#nm-counts');
    const bannerEl = root.querySelector('#nm-banner');
    const dropzone = root.querySelector('#nm-dropzone');
    const browseBtn = root.querySelector('#nm-browse');
    const fileInput = root.querySelector('#nm-file-input');
    const queueEl = root.querySelector('#nm-queue');
    const progressEl = root.querySelector('#nm-progress');
    const statusEl = root.querySelector('#nm-upload-status');
    const actionsEl = root.querySelector('#nm-upload-actions');
    const btnPublish = root.querySelector('#nm-upload-publish');
    const btnDraft = root.querySelector('#nm-upload-draft');
    const btnClear = root.querySelector('#nm-clear-queue');
    const btnRefresh = root.querySelector('#nm-refresh');
    const pubEl = root.querySelector('#nm-published');
    const draftEl = root.querySelector('#nm-drafts');
    const replaceInput = root.querySelector('#nm-replace-input');

    let subject = subSel.value;
    let queue = []; // { id, file, title, description, chapterId, error }
    let replacingNote = null;

    const live = () => root.isConnected && isOwner();

    function chapterOptions(selectedId = '') {
      const chs = chaptersFor(subject);
      return `<option value="">No chapter (general)</option>` +
        chs.map(ch => `<option value="${escHtml(ch.id)}" ${ch.id === selectedId ? 'selected' : ''}>${escHtml(ch.label)}</option>`).join('');
    }

    function renderQueue() {
      actionsEl.hidden = queue.length === 0;
      const validCount = queue.filter(item => !item.error).length;
      btnPublish.disabled = uploaderBusy || validCount === 0;
      btnDraft.disabled = uploaderBusy || validCount === 0;
      btnClear.disabled = uploaderBusy;

      queueEl.innerHTML = queue.map((item, idx) => `
        <div class="notes-queue-item" data-qid="${escHtml(item.id)}">
          <div class="notes-queue-head">
            <div style="display:flex;gap:8px;align-items:center;min-width:0;">
              <span class="notes-pill ${item.error ? '' : 'is-published'}">${item.error ? 'Rejected' : 'PDF ready'}</span>
              <strong style="overflow-wrap:anywhere;">${escHtml(item.file.name)}</strong>
              <small class="mu">${formatBytes(item.file.size)}</small>
            </div>
            <button type="button" class="btn" data-qremove="${idx}" ${uploaderBusy ? 'disabled' : ''}>Remove</button>
          </div>
          ${item.error ? `<div class="notes-alert is-error">${escHtml(item.error)}</div>` : `
          <div class="notes-queue-grid">
            <label>Document title
              <input type="text" maxlength="200" data-qf="title" value="${escHtml(item.title)}" ${uploaderBusy ? 'disabled' : ''}>
            </label>
            <label>Chapter (optional)
              <select data-qf="chapterId" ${uploaderBusy ? 'disabled' : ''}>${chapterOptions(item.chapterId)}</select>
            </label>
          </div>
          <label class="notes-queue-desc">Description (optional)
            <textarea maxlength="2000" data-qf="description" placeholder="Brief summary of topics covered in this PDF" ${uploaderBusy ? 'disabled' : ''}>${escHtml(item.description)}</textarea>
          </label>`}
        </div>
      `).join('');
    }

    function renderAdminRow(n, idx, list) {
      const ch = chapterLabel(n.subject_code, n.chapter_id);
      const isPub = n.status === 'published';
      return `<div class="notes-admin-row" data-nid="${escHtml(n.id)}">
        <div class="notes-admin-main">
          <div class="notes-pdf-badge ${isPub ? 'is-published' : ''}" aria-hidden="true">PDF</div>
          <div class="notes-admin-info">
            <strong>${escHtml(n.title)}</strong>
            ${n.description ? `<span class="mu">${escHtml(n.description)}</span>` : ''}
            <div class="notes-admin-meta">
              <span class="notes-pill ${isPub ? 'is-published' : 'is-draft'}">${isPub ? 'Published' : 'Draft'}</span>
              ${ch ? `<span>${escHtml(ch)}</span>` : ''}
              <span>${formatBytes(n.size_bytes)}</span>
              <span>${escHtml(n.original_filename)}</span>
            </div>
          </div>
        </div>
        <div class="notes-admin-actions">
          <button type="button" data-nm-act="preview">Preview</button>
          <button type="button" data-nm-act="edit">Edit</button>
          <button type="button" data-nm-act="up" ${idx === 0 ? 'disabled' : ''} aria-label="Move up">↑</button>
          <button type="button" data-nm-act="down" ${idx === list.length - 1 ? 'disabled' : ''} aria-label="Move down">↓</button>
          <button type="button" data-nm-act="toggle">${isPub ? 'Unpublish' : 'Publish'}</button>
          <button type="button" data-nm-act="replace">Replace PDF</button>
          <button type="button" data-nm-act="download">Download</button>
          <button type="button" class="notes-danger" data-nm-act="delete">Delete</button>
        </div>
      </div>`;
    }

    function renderLists() {
      if (!live()) return;
      if (schemaMissing) {
        bannerEl.innerHTML = `<div class="notes-alert is-warn">
          <strong>Database setup required.</strong> Run <code>supabase/migrations/20261224000000_subject_notes.sql</code> in the Supabase SQL Editor to enable PDF uploads. See <code>supabase/NOTES_SETUP.md</code> for step-by-step instructions.
        </div>`;
      } else if (lastError && !loaded) {
        bannerEl.innerHTML = `<div class="notes-alert is-error">
          <strong>Could not load documents.</strong> ${escHtml(lastError.message || '')}
          <button type="button" class="btn" id="nm-banner-retry" style="margin-left:8px;">Retry</button>
        </div>`;
        bannerEl.querySelector('#nm-banner-retry').onclick = () => load(true);
      } else {
        bannerEl.innerHTML = '';
      }

      const docs = allFor(subject);
      const published = docs.filter(d => d.status === 'published');
      const drafts = docs.filter(d => d.status !== 'published');

      countsEl.innerHTML = `
        <span class="notes-pill is-published">${published.length} published</span>
        <span class="notes-pill is-draft">${drafts.length} draft${drafts.length === 1 ? '' : 's'}</span>`;

      pubEl.innerHTML = published.length
        ? published.map((n, i) => renderAdminRow(n, i, published)).join('')
        : `<p class="mu">No published notes for ${escHtml(subjectName(subject))} yet. Upload a PDF above and choose <b>Upload &amp; Publish</b>.</p>`;

      draftEl.innerHTML = drafts.length
        ? drafts.map((n, i) => renderAdminRow(n, i, drafts)).join('')
        : `<p class="mu">No draft notes for ${escHtml(subjectName(subject))}.</p>`;
    }

    async function load(force = false) {
      await refresh(force);
      renderLists();
    }

    async function addFiles(fileList) {
      const files = Array.from(fileList || []);
      if (!files.length) return;
      for (const file of files) {
        const res = await validatePdfFile(file);
        queue.push({
          id: uuid(),
          file,
          title: titleFromFilename(file.name),
          description: '',
          chapterId: '',
          error: res.ok ? null : res.error
        });
      }
      renderQueue();
    }

    async function runUpload(targetStatus) {
      if (uploaderBusy) return;
      const valid = queue.filter(i => !i.error);
      if (!valid.length) return;
      uploaderBusy = true;
      statusEl.innerHTML = '';
      progressEl.hidden = false;
      renderQueue();

      let succeeded = 0;
      const failed = [];
      for (let i = 0; i < valid.length; i++) {
        const item = valid[i];
        progressEl.innerHTML = `<div class="row"><small class="mu">Uploading ${i + 1}/${valid.length}: ${escHtml(item.file.name)}</small><small class="mu" id="nm-pct">0%</small></div><div class="notes-progress-bar"><i id="nm-bar" style="width:0%"></i></div>`;
        try {
          await createNote({
            file: item.file,
            subjectCode: subject,
            chapterId: item.chapterId || null,
            title: item.title,
            description: item.description,
            status: targetStatus,
            onProgress: pct => {
              const b = progressEl.querySelector('#nm-bar');
              const p = progressEl.querySelector('#nm-pct');
              if (b) b.style.width = pct + '%';
              if (p) p.textContent = pct + '%';
            }
          });
          succeeded++;
          queue = queue.filter(q => q.id !== item.id);
        } catch (err) {
          item.error = err?.message || 'Upload failed.';
          failed.push(item.file.name + ': ' + item.error);
        }
      }

      uploaderBusy = false;
      progressEl.hidden = true;
      progressEl.innerHTML = '';
      renderQueue();
      renderLists();

      if (failed.length) {
        statusEl.innerHTML = `<div class="notes-alert is-error">${succeeded ? `Uploaded ${succeeded} file(s). ` : ''}Failed: ${escHtml(failed.join(' · '))}</div>`;
      } else {
        const verb = targetStatus === 'published' ? 'uploaded and published' : 'saved as draft';
        statusEl.innerHTML = `<div class="notes-alert is-success">✓ ${succeeded} PDF document${succeeded === 1 ? '' : 's'} ${verb}.</div>`;
        notify(`${succeeded} PDF${succeeded === 1 ? '' : 's'} ${verb}`);
      }
    }

    function openEditDialog(note) {
      const subjects = (typeof THEORY !== 'undefined' ? THEORY : ['DB', 'CN', 'SE', 'ML', 'BS', 'ERP', 'CO']);
      const html = `<h3>Edit document</h3>
        <div class="notes-edit-form">
          <label>Title<input id="ne-title" maxlength="200" value="${escHtml(note.title)}"></label>
          <label>Description<textarea id="ne-desc" maxlength="2000">${escHtml(note.description || '')}</textarea></label>
          <label>Subject<select id="ne-subject">${subjects.map(c => `<option value="${escHtml(c)}" ${c === note.subject_code ? 'selected' : ''}>${escHtml(c)} — ${escHtml(subjectName(c))}</option>`).join('')}</select></label>
          <label>Chapter<select id="ne-chapter"></select></label>
        </div>`;
      ask(html, 'Save changes', () => {
        const title = document.getElementById('ne-title').value.trim();
        const description = document.getElementById('ne-desc').value.trim();
        const subject_code = document.getElementById('ne-subject').value;
        const chapter_id = document.getElementById('ne-chapter').value || null;
        if (!title) { notify('Document title is required.'); return false; }
        updateNote(note.id, { title, description, subject_code, chapter_id })
          .then(() => { notify('Document updated'); renderLists(); })
          .catch(err => notify(err?.message || 'Could not update document.'));
      });
      const neSub = document.getElementById('ne-subject');
      const neCh = document.getElementById('ne-chapter');
      const fillCh = (code, sel) => {
        const chs = chaptersFor(code);
        neCh.innerHTML = `<option value="">No chapter (general)</option>` + chs.map(ch => `<option value="${escHtml(ch.id)}" ${ch.id === sel ? 'selected' : ''}>${escHtml(ch.label)}</option>`).join('');
      };
      fillCh(note.subject_code, note.chapter_id || '');
      neSub.onchange = () => fillCh(neSub.value, '');
    }

    async function handleRowAction(act, note, container) {
      if (!note) return;
      if (act === 'preview') { openViewer(note); return; }
      if (act === 'download') { downloadNote(note); return; }
      if (act === 'edit') { openEditDialog(note); return; }
      if (act === 'replace') {
        replacingNote = note;
        replaceInput.value = '';
        replaceInput.click();
        return;
      }
      if (act === 'toggle') {
        const nextStatus = note.status === 'published' ? 'draft' : 'published';
        try {
          await updateNote(note.id, { status: nextStatus });
          notify(nextStatus === 'published' ? 'Document published' : 'Document unpublished');
          renderLists();
        } catch (err) {
          notify(err?.message || 'Status update failed.');
        }
        return;
      }
      if (act === 'up' || act === 'down') {
        const list = allFor(subject).filter(d => d.status === note.status);
        const idx = list.findIndex(d => d.id === note.id);
        const swap = act === 'up' ? idx - 1 : idx + 1;
        if (idx < 0 || swap < 0 || swap >= list.length) return;
        [list[idx], list[swap]] = [list[swap], list[idx]];
        try {
          await reorderNotes(subject, list.map(d => d.id));
          renderLists();
        } catch (err) {
          notify(err?.message || 'Could not reorder documents.');
        }
        return;
      }
      if (act === 'delete') {
        ask(`<h3>Delete "${escHtml(note.title)}"?</h3><p class="mu">This permanently removes the PDF from Supabase Storage and deletes its metadata. Students will no longer be able to access it.</p>`, 'Delete permanently', () => {
          deleteNote(note)
            .then(() => { notify('Document deleted'); renderLists(); })
            .catch(err => {
              notify(err?.message || 'Deletion failed.');
              if (err?.partial) statusEl.innerHTML = `<div class="notes-alert is-error">${escHtml(err.message)}</div>`;
              renderLists();
            });
        });
      }
    }

    // Event bindings
    subSel.onchange = () => {
      subject = subSel.value;
      queue.forEach(item => { item.chapterId = ''; });
      statusEl.innerHTML = '';
      renderQueue();
      renderLists();
    };
    browseBtn.onclick = e => { e.stopPropagation(); fileInput.click(); };
    dropzone.onclick = () => fileInput.click();
    dropzone.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); } };
    dropzone.ondragover = e => { e.preventDefault(); dropzone.classList.add('is-dragover'); };
    dropzone.ondragleave = () => dropzone.classList.remove('is-dragover');
    dropzone.ondrop = e => {
      e.preventDefault();
      dropzone.classList.remove('is-dragover');
      addFiles(e.dataTransfer?.files);
    };
    fileInput.onchange = () => { addFiles(fileInput.files); fileInput.value = ''; };
    queueEl.oninput = e => {
      const card = e.target.closest('[data-qid]');
      const f = e.target.dataset.qf;
      if (!card || !f) return;
      const item = queue.find(q => q.id === card.dataset.qid);
      if (item) item[f] = e.target.value;
    };
    queueEl.onchange = e => {
      const card = e.target.closest('[data-qid]');
      const f = e.target.dataset.qf;
      if (!card || !f) return;
      const item = queue.find(q => q.id === card.dataset.qid);
      if (item) item[f] = e.target.value;
    };
    queueEl.onclick = e => {
      const rm = e.target.closest('[data-qremove]');
      if (!rm || uploaderBusy) return;
      queue.splice(Number(rm.dataset.qremove), 1);
      renderQueue();
    };
    btnPublish.onclick = () => runUpload('published');
    btnDraft.onclick = () => runUpload('draft');
    btnClear.onclick = () => { if (!uploaderBusy) { queue = []; statusEl.innerHTML = ''; renderQueue(); } };
    btnRefresh.onclick = () => load(true);
    replaceInput.onchange = async () => {
      const file = replaceInput.files?.[0];
      const target = replacingNote;
      replacingNote = null;
      if (!file || !target) return;
      progressEl.hidden = false;
      progressEl.innerHTML = `<div class="row"><small class="mu">Replacing PDF for ${escHtml(target.title)}…</small><small class="mu" id="nm-pct">0%</small></div><div class="notes-progress-bar"><i id="nm-bar" style="width:0%"></i></div>`;
      try {
        const res = await replaceNoteFile(target, file, pct => {
          const b = progressEl.querySelector('#nm-bar');
          const p = progressEl.querySelector('#nm-pct');
          if (b) b.style.width = pct + '%';
          if (p) p.textContent = pct + '%';
        });
        statusEl.innerHTML = `<div class="notes-alert ${res.cleanupWarning ? 'is-warn' : 'is-success'}">${escHtml(res.cleanupWarning || `✓ Replaced PDF for "${target.title}".`)}</div>`;
        notify('PDF replaced');
        renderLists();
      } catch (err) {
        statusEl.innerHTML = `<div class="notes-alert is-error">${escHtml(err?.message || 'Replacement failed. Existing PDF preserved.')}</div>`;
        notify('Replacement failed');
      } finally {
        progressEl.hidden = true;
        progressEl.innerHTML = '';
      }
    };

    const onListClick = e => {
      const btn = e.target.closest('[data-nm-act]');
      const row = e.target.closest('[data-nid]');
      if (!btn || !row) return;
      handleRowAction(btn.dataset.nmAct, byId(row.dataset.nid), e.currentTarget);
    };
    pubEl.onclick = onListClick;
    draftEl.onclick = onListClick;

    load(false);
  }

  return {
    BUCKET,
    MAX_BYTES,
    SIGNED_URL_TTL,
    VALID_SUBJECTS,
    formatBytes,
    titleFromFilename,
    buildStoragePath,
    isValidStoragePath,
    validatePdfFile,
    chaptersFor,
    chapterLabel,
    reset,
    refresh,
    publishedFor,
    allFor,
    hasPublished,
    byId,
    createNote,
    updateNote,
    replaceNoteFile,
    deleteNote,
    reorderNotes,
    getSignedUrl,
    downloadNote,
    openViewer,
    closeViewer,
    renderSubjectNotes,
    mountSubjectNotes,
    renderManager,
    mountManager,
    get loaded() { return loaded; },
    get schemaMissing() { return schemaMissing; }
  };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { subjectNotes };
}
