# Authentication – development candidate
Based on foundation-fixed. Existing quiz, multiplayer and question bank unchanged.

## Local testing
Keep .env and .git. Run npm ci, npm run build, npm run dev. Use a test Supabase project with existing game schema/functions if possible. No database changes are applied by the client. Apply 20261207_008_create_profiles.sql once after review; the app currently reads Auth metadata and the trigger mirrors it into profiles. Do not delete auth users or disable anonymous auth on the production project while the old client is live.

Enable email provider and configure confirmation and recovery mail. In Supabase Auth URL configuration allow the exact local origin (e.g. http://localhost:5173/) and approved preview/production origins. For Google, create a Web OAuth client, set the authorized redirect URI to the callback URL shown by Supabase Google provider, and enter client ID and secret in Supabase (never VITE env). Enable Google provider. Use test users if Google consent is in testing mode.

Test: register, confirm email, sign in, reload, Google login, profile rename, sign out, password recovery, two different accounts in same browser, solo and group games, mobile layout, browser back/forward. Check profiles row and RLS using two users. Old anonymous browser progress is intentionally not transferred to new accounts; new progress remains local and separated by user ID. No server-side progress sync yet. No React Router dependency: lightweight hash navigation is used for this candidate to preserve existing lockfile. Existing legacy styles remain; new auth styles are scoped. Build not verified because npm dependencies unavailable in environment. Do not merge to main before tests.
