# Frontend architecture

## Repository boundary

The frontend is a Vercel-ready Next.js 16 application using React 19 and
TypeScript. It contains:

- server-rendered public pages;
- public loading/error/fallback/empty states;
- the administrator interface;
- same-origin route handlers that act as a backend-for-frontend (BFF);
- a single reviewed fallback logo and bundled font.

It does not connect to PostgreSQL or Supabase. Database credentials, Laravel
`APP_KEY`, service-role keys, and media persistence belong only to the backend.

## Public rendering flow

```text
Browser
  └─ GET page from Next.js
       └─ React Server Component calls Laravel /api/v1/*
            └─ Laravel returns published content/public media metadata
       └─ Next.js renders HTML
  └─ Browser loads approved images from NEXT_PUBLIC_API_URL
```

Public adapters are in `src/lib/api.ts`. They:

- use `NEXT_PUBLIC_API_URL`;
- request JSON with a default 60-second revalidation interval;
- normalize relative media/download paths to the Laravel origin;
- distinguish `404` from an unavailable API;
- return typed API or fallback results.

Public detail pages call `notFound()` for a confirmed backend `404`. Network or
backend failures can render an unavailable state or explicitly labelled
fallback, depending on the page.

Bundled fallback content is enabled only in a non-production build that points
to localhost. It is for resilient local review, not a second publication
database. Named aparatur records are never bundled; production API failures
render unavailable or empty states instead of stale personnel data.

## Shared public shell

`PublicShell` reads `/api/v1/site-settings` and applies:

- village name, district, regency;
- public address/email/phone/WhatsApp;
- public Instagram link;
- the `branding.logo` media slot.

Header/footer defaults exist so the site remains navigable during local API
failure. The content-managed visual slots are:

- `branding.logo`;
- `home.hero`;
- `profile.village`;
- `officials.group_photo`.

The frontend repository bundles only a small logo fallback. Village imagery,
the officials group photo, and PKK/Posyandu portraits are served by the backend
media library and remain editable without a frontend release.

## Administrator BFF flow

```text
Admin browser
  └─ POST /api/admin/session
       └─ Next.js calls Laravel /api/v1/auth/login
            └─ receives Sanctum bearer token
       └─ stores token in HttpOnly SameSite=Lax cookie

Admin browser mutation
  └─ /api/admin/{allowlisted path}
       ├─ requires same-origin Origin/Sec-Fetch-Site
       ├─ reads HttpOnly token server-side
       └─ forwards request to Laravel with Authorization: Bearer ...
```

The plain token is never written to `localStorage` or returned to frontend
JavaScript after login. In production the cookie is also `Secure`.

The proxy accepts only known top-level paths and validated path segments. This
reduces open-proxy risk, but Laravel validation/authorization remains the
security boundary.

## Admin route structure

- `/admin/login` — login.
- `/admin` — authenticated dashboard.
- `/admin/[resource]` — searchable/paginated table.
- `/admin/[resource]/baru` — create.
- `/admin/[resource]/[id]` — edit.

The dynamic UI is driven by `src/lib/admin-config.ts`, while Laravel's
`config/content.php` is authoritative for validation and role transitions.
When a resource changes, both files must stay aligned.

## Officials and institution portraits

The officials page accepts either:

- a nested API tree through `children`; or
- a flat list through `parent_id`.

It normalizes and sorts the hierarchy using `sort_order`, rejects
self/cycle-producing flat relationships during display, and renders arbitrary
depth. On narrow screens the chart becomes an indented vertical hierarchy.

Officials use their own portrait relationship and fall back to initials.
The supplied perangkat desa image is a separate group-photo slot, not a source
for individual cards.

Institution member cards render each member's backend `media`. This is how
role-labelled PKK and Posyandu portraits remain independently editable.

## Images and URL policy

`next.config.ts` derives one allowed remote image origin from
`NEXT_PUBLIC_API_URL`. `src/lib/media.ts` also rejects arbitrary external media
origins. This prevents CMS values from turning the site into a general remote
image client.

Changing `NEXT_PUBLIC_API_URL` changes both browser-visible code and build-time
image/CSP configuration, so rebuild/redeploy after changing it.

## Security headers

All frontend routes receive:

- Content Security Policy;
- `Cross-Origin-Opener-Policy: same-origin`;
- `Referrer-Policy: strict-origin-when-cross-origin`;
- `X-Content-Type-Options: nosniff`;
- `X-DNS-Prefetch-Control: off`;
- `X-Frame-Options: DENY`;
- a restrictive `Permissions-Policy`.
- non-development-build HSTS with a one-year max age and subdomains.

The CSP limits scripts/styles/connect/images to the application and configured
Laravel origin. Development adds `unsafe-eval` for the Next.js toolchain;
non-development builds do not.

Next image optimization allows private/loopback addresses only when the
explicitly configured API host itself is `localhost`, `127.0.0.1`, or `::1`,
and remote-image redirects are disabled.

## Metadata and indexing

`NEXT_PUBLIC_SITE_URL` sets the metadata base, `robots.txt`, and sitemap URLs.
Indexing is denied by metadata and `robots.txt` unless
`NEXT_PUBLIC_ALLOW_INDEXING=true`.

Even when enabled, `/admin` and `/api` remain disallowed. Enabling indexing is a
content/privacy release decision, not a routine build setting.
