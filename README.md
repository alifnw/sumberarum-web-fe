# Website Desa Sumberarum — Frontend

Vercel-ready Next.js frontend for the public Desa Sumberarum portal and its
authenticated content-management interface. It consumes the separate Laravel
API; Supabase credentials and all database access remain in the backend.

## Documentation

- [Documentation index](docs/README.md)
- [Local development](docs/local-development.md)
- [Contributing](docs/contributing.md)
- [Architecture](docs/architecture.md)
- [Admin CMS guide](docs/admin-cms.md)
- [Responsive and accessibility](docs/responsive-and-accessibility.md)
- [Route ledger](docs/ROUTE_LEDGER.md)
- [Testing and troubleshooting](docs/testing-and-troubleshooting.md)
- [Vercel deployment and rollback](docs/deployment-vercel.md)
- [Public-repository security](docs/public-repository-security.md)
- [Vulnerability reporting](.github/SECURITY.md)

## Requirements

- Node.js 24 (or a currently supported Node.js LTS)
- npm 11+
- The sibling Laravel application running locally, normally at
  `http://127.0.0.1:8000`

## Local setup

```bash
cp .env.example .env.local
npm ci
npm run dev
```

Open `http://localhost:3000`. The administration interface is available at
`http://localhost:3000/admin/login`.

Start and migrate the Laravel backend separately. Do not add Supabase database
URLs, service keys, or Laravel secrets to this repository. The only
browser-visible backend setting is `NEXT_PUBLIC_API_URL`.

## Environment variables

| Variable | Visibility | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Browser and server | Public Laravel origin and public media host |
| `BACKEND_URL` | Server only | Laravel origin used by admin BFF route handlers |
| `NEXT_PUBLIC_SITE_URL` | Browser and server | Canonical frontend URL for metadata |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Browser and server | Opts a reviewed production deployment into search indexing; defaults to `false` |
| `NEXT_PUBLIC_CONTACT_FORM_ENABLED` | Browser | Enables the minimal contact form when the backend route exists |
| `NEXT_DIST_DIR` | Build | Optional relative Next.js build directory |

## Commands

```bash
npm run lint
npm run typecheck
npm run test:security
npm run build
npm run check
npm audit --audit-level=high
```

## Architecture and security

- Public pages are React Server Components with typed API adapters and explicit
  loading, error, fallback, and empty states.
- Admin login is sent to a Next.js route-handler BFF. The Laravel bearer token
  is stored only in an `HttpOnly`, `SameSite=Lax` cookie and is never written to
  `localStorage`.
- Admin proxy routes use a path allowlist and same-origin mutation checks.
  Laravel authorization, policies, validation, rate limiting, and audit logging
  remain authoritative.
- CMS rich text is accepted only from Laravel endpoints that sanitize content
  before persistence.
- Images are restricted to the configured Laravel origin. The app applies CSP,
  clickjacking, MIME-sniffing, referrer, and permissions headers.
- Media defaults to private. Publication states are deliberate, and
  super-administrator-only transitions are reflected in the UI.
- Official branding and documentary imagery come from the backend-managed
  `assets` map. The `branding.logo`, `home.hero`, `profile.village`, and
  `officials.group_photo` slots can be replaced through **Aset Utama Situs** in
  the CMS. Individual official records retain their own independently editable
  portrait media.
- Media relationship fields use a searchable visual selector with filename,
  visibility, thumbnail, and numeric ID; administrators do not need to memorize
  media IDs.
- The nested PostCSS version used by Next.js is overridden to a compatible
  patched release. Re-run `npm audit` and review the override whenever
  Next.js is upgraded.

## Content policy

The frontend does not publish confidential context documents, document scans,
resident identifiers, unapproved portraits, unverified population totals,
fabricated news/UMKM profiles, or invented service fees, durations, project
progress, and budget realization. The public repository does not bundle a
named aparatur roster; those records come from the published API. Conservative
service fallbacks are limited to local development against a local API.
Search indexing remains disabled unless `NEXT_PUBLIC_ALLOW_INDEXING=true` is
set deliberately after production content review.

See [docs/README.md](docs/README.md) for the complete developer, CMS, security,
responsive, and deployment documentation.

## Bundled font

Plus Jakarta Sans is distributed under the SIL Open Font License 1.1. Its
copyright notice and complete license are kept beside the font at
[`public/fonts/OFL.txt`](public/fonts/OFL.txt).
