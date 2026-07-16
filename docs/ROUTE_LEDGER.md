# Route and scope ledger

This ledger records the local-development surface and its Laravel dependency.
All public content endpoints return only published records.

## Public routes

| Frontend route | Purpose | Laravel source |
| --- | --- | --- |
| `/` | Home, authentic village hero, services, leadership, news, UMKM, map/budget teasers | `/api/v1/site-settings` asset map, `/profile`, `/officials`, `/services`, `/news`, `/umkm`, `/transparency/summary` |
| `/profil` | History, geography, vision, missions, and editable village documentation | `/api/v1/site-settings` asset map, `/api/v1/profile` |
| `/profil/aparatur` | Editable group photo, portrait-enabled executive hierarchy, and separate BPD panel | `/api/v1/site-settings` asset map, `/api/v1/officials`, `/api/v1/institutions/bpd` |
| `/layanan` | Searchable service list | `/api/v1/services` |
| `/layanan/[slug]` | Requirements, process, contacts, forms | `/api/v1/services/{slug}` |
| `/kelembagaan` | Published institutions | `/api/v1/institutions` |
| `/kelembagaan/[slug]` | Institution profile, members and programs | `/api/v1/institutions/{slug}` |
| `/berita` | Searchable and paginated articles | `/api/v1/news` |
| `/berita/[slug]` | Sanitized article content | `/api/v1/news/{slug}` |
| `/umkm` | Searchable and paginated published businesses | `/api/v1/umkm` |
| `/umkm/[slug]` | Published business profile | `/api/v1/umkm/{slug}` |
| `/transparansi` | Fiscal summary, projects and documents | `/api/v1/transparency/*` |
| `/peta-desa` | Non-kadastral orientation visual | Published profile geography plus document-derived, review-needed fallback |
| `/pengaduan` | Minimal contact/aspiration channel | `POST /api/v1/contact-messages` through `/api/public/contact` |
| `/privasi` | Local-development privacy notice | Static reviewed copy |

Shared header/footer values and the four curated visual slots come from
`/api/v1/site-settings`. Text settings remain limited by the backend
public-setting allowlist, while visual slots resolve only explicitly published
public media.

Search indexing is denied by default in metadata and `robots.txt`. A reviewed
production deployment must explicitly set `NEXT_PUBLIC_ALLOW_INDEXING=true`.

The Figma source establishes a desktop direction and does not provide an
authoritative mobile-frame set. Responsive behavior is implemented in code and
documented in [Responsive and accessibility](responsive-and-accessibility.md).

## Admin routes

| Frontend route | Purpose |
| --- | --- |
| `/admin/login` | Establish HttpOnly admin session |
| `/admin` | Dashboard and publication reminders |
| `/admin/[resource]` | Search, pagination, table, confirmation controls |
| `/admin/[resource]/baru` | Typed create form |
| `/admin/[resource]/[id]` | Typed update form |

Generic CMS resources cover settings, primary site-asset slots, profile,
officials, institutions and nested members/programs/documents, services and
nested steps/requirements/forms/contacts, news/categories/tags, fiscal
years/budget/revenue/projects/documents, UMKM/categories, media, users, contact
messages, and read-only audit logs. Media relationships use a thumbnail picker;
published slots and official portraits must reference public media.

Media records can be edited after upload for alt text, caption, and visibility.
Institution-member portrait fields drive the editable PKK/Posyandu cards. The
officials hierarchy is derived from API `children`/`parent_id` and `sort_order`,
not hard-coded position names.

## Deliberately excluded

- Civil-registration submission and uploads
- Payments, e-commerce, and external government integrations
- Public complaint reads
- Resident NIK/KK, household, health, child, migration, custody, or immigration
  data
- Confidential source PDFs, spreadsheets, internal reports, and unapproved
  photographs
- Unverified population totals, project progress, budget realization, service
  fees/durations, current expired rosters, or fabricated editorial content
