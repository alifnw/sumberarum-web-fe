# Security policy

## Reporting a vulnerability

Please do not open a public issue for a suspected vulnerability, exposed
credential, private media URL, or personal-data disclosure.

Use GitHub's private vulnerability reporting / Security Advisory workflow for
this repository when it is available. If it is not enabled, contact a repository
maintainer privately and ask for a secure reporting channel before sending
technical details.

Include only what is necessary:

- affected route/component and repository revision;
- impact and reproducible steps;
- a minimal proof of concept with secrets and personal data redacted;
- suggested mitigation, if known.

Do not include live administrator credentials, bearer tokens, Supabase/database
keys, resident information, private message bodies, or unapproved photographs.

No fixed response-time commitment is currently published. Maintainers should
acknowledge privately, contain active exposure first, coordinate a fix, and
publish details only after affected users/data are protected.

## Supported version

Security fixes target the current default branch and the latest production
deployment. Older branches and preview deployments should not be treated as
supported releases.

## Scope

Relevant reports include:

- authentication/session or same-origin bypass;
- admin BFF path/proxy bypass;
- unauthorized content/media publication;
- cross-site scripting or unsafe rich content;
- private/confidential media exposure;
- secret leakage;
- dependency vulnerabilities with a plausible application impact.

General content corrections and non-security bugs may use the normal issue
tracker as long as they contain no private information.

See [Public-repository security](../docs/public-repository-security.md) for the
project threat model and incident checklist.
