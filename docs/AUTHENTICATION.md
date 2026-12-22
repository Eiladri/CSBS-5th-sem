# Authentication

## Provider

Google OAuth via Supabase Auth. Persistent sessions in localStorage. Auto-refresh tokens.

## Flow

1. User clicks "Sign in with Google".
2. `AuthService.signInWithGoogle()` calls `supabase.auth.signInWithOAuth({ provider: 'google' })`.
3. Supabase redirects to Google, then back to the site with session in URL hash.
4. `detectSessionInUrl: true` picks up the session.
5. `onAuthStateChange` reloads the page to apply auth state.
6. `handle_new_user` trigger creates a `profiles` row with role student (or owner if allowlisted).
7. `AuthUI` renders user email, role badge, and sign-out button. Progress syncs from cloud.

## Roles

- `owner`: full personal workspace + creator console.
- `student`: simplified student workspace.

## Owner setup

1. Add owner email to `owner_allowlist` via Supabase SQL dashboard before first sign-in.
2. Sign in with Google using that email. Profile role becomes `owner`.

## Access control

- Unapproved visitors: no access (future: restrict by allowlist of student emails).
- Revoked students: RLS denies further reads/writes.
- Students cannot promote themselves: role column is not updatable by students (RLS update policy allows own row update, but role changes require owner or service role).