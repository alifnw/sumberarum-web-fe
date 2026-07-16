# Vercel deployment and rollback

This repository is prepared for Vercel, but local implementation does not mean a
production project/domain has already been configured.

Vercel can deploy public or private GitHub repositories. This frontend is
documented to remain safe even when its source repository is public.

## Dependencies

Before deploying the frontend:

- deploy a matching Laravel API on HTTPS;
- connect Laravel to reviewed Supabase PostgreSQL;
- provide durable backend media storage;
- keep BFF-proxied uploads at or below 4 MiB, or replace them with reviewed
  direct signed object-storage uploads;
- configure backend `APP_URL` and exact `FRONTEND_URLS`;
- review all public content/media;
- keep indexing disabled.

Vercel must never connect directly to Supabase for this application.

## Create the project

Import the GitHub repository in Vercel and use the Next.js defaults:

- install: `npm ci`;
- build: `npm run build`;
- framework preset: Next.js;
- output: automatic.

Set the project Node.js version to `24.x`, matching CI. Vercel currently lists
24.x as an available/default major version; revisit this setting when the
repository moves to another supported LTS.

## Environment separation

Configure values separately for Development, Preview, and Production.

| Variable | Development/Preview | Production |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Staging/local API origin | Production public API/media origin |
| `BACKEND_URL` | Staging API reachable from Vercel | Production API reachable from Vercel |
| `NEXT_PUBLIC_SITE_URL` | Actual preview/custom staging origin | Canonical production frontend origin |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` | Keep `false` until final approval, then deliberately set `true` |
| `NEXT_PUBLIC_CONTACT_FORM_ENABLED` | Enable only against an intended test endpoint | Enable when the production endpoint/retention process is ready |
| `NEXT_DIST_DIR` | Omit/use `.next` | Omit/use `.next` |

`NEXT_PUBLIC_*` values are embedded into build/browser output. Do not put a
secret in them. `BACKEND_URL` is server-only but should contain only an origin,
not credentials.

Do not add Supabase URL/password/service key, Laravel `APP_KEY`, bearer tokens,
or admin passwords to the Vercel frontend project.

## Preview deployments

Preview deployments should use a staging backend/database and remain
non-indexed. Avoid sending preview admin writes to production.

If preview URLs require backend origin allowlisting, use a controlled staging
strategy. Do not set a wildcard production CORS allowlist for arbitrary Vercel
preview domains.

## Production domain and indexing

1. Attach the final frontend domain in Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` to that exact HTTPS origin.
3. Add the exact origin to backend `FRONTEND_URLS`.
4. Set the backend `APP_URL` to the public API/media HTTPS origin.
5. Rebuild so CSP and image patterns use the production API origin.
6. Confirm every subdomain covered by the frontend domain is HTTPS-ready; the
   non-development build sends HSTS with `includeSubDomains`.
7. Verify privacy/content/portrait/contact/document approval.
8. Only then set `NEXT_PUBLIC_ALLOW_INDEXING=true` and redeploy.

Verify:

- canonical metadata;
- `/robots.txt`;
- `/sitemap.xml`;
- `/admin` and `/api` remain disallowed;
- public images load without CSP/image-host errors.

## Release checks

Before promoting:

```bash
npm ci
npm audit --audit-level=high
npm run check
```

Review:

```bash
git status --short
git diff --check
git diff --cached
git diff --cached --name-only
```

Use the checklist in
[Public-repository security](public-repository-security.md).

## Post-deploy smoke test

- Home, profile, services, institutions, news, UMKM, transparency, map,
  contact, and privacy routes.
- Officials group image and hierarchy.
- PKK/Posyandu member portraits.
- Search/pagination/detail 404 behavior.
- Document download.
- `/robots.txt` and `/sitemap.xml`.
- Admin login/logout.
- Admin list/create/edit validation.
- Private upload, public promotion, public demotion, and blocked referenced
  media action.
- Same-origin mutation rejection from an unexpected origin.
- 360px and 390px public/admin QA.

Do not use a production personal-data submission as a smoke test.

## Rollback

Vercel retains previous deployments. If a frontend release fails:

1. stop promoting the faulty deployment;
2. restore/promote the previous known-good Vercel deployment;
3. verify its environment values still point to a compatible backend;
4. if API contracts changed, restore the matching backend release or ship a
   compatible forward fix;
5. rerun public/admin/mobile smoke tests;
6. document the incident without secrets.

A frontend rollback does not roll back database or media changes. Coordinate
with the backend deployment/rollback procedure when the release changed API
contracts or publication data.

## Environment-key rotation

After changing a server-only Vercel value, redeploy so route handlers receive
it. After changing any `NEXT_PUBLIC_*` value, a rebuild/redeploy is mandatory
because the value may be embedded in client assets and security configuration.

## Platform references

- [Vercel: Deploying Git repositories](https://vercel.com/docs/git)
- [Vercel: Environment variables](https://vercel.com/docs/environment-variables)
- [Vercel: Supported Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)
