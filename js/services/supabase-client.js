// Supabase client for the static site.
// Reads window.SUPABASE_URL and window.SUPABASE_ANON_KEY from js/config.js.
// Load js/config.js before this file in index.html.
(function () {
  'use strict';
  const url = window.SUPABASE_URL;
  const key = window.SUPABASE_ANON_KEY;
  if (!url || !key || url.includes('YOUR_PROJECT_REF') || key.includes('YOUR_PUBLISHABLE')) {
    window.__supabaseReady = false;
    window.__supabaseError = 'Supabase config missing. Copy js/config.example.js to js/config.js and fill in values.';
    return;
  }
  if (!window.supabase || !window.supabase.createClient) {
    window.__supabaseReady = false;
    window.__supabaseError = 'Supabase JS client not loaded. Add the CDN script before this file.';
    return;
  }
  window.supabaseClient = window.supabase.createClient(url, key, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  window.__supabaseReady = true;
})();
