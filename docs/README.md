# Frontend documentation

This directory documents the public Next.js portal and its administration UI.
The Laravel API, PostgreSQL access, publication rules, and media storage are
maintained in the separate `sumberarum-web-be` repository.

The frontend repository is safe to operate as a public GitHub repository only
when the boundaries in
[Public-repository security](public-repository-security.md) are followed.

## Start here

| Reader | Recommended path |
| --- | --- |
| New developer | [Local development](local-development.md) → [Architecture](architecture.md) → [Testing and troubleshooting](testing-and-troubleshooting.md) |
| Contributor | [Contributing](contributing.md) → [Responsive and accessibility](responsive-and-accessibility.md) |
| CMS operator | [Admin CMS guide](admin-cms.md) → [Responsive and accessibility](responsive-and-accessibility.md) |
| Reviewer/designer | [Route ledger](ROUTE_LEDGER.md) → [Responsive and accessibility](responsive-and-accessibility.md) |
| Release/security operator | [Public-repository security](public-repository-security.md) → [Vercel deployment and rollback](deployment-vercel.md) |

## Documentation map

- [Architecture](architecture.md) — repository split, public rendering, admin
  BFF/session flow, API adapters, fallbacks, images, and security headers.
- [Local development](local-development.md) — Node setup, backend dependency,
  environment variables, local URLs, and temporary admin handoff.
- [Contributing](contributing.md) — branch/PR flow, frontend rules, cross-repo
  contracts, dependency review, and required checks.
- [Admin CMS guide](admin-cms.md) — login, roles, media lifecycle, site assets,
  officials hierarchy, institutions, and PKK/Posyandu portrait editing.
- [Responsive and accessibility](responsive-and-accessibility.md) — breakpoints,
  mobile navigation, hierarchy behavior, CMS tables/forms, touch targets, and
  phone QA matrix.
- [Route ledger](ROUTE_LEDGER.md) — every public/admin route and Laravel
  dependency.
- [Testing and troubleshooting](testing-and-troubleshooting.md) — local checks,
  CI/Dependabot, common frontend/backend integration failures, and diagnostics.
- [Vercel deployment and rollback](deployment-vercel.md) — environment
  separation, custom domains, indexing gate, smoke tests, and rollback.
- [Public-repository security](public-repository-security.md) — browser-public
  boundaries, threat model, confidential-asset exclusions, dependency process,
  pre-push checks, and incident rotation.
- [Vulnerability reporting](../.github/SECURITY.md) — private reporting path for
  security issues.

## Source of truth

Use this order when documentation and code disagree:

1. `src/app` for routes and route handlers;
2. `src/lib/api.ts` and `src/lib/types.ts` for public API adapters;
3. `src/lib/admin-config.ts` for CMS fields/resources;
4. `src/app/api` for BFF security and proxy behavior;
5. `next.config.ts` for image/CSP/security-header behavior;
6. `src/app/globals.css` for responsive behavior;
7. this documentation.

Update the affected document in the same pull request whenever those contracts
change.
