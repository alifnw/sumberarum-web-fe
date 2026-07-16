# Frontend local development

## Requirements

- Node.js 24, matching CI, or a currently supported Node.js LTS compatible with
  the lockfile.
- npm 11 or the npm version bundled for the selected Node release.
- The sibling Laravel backend running at `http://127.0.0.1:8000`.

## First setup

From this repository:

```bash
cp .env.example .env.local
npm ci
npm run dev
```

Open:

- public site: `http://localhost:3000`;
- admin login: `http://localhost:3000/admin/login`.

Use `npm ci`, not `npm install`, for reproducible lockfile-based setup.

## Start the complete local stack

Terminal 1, backend:

```bash
cd ../sumberarum-web-be
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

Terminal 2, frontend:

```bash
cd ../sumberarum-web-fe
npm run dev
```

The backend database seed does not create a password. Create a temporary local
administrator in the backend terminal:

```bash
php artisan dev:admin --email=admin@sumberarum.test
```

Use the generated password at `/admin/login`. Do not copy it into this
repository, screenshots, issues, or documentation. When finished:

```bash
php artisan dev:admin --email=admin@sumberarum.test --delete
```

## Environment reference

All frontend keys are documented in `.env.example`.

| Variable | Exposure | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Browser and server | Public Laravel origin and only allowed remote media origin. Never put a database URL here. |
| `BACKEND_URL` | Server only | Laravel origin used by admin/session/contact route handlers. |
| `NEXT_PUBLIC_SITE_URL` | Browser/build metadata | Canonical frontend origin for metadata, `robots.txt`, and sitemap. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Browser/build | `false` by default; opt in only after production content/privacy review. |
| `NEXT_PUBLIC_CONTACT_FORM_ENABLED` | Browser | Enables the contact form when Laravel's endpoint is deployed. |
| `NEXT_DIST_DIR` | Build/runtime | Optional relative build directory, useful for isolated verification builds. |

Local values:

```dotenv
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
BACKEND_URL=http://127.0.0.1:8000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_ALLOW_INDEXING=false
NEXT_PUBLIC_CONTACT_FORM_ENABLED=true
NEXT_DIST_DIR=.next
```

Rules:

- `.env.local` is ignored and must remain untracked.
- `NEXT_PUBLIC_*` values are embedded into browser/build output; they are never
  secrets.
- `BACKEND_URL` is server-only, but an API origin should still not be treated as
  a credential.
- Supabase connection values, service keys, Laravel `APP_KEY`, and admin
  credentials never belong in this repository.
- Restart `npm run dev` after changing environment values. Rebuild after
  changing the API origin because CSP and image configuration are generated
  from it.

## Commands

```bash
npm run lint
npm run typecheck
npm run build
npm run check
npm audit --audit-level=high
```

`npm run check` runs lint, type checking, and a production build.

To avoid overwriting a build another process is using:

```bash
NEXT_DIST_DIR=.next-verify npm run build
```

## Local behavior when the backend is unavailable

In `next dev`, when `NEXT_PUBLIC_API_URL` points to localhost, selected service
pages may show conservative, labelled fallback content. Named aparatur data is
never bundled. Production builds render unavailable or empty states during an
API outage. Detail pages distinguish an API `404` from a connection failure.
The admin interface cannot operate without Laravel and will show a
backend/session error.

Do not use fallback rendering as evidence that database seeding or publication
worked. Verify the user-facing record with the backend running.

## Next steps

- Read [Admin CMS guide](admin-cms.md) before editing content.
- Read [Responsive and accessibility](responsive-and-accessibility.md) before
  changing layouts.
- Use [Testing and troubleshooting](testing-and-troubleshooting.md) when setup
  or integration fails.
