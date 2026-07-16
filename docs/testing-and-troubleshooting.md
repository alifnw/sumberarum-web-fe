# Testing and troubleshooting

## Local verification

Run:

```bash
npm ci
npm audit --audit-level=high
npm run lint
npm run typecheck
npm run build
```

Or:

```bash
npm run check
```

`npm run check` includes security-invariant tests but not `npm audit`, so run
both for a release.

Use a separate output directory if another development/build process owns
`.next`:

```bash
NEXT_DIST_DIR=.next-verify npm run build
```

## CI and dependency updates

`.github/workflows/ci.yml` runs on pull requests and pushes to `main` or
`develop`. It uses Node 24 and runs:

1. `npm ci`;
2. production dependency audit at high severity;
3. ESLint;
4. TypeScript no-emit check;
5. production build.

The workflow uses non-secret local URLs and disables contact/indexing.

Dependabot checks npm and GitHub Actions weekly. For an update pull request:

- read upstream release/security notes;
- inspect `package-lock.json` changes;
- run the full local gate;
- test login/BFF routes for Next.js updates;
- test image/CSP behavior;
- rerun the 360/390px QA matrix;
- keep the nested PostCSS override only while it remains necessary and patched.

## Common failures

### `npm ci` rejects the lockfile

Use the committed `package-lock.json` and a compatible npm version. If a
dependency change is intentional, regenerate the lockfile with `npm install`,
review it, then return to `npm ci` for verification.

### Build cannot reach Laravel

Most public API adapters handle an unavailable backend and can build with
fallback/empty states, but configuration still must contain a valid URL.
Confirm:

```dotenv
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
BACKEND_URL=http://127.0.0.1:8000
```

Start Laravel for user-facing integration verification.

### `Invalid src prop` or image refused by CSP

The image origin must exactly match `NEXT_PUBLIC_API_URL`, including scheme,
host, and port. Restart/rebuild after changing it because both Next image
patterns and CSP are generated at build time.

### Admin login says backend unavailable

- Confirm Laravel is running and `/up` works.
- Confirm server-only `BACKEND_URL`.
- Confirm the development account still exists and is active.
- Check whether the login throttle was triggered.
- Inspect terminal logs without printing the password/token.

### Login succeeds but `/admin` redirects to login

The session cookie may be absent, expired, or rejected:

- use the same frontend host consistently (`localhost` vs `127.0.0.1`);
- confirm the browser accepted the HttpOnly cookie;
- log out/in after rotating the backend account;
- check backend `/api/v1/auth/me`;
- confirm frontend/server clocks.

### Mutation returns “Permintaan lintas situs ditolak”

The BFF requires a same-origin `Origin` and compatible `Sec-Fetch-Site`.
Submit through the actual frontend UI. Reverse proxies must preserve correct
host/proto headers. Do not weaken the check to accept arbitrary origins.

### Admin route returns 404

The BFF path allowlist or `admin-config` may not include the resource, the user
may lack a super-admin-only screen, or Laravel may not expose the endpoint.
Align:

- frontend `src/lib/admin-config.ts`;
- frontend `src/app/api/admin/[...path]/route.ts`;
- backend `routes/api.php`;
- backend `config/content.php`.

### Form returns 422

Field errors come from Laravel. Common causes:

- private media selected for public/active content;
- document selected for an image field;
- duplicate key/slug/year;
- invalid numeric relation ID;
- malformed JSON;
- editor attempting a public transition;
- referenced media being demoted/deleted.

### CMS changes do not appear immediately

Public reads use a default 60-second revalidation. Reload after that interval or
perform a fresh request. Also verify the record/media is truly public in the
backend.

### Public route shows fallback notice

The API request failed or a local-development service fallback was selected.
Check Laravel health, `NEXT_PUBLIC_API_URL`, CORS/networking, and the backend
route. Production builds and aparatur pages do not use named bundled fallbacks.
A fallback page is not proof that CMS data exists.

### Officials hierarchy is wrong

Confirm `parent_id`, `sort_order`, and publication state in the CMS. The
component handles nested or flat payloads and avoids display cycles, but invalid
data can be promoted to a root. Fix the backend relationship rather than
hard-coding a frontend position name.

### PKK/Posyandu portrait does not appear

- Confirm the member appointment is active.
- Confirm its `media` is public raster media.
- Confirm the frontend type still includes member `media`.
- Confirm the image origin matches `NEXT_PUBLIC_API_URL`.
- Wait for/reload past the revalidation interval.

### Phone layout overflows

Inspect the element at 360px and 390px. Frequent causes are unbroken URLs,
long table content outside `.table-wrap`, fixed widths, and controls added
without wrapping. Use the existing responsive primitives rather than hiding
content.

## Browser-visible diagnostics

Check the final outcome, not only terminal success:

- `/robots.txt` and `/sitemap.xml`;
- public images and document downloads;
- 404 versus API-unavailable behavior;
- admin login/logout and cookie attributes;
- media promotion/demotion;
- public route after CMS publication;
- 360px and 390px views.

Do not include cookies, bearer tokens, credentials, or personal message bodies
in screenshots or bug reports.
