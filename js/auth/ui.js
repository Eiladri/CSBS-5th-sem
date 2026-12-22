// Auth UI. Renders into #tools area. Keeps existing app working when Supabase is not configured.
(function () {
  'use strict';

  function renderSignedOut() {
    const tools = document.getElementById('tools');
    if (!tools) return;
    const btn = document.createElement('button');
    btn.className = 'backup-btn';
    btn.textContent = 'Sign in with Google';
    btn.onclick = () => window.AuthService.signInWithGoogle();
    tools.appendChild(btn);
  }

  async function renderSignedIn(session) {
    const tools = document.getElementById('tools');
    if (!tools) return;
    const user = session.user;
    const role = await window.AuthService.getRole();
    const badge = document.createElement('span');
    badge.className = 'mu';
    badge.style.marginRight = '8px';
    badge.textContent = (user.email || '') + ' · ' + role;
    const btn = document.createElement('button');
    btn.className = 'backup-btn';
    btn.textContent = 'Sign out';
    btn.onclick = () => window.AuthService.signOut();
    tools.appendChild(badge);
    tools.appendChild(btn);

    // Sync remote progress into local on first load after login.
    if (role === 'student' || role === 'owner') {
      const synced = await window.ProgressSync.syncOnLogin(user.id);
      if (synced) console.info('Progress synced from cloud');
    }
  }

  async function init() {
    if (!window.__supabaseReady) {
      // Supabase not configured; leave app as-is (local only).
      return;
    }
    const session = await window.AuthService.getSession();
    if (session) renderSignedIn(session);
    else renderSignedOut();

    window.AuthService.onAuthChange(async (session) => {
      // Reload to apply auth state cleanly.
      window.location.reload();
    });
  }

  // Auto-save progress to cloud on local save: hook into localStorage save is not trivial;
  // instead, expose a manual sync button.
  window.AuthUI = { init, renderSignedIn, renderSignedOut };
  document.addEventListener('DOMContentLoaded', init);
})();
