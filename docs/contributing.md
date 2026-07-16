# Contributing

## Branch and review flow

1. Work in this frontend repository separately from the backend working tree.
2. Create a short-lived branch from the current integration branch.
3. Keep the change focused and preserve unrelated local work.
4. Run the frontend quality/security gate and responsive QA.
5. Push the branch and open a pull request into `develop`.
6. Merge only after review and green checks.
7. Reserve `main` for accepted release-ready code.

Use descriptive names such as `feat/pkk-cards`, `fix/admin-session`, or
`docs/vercel-runbook`.

## Frontend design rules

- Laravel remains authoritative for validation, authorization, and publication.
- Never connect directly to Supabase/PostgreSQL.
- Keep bearer tokens out of browser JavaScript/storage.
- Keep BFF paths allowlisted and mutations same-origin.
- Preserve loading, unavailable, not-found, empty, and validation states.
- Keep fallback content conservative and visibly distinguished from API data.
- Restrict remote images to the configured Laravel origin.
- Reuse existing design tokens/components before adding one-off styles.
- Treat desktop Figma as direction, not as proof of mobile behavior.
- Verify all visual changes at desktop, 820px, 390px, and 360px.

## Cross-repository contract changes

When a backend route/field/state changes:

1. update `src/lib/types.ts`;
2. update `src/lib/api.ts` or the admin route handler;
3. update `src/lib/admin-config.ts`;
4. update the BFF path allowlist if needed;
5. update route/admin documentation;
6. link the matching backend pull request and document deployment order.

Prefer compatibility that allows frontend and backend rollouts to overlap.

## Required checks

```bash
npm ci
npm audit --audit-level=high
npm run lint
npm run typecheck
npm run build
git diff --check
```

Use `NEXT_DIST_DIR=.next-verify` when another process owns `.next`.

Then run the matrix in
[Responsive and accessibility](responsive-and-accessibility.md), including
keyboard-only and reduced-motion checks.

## Pull-request description

Include:

- problem and intended user behavior;
- public/admin routes affected;
- API/environment/security-header/dependency changes;
- screenshots at representative desktop and phone widths when visual;
- empty/error/loading/mobile behavior;
- checks and manual browser verification;
- privacy/security impact;
- rollout/rollback notes;
- matching backend pull request when relevant.

Never include cookies, tokens, credentials, private message bodies,
confidential-source screenshots, or unapproved portraits.

## Dependency changes

- Use npm and commit the updated lockfile.
- Review transitive changes and upstream release/security notes.
- Keep Dependabot updates focused.
- Re-test login/BFF, CSP/images, and responsive behavior after framework
  upgrades.
- Reassess/remove the PostCSS override when upgrading Next.js.

## Commit hygiene

- Stage intentionally and inspect `git diff --cached`.
- Keep `.env.local`, `.vercel`, `.next`, logs, dumps, screenshots with personal
  data, and context artifacts out of Git.
- Use concise commits for coherent changes.
- Do not force-push a shared branch without coordination.
- Update documentation in the same change as behavior.
