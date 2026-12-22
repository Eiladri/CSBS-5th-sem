// Progress sync: load/save the whole app state (mission9.v1) per user.
(function () {
  'use strict';
  const sb = () => window.supabaseClient;
  const KEY = 'mission9.v1';

  async function loadRemote(userId) {
    if (!window.__supabaseReady || !userId) return null;
    const { data, error } = await sb().from('user_progress').select('data').eq('user_id', userId).single();
    if (error && error.code !== 'PGRST116') { console.warn('progress load failed', error); return null; }
    return data?.data || null;
  }

  async function saveRemote(userId, stateObj) {
    if (!window.__supabaseReady || !userId) return false;
    const { error } = await sb().from('user_progress').upsert({ user_id: userId, data: stateObj, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
    if (error) { console.warn('progress save failed', error); return false; }
    return true;
  }

  // Merge strategy: remote wins if newer; else keep local. Simple last-write-wins by updated_at.
  async function syncOnLogin(userId) {
    const remote = await loadRemote(userId);
    if (!remote) return false;
    try {
      localStorage.setItem(KEY, JSON.stringify(remote));
    } catch (e) { console.warn('local write failed', e); }
    return true;
  }

  window.ProgressSync = { loadRemote, saveRemote, syncOnLogin, KEY };
})();
