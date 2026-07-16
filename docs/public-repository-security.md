# Public-repository security

The frontend GitHub repository is public. Assume every tracked file, commit,
pull-request diff, CI log, dependency name, route name, and
`NEXT_PUBLIC_*` value is observable and permanently copyable.

The application remains safe only if secrets and confidential source material
stay outside this repository and Laravel remains the authorization boundary.

## Exposure classification

### Browser/public by design

- all repository source and Git history;
- built JavaScript, HTML, CSS, source-map behavior if enabled by the platform;
- values prefixed `NEXT_PUBLIC_`;
- public API/media origins and endpoint names;
- public content returned by Laravel;
- the fallback Kabupaten Blitar logo;
- the bundled font and license;
- non-secret CI configuration and logs.

### Server-only frontend state

- `BACKEND_URL`;
- the HttpOnly admin cookie and its bearer-token value;
- Vercel server runtime logs/configuration.

Server-only does not mean harmless to leak. The bearer token is a credential.
`BACKEND_URL` is normally not secret, but must never contain embedded
credentials.

### Never present in this repository/Vercel frontend

- Supabase/PostgreSQL passwords or connection URIs;
- Supabase service-role or management keys;
- Laravel `APP_KEY`;
- administrator passwords;
- Sanctum/API tokens;
- mail/object-storage credentials;
- confidential agreements, source archives, internal reports, photographed
  rosters, database dumps, or private resident messages.

## Threat model

| Threat | Main control |
| --- | --- |
| Secret committed to public Git | `.env*` ignore, public-repo checklist, GitHub scanning/push protection where available, immediate key rotation |
| Admin token stolen by injected JS | HttpOnly cookie, Laravel HTML sanitization, CSP, no `localStorage` token |
| Cross-site admin mutation | same-origin `Origin`/`Sec-Fetch-Site` check, SameSite cookie, Laravel authorization |
| BFF used as open proxy | fixed top-level/path/resource allowlists |
| Malicious CMS HTML | backend sanitizer plus CSP; frontend renders only backend-sanitized fields |
| Arbitrary external image tracking | one API image origin in Next config and media URL validation |
| Private/unapproved image exposed | backend private default, super-admin promotion, referenced-media protection, public content review |
| Confidential source copied into site | repository/media provenance rules; source context is not public content |
| Dependency compromise/vulnerability | lockfile, `npm ci`, CI audit, weekly Dependabot, reviewed upgrades |
| Accidental indexing of review site | indexing false by default in metadata and `robots.txt` |
| Public code reveals API authorization assumptions | Laravel enforces roles/states independently of UI |

## Confidential asset policy

Tracked frontend public assets are intentionally limited to:

- `public/assets/logo-kabupaten-blitar.png`;
- `public/fonts/PlusJakartaSans-Variable.ttf`;
- `public/fonts/OFL.txt`.

Current tracked-public manifest:

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `public/assets/logo-kabupaten-blitar.png` | 44101 | `bdbdb432fe568c3c99e7f4e661afee16ecad14106f6d7052eb29683d19233468` |
| `public/fonts/PlusJakartaSans-Variable.ttf` | 176288 | `89b3fb38aa0d275d7a731d0d817a4f1622b316b4d7fbdedcf02ee9099ff68bc8` |
| `public/fonts/OFL.txt` | 4401 | `f9a8e776b4b048227f2f046b8716083eb04b1539d9ad1d4b87e81c1df28f86e3` |

Do not copy village photographs, officials/member portraits, source PDFs,
spreadsheets, DOCX files, ZIP archives, chat exports, or roster images into
`public/`. Approved dynamic imagery belongs in backend media storage so
visibility and references are managed.

The officials group photograph is not an individual portrait source. The
role-labelled PKK/Posyandu portraits are backend media and must remain editable.
The photographed roster is never a public asset.

## Vercel environment rules

- Separate Development, Preview, and Production values.
- Use a staging backend for previews; never point untrusted preview work at the
  production CMS.
- Keep preview/indexing false.
- Never paste a database/Supabase secret into a frontend variable.
- Rebuild after changing the API origin because CSP/image rules are build-time.
- Limit Vercel project/admin access and remove departed collaborators.
- Review build/runtime logs before sharing; redact cookies/tokens/personal data.
- `BACKEND_URL` is validated as HTTP(S), rejects embedded credentials, and is
  isolated in a `server-only` module; keep future imports inside server code.

## Dependency and update process

The repository uses:

- exact Next/React versions in `package.json`;
- a committed npm lockfile;
- `npm ci` in CI;
- high-severity production dependency audit in CI;
- weekly Dependabot for npm and GitHub Actions;
- a PostCSS override under Next.js.

For dependency updates:

1. read upstream release/security notes;
2. review manifest and lockfile diffs;
3. run audit/lint/typecheck/build;
4. test BFF login/session/proxy behavior;
5. test CSP and images;
6. run desktop and 360/390px QA;
7. remove the PostCSS override when upstream no longer needs it rather than
   carrying it indefinitely.

## Pre-push checklist

```bash
git status --short
git diff --check
git diff --cached
git diff --cached --name-only
npm audit --audit-level=high
npm run check
```

Inspect staged names/diffs for:

- `.env`, `.vercel`, private keys, tokens, passwords, connection strings;
- context/source/confidential documents;
- unapproved images or identity documents;
- generated `.next` output, logs, screenshots, or dumps;
- personal data or named personnel rosters in fallback fixtures/tests/docs;
- accidental weakening of CSP, origin checks, path allowlists, indexing, or
  cookie flags.

If available in the GitHub organization, enable secret scanning, push
protection, private vulnerability reporting, branch protection, required CI,
and dependency alerts.

## Vulnerability disclosure

Follow [`.github/SECURITY.md`](../.github/SECURITY.md). Do not publish an
exploit, credential, personal record, or private URL in a GitHub issue.

## Incident response

### Secret or token exposed

1. Assume compromise immediately.
2. Revoke/rotate the value at its issuer before rewriting Git history.
3. For an admin token/account, revoke Sanctum tokens and deactivate/rotate the
   account.
4. For a Supabase/database key, rotate it in Supabase/backend hosting; it should
   never have been needed by this frontend.
5. Update Vercel/backend environment values.
6. redeploy affected services.
7. review GitHub, Vercel, Laravel, Supabase, and audit logs.
8. purge the secret from Git history if necessary, without treating purge as a
   replacement for rotation.

### Confidential file or portrait exposed

1. Remove it from public content/storage and the Git tree.
2. Demote/delete backend media and purge caches where possible.
3. Assume public copies may exist.
4. Notify the responsible village authority and follow applicable privacy
   response procedures.
5. Rotate any credentials inside the file.
6. Rewrite Git history if appropriate, then require collaborators to re-clone.

### Vulnerable dependency

1. Confirm affected package/version and exploitability.
2. Patch/upgrade or apply a reviewed mitigation.
3. Run the full gate and critical route/mobile smoke tests.
4. deploy the fix.
5. record affected releases and monitor for exploitation.

Never include the secret or unnecessary personal data in the incident record.
