// Auth helpers for Supabase (Google OAuth).
// Depends on js/services/supabase-client.js.
(function () {
  'use strict';
  const sb = () => window.supabaseClient;

  async function getSession() {
    if (!window.__supabaseReady) return null;
    const { data } = await sb().auth.getSession();
    return data?.session || null;
  }

  async function getUser() {
    const session = await getSession();
    return session?.user || null;
  }

  async function getProfile() {
    const user = await getUser();
    if (!user) return null;
    const { data, error } = await sb().from('profiles').select('*').eq('id', user.id).single();
    if (error) { console.warn('profile fetch failed', error); return null; }
    return data;
  }

  async function getRole() {
    const profile = await getProfile();
    return profile?.role || 'student';
  }

  async function signInWithGoogle() {
    if (!window.__supabaseReady) { alert(window.__supabaseError || 'Supabase not ready'); return; }
    await sb().auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin } });
  }

  async function signOut() {
    if (!window.__supabaseReady) return;
    await sb().auth.signOut();
  }

  function onAuthChange(callback) {
    if (!window.__supabaseReady) return () => {};
    const { data: sub } = sb().auth.onAuthStateChange((_event, session) => callback(session));
    return () => sub?.subscription?.unsubscribe();
  }

  window.AuthService = { getSession, getUser, getProfile, getRole, signInWithGoogle, signOut, onAuthChange };
})();
