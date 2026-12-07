# Foundation – first incremental delivery

Base: supplied ns-v2-clean archive, extracted source. Existing anonymous authentication, practice, multiplayer, question banks and SQL retained. No database changes.

## Install on feature/v2-foundation
1. Ensure `git status` is clean and preserve your local `.env` and `.git` directory.
2. Extract ZIP and copy its contents over the repository root. Do not delete `.git` or `.env`.
3. Run `npm ci`, `npm run build`, `npm run dev`.
4. Check nickname login, mixed/topic/situations practice, hints and feedback, room create/join/play, mobile navigation at 375px and desktop at 1440px. Verify no horizontal overflow.
5. Review `git diff` before committing. Do not deploy or merge until checks pass.

## Changes
- Dark navy/purple theme and responsive dashboard hero, isolated Hero SCSS module.
- Existing global selectors retained in separate SCSS partials to avoid changing game markup. Theme tokens and overrides centralised.
- Mobile navigation active states and corrected multiplayer banner copy.
- Asset paths prepared; artwork is not included. Missing character uses a fallback. Missing background uses gradient.

## Pending
React Router, separate game selection and future module pages, full component-level SCSS migration, authentication, question bank and game changes are not part of this first increment. Existing state-based navigation is retained. Build and browser tests not executed successfully: dependencies unavailable in local cache and installation timed out. No live Supabase tests performed.
