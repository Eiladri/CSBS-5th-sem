# Database and sign-in setup

The migration in `migrations/` was applied to the project "CSBS - 5th sem" on 22 December 2026. Run it again only on a new project.

## What you still need to do

1. **Google Cloud Console.** Create an OAuth client of type "Web application". Add this redirect URI:
   `https://hxeincmtsrjehztwbqjm.supabase.co/auth/v1/callback`
   If the consent screen is in testing mode, either publish it or add every classmate as a test user.
2. **Supabase, Authentication, Providers.** Turn on Google and paste the client ID and secret. Never put the secret in this repository. Turn off the Email provider, since nobody needs a password here.
3. **Supabase, Authentication, URL Configuration.** Set the site URL to your real address. Add these redirect URLs:
   - `https://YOUR-SITE/**`
   - `http://127.0.0.1:8765/**` for `Start Mission 9.cmd`
4. **Supabase, SQL Editor.** Make yourself the owner, using the Google address you sign in with, in lower case:

   ```sql
   insert into public.mission9_members (email, role) values ('you@gmail.com', 'owner');
   ```

After that, approve and remove classmates in the Creator console on the site.

## Who can do what

| | Own progress | Other people's progress | Approve or remove students | Become owner |
|---|---|---|---|---|
| Not approved | No | No | No | No |
| Student | Read and save | No | No | No |
| Owner | Read and save | No, only the last saved time | Yes | Only from this dashboard |

Removing a student closes their access at once. Their progress is kept and returns if you approve them again.

The older tables `profiles`, `user_progress` and `owner_allowlist` are empty and closed to the site. They were not deleted.

## Limits

Only accounts and progress are protected. Course text, questions and PDFs are ordinary files, so anyone with the site address can download them. Do not host material you may not share.

## Checking the rules

`tests/permissions/rls.cjs` runs the migration on a temporary local database and tries to break each rule.
