# Urban Yards Call Center

A separate, desktop-first outreach application for researching, importing, deduplicating, calling, following up with, and transferring qualified prospects. Supabase is the authoritative data store; the application shares authentication with the existing Urban Yards dashboard while using isolated `call_center_*` tables and strict RLS.

## Local setup

1. Use Node.js 20 or newer and run `npm install`.
2. Copy `.env.example` to `.env` and set the public Supabase project URL and anonymous key. Never use a service-role key in browser configuration.
3. Apply `supabase/migrations/202607160001_call_center_schema.sql` in a staging project, add owner access rows, and verify policies before production.
4. Run `npm run dev`.

## Quality commands

- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run build`

## Netlify

Create a new Netlify site for this repository. Build command: `npm run build`. Publish directory: `dist`. SPA redirects and security headers are defined in `netlify.toml`. Required variables are `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_DASHBOARD_URL`, `VITE_GOOGLE_VOICE_URL`, and optional `VITE_ENABLE_DEMO_MODE` (keep `false` in production).

## Architecture notes

- Lists must query by workspace and use pagination; the active queue query should filter campaign/status and request only the selected page.
- Imports are previewed client-side, but production approval should call a transactional Supabase RPC that rechecks suppression and duplicates server-side.
- Dashboard conversion is isolated in `src/lib/dashboardTransfer.ts`. It intentionally refuses final writes until the current dashboard contacts/properties/leads schema and idempotency rules are verified.
- `supabase/seed.sql` is commented demo guidance and never runs as a production migration.
