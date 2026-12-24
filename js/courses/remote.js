/* Remote published curriculum sync.
   The bundled data/courses/*.js definitions stay the baseline. When the owner publishes from
   Course Studio, public.curriculum_published carries a full course definition (same schema);
   this module swaps it into the course engine for every signed-in account (owner and students
   read the same table under RLS). Drafts and version history never leave the owner account:
   students have no SELECT grant path to them beyond the published row.
   Guarantees: version checks are payload-free; payloads download only on a version change;
   a cached last-known-good payload survives network failures; the page under a watching
   student is never rebuilt mid-lesson (the swap is in memory only until the next navigation). */
const REMOTE_CURRICULUM_SUBJECTS = ['DB', 'CN', 'SE', 'ML', 'BS', 'ERP', 'CO'];
const remoteCurricula = { versions: {}, checkedAt: 0, checking: false, interacted: false, pendingRender: false, listening: false };
const remoteClient = () => { try { return typeof account !== 'undefined' ? account.client : null } catch { return null } };
const remoteCacheKey = c => 'remoteCurriculum:v1:' + c;
function remoteReadCache(c) {
  try { const raw = localStorage.getItem(remoteCacheKey(c)); if (!raw) return null; const o = JSON.parse(raw); return o && o.payload ? o : null } catch { return null }
}
function remoteWriteCache(c, version, payload) {
  try { localStorage.setItem(remoteCacheKey(c), JSON.stringify({ version, payload, at: Date.now() })) } catch { /* private mode / quota: cache is best-effort */ }
}
function remotePayloadValid(def, subject) {
  return !!def && typeof def === 'object' && def.schema === 1 && def.subject === subject && Array.isArray(def.units)
    && def.units.some(u => Array.isArray(u?.lessons) && u.lessons.length);
}
function remoteClipAssets(def) { // clipId -> resolved asset id (clip asset, else the course default video)
  const map = {};
  for (const u of def?.units || []) for (const l of u?.lessons || []) for (const cl of l?.clips || []) map[cl.id] = cl.asset || def.video || '';
  return map;
}
/* Segments whose underlying media changed. Pure time shifts are deliberately NOT listed:
   clipPosition() in registry.js already remaps saved places across retiming via source times,
   but a timestamp carried onto a different video would be meaningless, so those resume
   records are dropped and playback restarts at the segment start. */
