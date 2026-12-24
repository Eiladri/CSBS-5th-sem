/* Dedicated automated tests for the Universal Notes Management System.
   Covers validation, lifecycle, authorization guards (mocked client), Study Library integration,
   empty-state rendering, Creator Console integration, and removal of lesson-level Notes tabs. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

function makeFakeFile(name, bytes, type = 'application/pdf') {
  const buf = Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes);
  return {
    name,
    type,
    size: buf.length,
    slice(start = 0, end = buf.length) {
      const sub = buf.subarray(start, end);
      return {
        async arrayBuffer() {
          return sub.buffer.slice(sub.byteOffset, sub.byteOffset + sub.byteLength);
        }
      };
    }
  };
}

function createMockSupabase({ role = 'owner', userId = '00000000-0000-4000-8000-000000000001' } = {}) {
  const rows = new Map();
  const objects = new Map();
  const hooks = { failNextInsert: null, failNextUpdate: null, failNextDelete: null, failNextRemove: null, failNextUpload: null };

  const client = {
    auth: {
      getSession: async () => ({ data: { session: role === 'anon' ? null : { access_token: 'tok-' + role, user: { id: userId } } } })
    },
    storage: {
      from(bucket) {
        assert.equal(bucket, 'subject-notes');
        return {
          async upload(p, file) {
            if (role !== 'owner') return { error: { message: 'Owner access required', code: '42501' } };
            if (hooks.failNextUpload) { const e = hooks.failNextUpload; hooks.failNextUpload = null; return { error: e }; }
            objects.set(p, { size: file.size, type: file.type });
            return { data: { path: p }, error: null };
          },
          async remove(paths) {
            if (role !== 'owner') return { error: { message: 'Owner access required', code: '42501' } };
            if (hooks.failNextRemove) { const e = hooks.failNextRemove; hooks.failNextRemove = null; return { error: e }; }
            for (const p of paths) objects.delete(p);
            return { data: paths, error: null };
          },
          async createSignedUrl(p, expiresIn) {
            assert.ok(expiresIn > 0 && expiresIn <= 300, 'Signed URL TTL must be short-lived (<= 300s)');
            if (role === 'anon') return { data: null, error: { message: 'Unauthorized' } };
            if (!objects.has(p)) return { data: null, error: { message: 'Object not found' } };
            if (role === 'student') {
              const row = [...rows.values()].find(r => r.storage_path === p);
              if (!row || row.status !== 'published') return { data: null, error: { message: 'Access denied' } };
            }
            return { data: { signedUrl: `https://example.supabase.co/storage/v1/object/sign/subject-notes/${p}?exp=${expiresIn}` }, error: null };
          }
        };
      }
    },
    from(table) {
      assert.equal(table, 'subject_notes');
      return {
        select() {
          const chain = {
            order() { return chain; },
            then(resolve) {
              if (role === 'anon') return resolve({ data: null, error: { message: 'permission denied', code: '42501' } });
              const list = [...rows.values()].filter(r => role === 'owner' || r.status === 'published');
              return resolve({ data: list.map(r => ({ ...r })), error: null });
            }
          };
          return chain;
        },
        insert(payload) {
          return {
            select() {
              return {
                async single() {
                  if (role !== 'owner') return { data: null, error: { message: 'new row violates row-level security policy', code: '42501' } };
                  if (hooks.failNextInsert) { const e = hooks.failNextInsert; hooks.failNextInsert = null; return { data: null, error: e }; }
                  const row = {
                    ...payload,
                    created_by: userId,
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    published_at: payload.status === 'published' ? new Date().toISOString() : null
                  };
                  rows.set(row.id, row);
                  return { data: { ...row }, error: null };
                }
              };
            }
          };
        },
        update(patch) {
          let targetId = null;
          const chain = {
            eq(col, val) { if (col === 'id') targetId = val; return chain; },
            select() { return chain; },
            async single() {
              if (role !== 'owner') return { data: null, error: { message: 'permission denied', code: '42501' } };
              if (hooks.failNextUpdate) { const e = hooks.failNextUpdate; hooks.failNextUpdate = null; return { data: null, error: e }; }
              const cur = rows.get(targetId);
              if (!cur) return { data: null, error: { message: 'Not found' } };
              const next = {
                ...cur,
                ...patch,
                updated_at: new Date().toISOString(),
                published_at: (patch.status ?? cur.status) === 'published' ? (cur.published_at || new Date().toISOString()) : null
              };
              rows.set(targetId, next);
              return { data: { ...next }, error: null };
            }
          };
          return chain;
        },
        delete() {
          let targetId = null;
          return {
            async eq(col, val) {
              if (col === 'id') targetId = val;
              if (role !== 'owner') return { error: { message: 'permission denied', code: '42501' } };
              if (hooks.failNextDelete) { const e = hooks.failNextDelete; hooks.failNextDelete = null; return { error: e }; }
              rows.delete(targetId);
              return { error: null };
            }
          };
        }
      };
    }
  };
  return { client, rows, objects, hooks };
}

function loadSubjectNotes(env) {
  const ctx = {
    window: { MISSION9_CONFIG: {} },
    crypto: require('node:crypto').webcrypto,
    THEORY: ['DB', 'CN', 'SE', 'ML', 'BS', 'ERP', 'CO'],
    S: {
      DB: ['Database Management Systems'],
      CN: ['Computer Networks'],
      SE: ['Software Engineering'],
      ML: ['AI / Machine Learning'],
      BS: ['Business Strategy'],
      ERP: ['E-Commerce & ERP'],
      CO: ['Constitution of India']
    },
    SUBJECTS: { DB: { chapters: [{ id: 'ch1', title: 'Introduction & ER' }, { id: 'ch2', title: 'Relational Model' }] } },
    courseView: () => null,
    loadedCourses: new Map(),
    account: env.account,
    esc: s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),
    toast: () => {},
    document: { querySelector: () => null },
    console,
    setTimeout,
    clearTimeout,
    URL,
    ...env.extra
  };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/notes.js'), 'utf8'), ctx, { filename: 'js/notes.js' });
  return ctx.module ? ctx.module.exports.subjectNotes : vm.runInNewContext('subjectNotes', ctx);
}

(async () => {
  let passed = 0;
  const ok = async (name, fn) => { await fn(); passed++; console.log('  ok  ' + name); };

  const mock = createMockSupabase({ role: 'owner' });
  const account = { isOwner: true, client: mock.client };
  const notes = loadSubjectNotes({ account });
  const validPdf = (name = 'unit1_notes.pdf') => makeFakeFile(name, Buffer.from('%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF'));

  await ok('validates PDF files (extension, MIME, empty, signature, size)', async () => {
    assert.equal((await notes.validatePdfFile(validPdf('ok.pdf'))).ok, true);
    assert.equal((await notes.validatePdfFile(makeFakeFile('notes.docx', '%PDF-1.7', 'application/pdf'))).ok, false);
    assert.equal((await notes.validatePdfFile(makeFakeFile('fake.pdf', 'not a pdf', 'application/pdf'))).ok, false);
    assert.equal((await notes.validatePdfFile(makeFakeFile('img.pdf', '%PDF-1.7', 'image/png'))).ok, false);
    assert.equal((await notes.validatePdfFile(makeFakeFile('empty.pdf', '', 'application/pdf'))).ok, false);
    const tooBig = { name: 'huge.pdf', type: 'application/pdf', size: notes.MAX_BYTES + 1, slice: () => ({ arrayBuffer: async () => Buffer.from('%PDF-').buffer }) };
    assert.equal((await notes.validatePdfFile(tooBig)).ok, false);
  });

  await ok('builds unique, validated storage paths across all 7 subjects', async () => {
    const id1 = '11111111-1111-4111-8111-111111111111';
    const id2 = '22222222-2222-4222-8222-222222222222';
    for (const c of ['DB', 'CN', 'SE', 'ML', 'BS', 'ERP', 'CO']) {
      const p = notes.buildStoragePath(c, id1, id2);
      assert.equal(p, `${c}/${id1}/${id2}.pdf`);
      assert.equal(notes.isValidStoragePath(p), true);
    }
    assert.throws(() => notes.buildStoragePath('INVALID', id1, id2));
    assert.equal(notes.isValidStoragePath('../DB/' + id1 + '/' + id2 + '.pdf'), false);
    assert.equal(notes.isValidStoragePath('DB/' + id1 + '/' + id2 + '.txt'), false);
  });

  let doc1, doc2;
  await ok('owner uploads multiple PDFs (draft + published) with chapter association', async () => {
    doc1 = await notes.createNote({ file: validPdf('DBMS_Unit1_Notes.pdf'), subjectCode: 'DB', chapterId: 'ch1', title: 'DBMS Unit 1 Notes', description: 'ER modeling summary', status: 'published' });
    doc2 = await notes.createNote({ file: validPdf('DBMS_Draft.pdf'), subjectCode: 'DB', chapterId: 'ch2', title: 'DBMS Draft', status: 'draft' });
    assert.equal(doc1.status, 'published');
    assert.ok(doc1.published_at);
    assert.equal(doc2.status, 'draft');
    assert.equal(doc2.published_at, null);
    assert.notEqual(doc1.storage_path, doc2.storage_path);
    assert.equal(mock.objects.size, 2);
    assert.equal(notes.publishedFor('DB').length, 1);
    assert.equal(notes.allFor('DB').length, 2);
    assert.equal(notes.hasPublished('DB'), true);
    assert.equal(notes.hasPublished('CN'), false);
  });

  await ok('cleans up orphaned storage object when metadata insert fails', async () => {
    mock.hooks.failNextInsert = { message: 'DB failure' };
    const beforeCount = mock.objects.size;
    await assert.rejects(() => notes.createNote({ file: validPdf('fail.pdf'), subjectCode: 'DB', title: 'Will Fail', status: 'published' }), err => /DB failure/.test(err?.message));
    assert.equal(mock.objects.size, beforeCount, 'Orphaned storage object must be cleaned up');
  });

  await ok('edits metadata, reorders, publishes and unpublishes', async () => {
    const updated = await notes.updateNote(doc2.id, { title: 'DBMS Unit 2 Notes', description: 'Normalization', status: 'published' });
    assert.equal(updated.title, 'DBMS Unit 2 Notes');
    assert.equal(updated.status, 'published');
    assert.ok(updated.published_at);
    assert.equal(notes.publishedFor('DB').length, 2);

    await notes.reorderNotes('DB', [doc2.id, doc1.id]);
    assert.deepEqual(Array.from(notes.publishedFor('DB'), d => d.id), [doc2.id, doc1.id]);

    const unpublished = await notes.updateNote(doc2.id, { status: 'draft' });
    assert.equal(unpublished.status, 'draft');
    assert.equal(unpublished.published_at, null);
    assert.equal(notes.publishedFor('DB').length, 1);
  });

  await ok('replaces PDF safely preserving document identity and cleaning up old file', async () => {
    const oldPath = doc1.storage_path;
    const res = await notes.replaceNoteFile(doc1, validPdf('DBMS_Unit1_v2.pdf'));
    assert.equal(res.note.id, doc1.id);
    assert.equal(res.note.title, 'DBMS Unit 1 Notes');
    assert.notEqual(res.note.storage_path, oldPath);
    assert.equal(mock.objects.has(oldPath), false, 'Old file must be removed after swap');
    assert.equal(mock.objects.has(res.note.storage_path), true);
    doc1 = res.note;
  });

  await ok('preserves existing document if replacement DB update fails', async () => {
    const beforePath = doc1.storage_path;
    const beforeObjects = mock.objects.size;
    mock.hooks.failNextUpdate = { message: 'Update failed' };
    await assert.rejects(() => notes.replaceNoteFile(doc1, validPdf('broken_v3.pdf')), err => /Update failed/.test(err?.message));
    assert.equal(notes.byId(doc1.id).storage_path, beforePath);
    assert.equal(mock.objects.size, beforeObjects, 'Failed replacement object must be cleaned up');
  });

  await ok('student authorization: sees only published docs, blocked from draft signed URLs and writes', async () => {
    const studentAccount = { isOwner: false, client: createMockSupabase({ role: 'student' }).client };
    // Share the underlying rows/objects via owner mock with student role simulation
    const sharedClient = mock.client;
    const origGetSession = sharedClient.auth.getSession;
    const studentMock = {
      isOwner: false,
      client: {
        ...sharedClient,
        storage: {
          from: () => ({
            createSignedUrl: async (p, ttl) => {
              assert.ok(ttl <= 300);
              const row = [...mock.rows.values()].find(r => r.storage_path === p);
              if (!row || row.status !== 'published') return { data: null, error: { message: 'Access denied' } };
              return { data: { signedUrl: 'https://example.supabase.co/signed/' + p }, error: null };
            }
          })
        },
        auth: { getSession: origGetSession }
      }
    };
    const sNotes = loadSubjectNotes({ account: studentMock });
    assert.equal(sNotes.renderManager(), '', 'Student must never render Notes Manager');
    await assert.rejects(() => sNotes.createNote({ file: validPdf('evil.pdf'), subjectCode: 'DB', title: 'Hack' }), /Owner access required/);
    await assert.rejects(() => sNotes.updateNote(doc1.id, { title: 'Hack' }), /Owner access required/);
    await assert.rejects(() => sNotes.deleteNote(doc1), /Owner access required/);
    await assert.rejects(() => sNotes.getSignedUrl(doc2.storage_path), err => /Access denied/.test(err?.message));
    const signedUrl = await sNotes.getSignedUrl(doc1.storage_path);
    assert.ok(signedUrl.includes(doc1.storage_path));
    assert.ok(studentAccount);
  });

  await ok('delete handles partial failure and succeeds on retry', async () => {
    mock.hooks.failNextRemove = { message: 'Storage unavailable' };
    await assert.rejects(() => notes.deleteNote(doc2), err => err.partial === 'storage');
    assert.ok(notes.byId(doc2.id), 'Row must stay when storage deletion fails');
    await notes.deleteNote(doc2);
    assert.equal(notes.byId(doc2.id), null);
    assert.equal(mock.objects.has(doc2.storage_path), false);
  });

  await ok('reset clears cache on sign-out/account switch', async () => {
    notes.reset();
    assert.equal(notes.loaded, false);
    assert.equal(notes.allFor('DB').length, 0);
  });

  await ok('Creator Console includes owner-only Notes Manager tab', async () => {
    const code = fs.readFileSync(path.join(ROOT, 'js/creator/console.js'), 'utf8');
    const cCtx = {
      THEORY: ['DB', 'CN', 'SE', 'ML', 'BS', 'ERP', 'CO'],
      S: { DB: ['DBMS'], CN: ['CN'], SE: ['SE'], ML: ['ML'], BS: ['BS'], ERP: ['ERP'], CO: ['CO'] },
      loadedCourses: new Map(),
      courseView: () => null,
      account: { isOwner: false, roster: async () => [] },
      subjectNotes: { renderManager: () => '<div id="notes-manager"></div>', mountManager: () => {} },
      esc: s => String(s || ''),
      tag: c => `<span>${c}</span>`,
      head: (t, s) => `<h1>${t}</h1><p>${s}</p>`,
      mediaPanel: () => '',
      plural: (n, w) => `${n} ${w}`
    };
    vm.runInNewContext(code, cCtx, { filename: 'console.js' });
    assert.equal(cCtx.renderConsole('notes'), '');
    cCtx.account.isOwner = true;
    const html = cCtx.renderConsole('notes');
    assert.ok(html.includes('data-go="console/notes" aria-current="page"'));
    assert.ok(html.includes('id="notes-manager"'));
  });

  await ok('lesson-level Notes tab is removed across universal course renderer while preserving Overview, Practice, PYQs', async () => {
    const renderSrc = fs.readFileSync(path.join(ROOT, 'js/courses/render.js'), 'utf8');
    assert.ok(!renderSrc.includes('data-ltab="notes"'), 'Lesson Notes tab button must be removed');
    assert.ok(!renderSrc.includes('data-ltab-panel="notes"'), 'Lesson Notes tab panel must be removed');
    assert.ok(renderSrc.includes('data-ltab="overview"'));
    assert.ok(renderSrc.includes('data-ltab="practice"'));
    assert.ok(renderSrc.includes('data-ltab="pyqs"'));
    const appSrc = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
    assert.ok(appSrc.includes("subFocus==='notes'"), 'Legacy lesson /notes route redirect missing');
  });

  await ok('Study Library integrates published dynamic notes without duplicating files', async () => {
    const libCtx = {
      window: {},
      subjectNotes: {
        publishedFor: c => c === 'DB' ? [{ id: 'n1', subject_code: 'DB', chapter_id: 'ch1', title: 'Dynamic DBMS Notes', description: 'Live PDF', size_bytes: 2048 }] : [],
        chapterLabel: () => 'Chapter 1: Intro',
        formatBytes: () => '2.0 KB'
      },
      courseOf: () => null,
      esc: s => String(s || ''),
      head: (t, s) => `<h1>${t}</h1><p>${s}</p>`,
      safeUrl: x => x
    };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data/study-library/registry.js'), 'utf8'), libCtx);
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/study-library.js'), 'utf8'), libCtx);
    const panelHtml = libCtx.renderSubjectLibrary('DB');
    assert.ok(panelHtml.includes('Dynamic DBMS Notes'));
    assert.ok(panelHtml.includes('data-lib-note-read="n1"'));
    assert.ok(panelHtml.includes('data-lib-note-dl="n1"'));
  });

  await ok('SQL migration contains RLS, private bucket, PDF-only check and owner policies', async () => {
    const sql = fs.readFileSync(path.join(ROOT, 'supabase/migrations/20261224000000_subject_notes.sql'), 'utf8');
    assert.ok(sql.includes('create table if not exists public.subject_notes'));
    assert.ok(sql.includes("('DB','CN','SE','ML','BS','ERP','CO')"));
    assert.ok(sql.includes('enable row level security'));
    assert.ok(sql.includes("values ('subject-notes', 'subject-notes', false, 52428800, array['application/pdf'])"));
    assert.ok(sql.includes("n.status = 'published'"));
    assert.ok(sql.includes("mission9_private.my_role()"));
  });

  console.log(`PASS: ${passed} Universal Notes Manager checks`);
})().catch(err => { console.error(err); process.exit(1); });