function remoteChangedAssetClips(prevDef, nextDef) {
  if (!prevDef || !nextDef) return [];
  const a = remoteClipAssets(prevDef), b = remoteClipAssets(nextDef), out = [];
  for (const id of Object.keys(b)) if (a[id] !== undefined && a[id] !== b[id]) out.push(id);
  return out;
}
function remotePrunePlayback(subject, prevDef, nextDef) {
  try {
    const changed = remoteChangedAssetClips(prevDef, nextDef);
    if (!changed.length || typeof courseState !== 'function' || typeof courseSave !== 'function') return;
    if (typeof account === 'undefined' || !account.ready || account.previewing) return;
    const pb = { ...courseState(subject).playback };
    let dirty = false;
    for (const id of changed) if (id in pb) { delete pb[id]; dirty = true }
    if (dirty) courseSave(subject, { playback: pb });
  } catch { /* progress pruning must never break curriculum loading */ }
}
function remoteApply(subject, payload, version) {
  const prev = remoteReadCache(subject)?.payload || loadedCourses.get(subject) || null;
  remotePrunePlayback(subject, prev, payload);
  const before = loadedCourses.get(subject);
  defineCourse(payload); // engine guard: schema 1, has lessons, subject in registry; buildCourse always returns a fresh object on success
  if (loadedCourses.get(subject) === before) {
    // Engine rejected the payload (defineCourse logs why). Do NOT record the version or
    // cache it: keeping last-known-good plus an unrecorded version lets the next check retry.
    console.warn('Remote curriculum for ' + subject + ' was rejected by the course engine; keeping last-known-good');
    return false;
  }
  remoteWriteCache(subject, version, payload);
  remoteCurricula.versions[subject] = version;
  return true;
}
function remoteLessonRouteActive() {
  try { return /^subjects\/[A-Z]+\/.+/.test(location.hash.replace(/^#/, '')) } catch { return false }
}
function remoteRenderSoon() {
  // Data is already swapped in memory; the visible page is rebuilt immediately EXCEPT while the
  // student is actively watching a lesson (they have interacted and a lesson route is open) —
  // that page is left alone and the next navigation renders fresh data. Right after a page load
  // (no interaction yet) re-rendering is safe even on a lesson route, and it is essential:
  // the app's first paint may have happened before the cached payload was applied.
  if (remoteLessonRouteActive() && remoteCurricula.interacted) { remoteCurricula.pendingRender = true; return; }
  remoteCurricula.pendingRender = false;
  try { if (typeof render === 'function') render(true) } catch { /* next navigation still picks it up */ }
}
async function refreshRemoteCurricula() {
  const client = remoteClient();
  if (!client || typeof account === 'undefined' || !account.ready || remoteCurricula.checking) return;
  const now = Date.now();
  if (now - remoteCurricula.checkedAt < 30000) return; // cheap version check, but no hammering
  remoteCurricula.checking = true; remoteCurricula.checkedAt = now;
  try {
    const { data, error } = await client.from('curriculum_published').select('subject,version,version_id,published_at');
    if (error) throw error;
    let applied = false;
    for (const row of data || []) {
      if (remoteCurricula.versions[row.subject] === row.version) continue;
      const { data: full, error: ferr } = await client.from('curriculum_published').select('payload').eq('subject', row.subject).maybeSingle();
      if (ferr || !full?.payload || !remotePayloadValid(full.payload, row.subject)) continue; // keep last-known-good
      if (remoteApply(row.subject, full.payload, row.version)) applied = true;
    }
    if (applied) remoteRenderSoon();
  } catch (err) { /* offline or transient failure: bundled baseline / cache stays active */
    console.warn('Remote curriculum check failed; keeping last-known-good', err);
  }
  finally { remoteCurricula.checking = false }
}
function initRemoteCurricula() {
  /* (Re-)start sync for a freshly ready account: apply last-known-good first, then force a
     version check (throttle bypassed) and re-render if a cached payload swapped data in —
     the app's first paint may have raced ahead of the cache apply. Called again on every
     logout→login transition in the same tab (account switch), not just the first login. */
  let applied = false;
  for (const c of REMOTE_CURRICULUM_SUBJECTS) {
    const cached = remoteReadCache(c);
    if (cached && remotePayloadValid(cached.payload, c) && remoteApply(c, cached.payload, cached.version)) applied = true;
  }
  remoteCurricula.checkedAt = 0;
  refreshRemoteCurricula();
  if (applied) remoteRenderSoon();
  if (remoteCurricula.listening) return;
  remoteCurricula.listening = true;
  const recheck = () => { remoteCurricula.checkedAt = 0; refreshRemoteCurricula() };
  document.addEventListener?.('visibilitychange', () => { if (!document.hidden) refreshRemoteCurricula() });
  addEventListener?.('online', () => refreshRemoteCurricula(), true);
  addEventListener?.('popstate', recheck, true);
  addEventListener?.('hashchange', recheck, true);
  /* SPA navigation uses history.pushState (app.js go()), which fires neither popstate nor
     hashchange — recheck on in-app link clicks so navigation reasonably promptly syncs. */
  document.addEventListener?.('click', e => { if (e.target.closest?.('[data-go]')) setTimeout(recheck, 0) }, true);
  const interact = () => { remoteCurricula.interacted = true };
  addEventListener?.('pointerdown', interact, { once: true, capture: true });
  addEventListener?.('keydown', interact, { once: true, capture: true });
  /* Students who keep the site open converge within ~30s of a publish without any navigation. */
  setInterval(() => refreshRemoteCurricula(), 30000);
}
if (typeof window !== 'undefined') {
  // account.start() is async and exposes no ready callback; watch the ready flag and
  // (re-)init on each false→true transition (first login and same-tab account switches).
  let sessionLive = false;
  setInterval(() => {
    try {
      const isReady = typeof account !== 'undefined' && account.ready;
      if (isReady && !sessionLive) { sessionLive = true; initRemoteCurricula() }
      else if (!isReady && sessionLive) { sessionLive = false; remoteCurricula.checkedAt = 0; remoteCurricula.interacted = false; remoteCurricula.pendingRender = false }
    } catch { /* keep watching */ }
  }, 250);
}
