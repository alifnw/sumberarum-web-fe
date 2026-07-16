# Admin CMS guide

The frontend CMS is a typed interface over the Laravel API. Backend policies and
validation remain authoritative.

## Login and session

Open `/admin/login` and use an account provisioned by a super administrator.
For local development, create and remove the temporary account with the backend
`php artisan dev:admin` command described in
[Local development](local-development.md).

The frontend stores the Laravel token in an HttpOnly cookie, not browser
storage. Logout revokes the current backend token and clears the cookie.

If the session expires, log in again rather than retrying a saved mutation.

## Roles

- **Editor** — prepares draft/inactive content and uploads private media.
- **Super administrator** — publishes/activates content, manages public media,
  users, and audit logs, and performs protected deletion.

The UI disables known restricted publication values for editors. A direct API
call is still rejected by Laravel, so never treat UI visibility as the
authorization source.

## Resource screens

Each resource list provides search, pagination, reload, table columns, and
actions. Create/edit forms use backend field validation and display the first
message next to each invalid field.

Relationship fields that are not media pickers currently use numeric IDs. Find
an ID from an existing record's edit URL or the backend admin API, and confirm
the relationship before publication.

JSON fields accept valid JSON arrays/objects. A malformed comma/bracket produces
a local parse error before the request is sent.

## Publication workflow

1. Create a draft/inactive parent record.
2. Upload/prepare media privately.
3. Verify source, spelling, dates, terms, links, and consent.
4. Ask a super administrator to make approved media public.
5. Choose the media on the content record.
6. Review hierarchy and child records.
7. Publish/activate with a super administrator.
8. Open the public route in a separate tab and verify the result.
9. Inspect the audit log for the status transition.

Editors cannot directly revise public content. A super administrator should
return it to draft/inactive first when a longer editorial review is needed.

## Media

### Upload

Open **Media** → **Tambah Media**. Supported files are JPEG, PNG, WebP, PDF,
DOCX, and XLSX up to 4 MiB.

- Choose **Privat** while reviewing.
- Add useful alternative text for every meaningful image.
- Use captions for public context/provenance, not private notes.
- Do not upload confidential source documents or the photographed roster.

Only super administrators can create public media.

### Edit

The Media table's **Edit** action can update:

- alternative text;
- caption;
- visibility.

Editors can edit private media. Public media rows are read-only for editors and
show a **Hanya super administrator** notice instead of an edit action; opening a
previously saved public-media edit URL shows the same protected-state guidance.

Promotion/demotion physically moves the backend file between private/public
storage. When media is referenced, Laravel blocks demotion/deletion with a
validation error. Replace or remove all relationships first.

The searchable media picker on image fields loads only JPEG/PNG/WebP media and
shows ID, filename/alt text, visibility, and a thumbnail when available.
Document fields use the same picker without the image-only filter.
Public/active image fields require public raster media.

## Aset Utama Situs

Exactly four keys are supported:

| Key | Use |
| --- | --- |
| `branding.logo` | Header/footer logo |
| `home.hero` | Home documentary hero |
| `profile.village` | Profile village image |
| `officials.group_photo` | Perangkat desa group photograph |

Select an approved public image, keep the correct stable key, and publish the
slot. The logo also has a small repository fallback; the other large images are
backend-managed only.

## Aparatur Desa

Fields controlling the structure:

- **ID Atasan** (`parent_id`) — direct supervisor;
- **Tingkat struktur** (`level`) — depth hint;
- **Unit** — organizational label;
- **Urutan** (`sort_order`) — display order;
- **Foto Aparatur** — individual portrait.

The public hierarchy follows `parent_id` and supports arbitrary depth. Avoid
self-parenting and cycles. If the chart changes unexpectedly, verify the parent
chain and ordering.

The supplied officials asset is a group photograph only. Individual official
cards use initials until an authorized role-matched portrait is uploaded and
selected on that official record.

## Lembaga, PKK, and Posyandu

Use:

- **Lembaga** for the institution page;
- **Pengurus Lembaga** for each appointment and portrait;
- **Program Lembaga** for public activities;
- **Dokumen Lembaga** for reviewed downloads.

To update a PKK/Posyandu member:

1. Open **Pengurus Lembaga**.
2. Search the member/position.
3. Confirm the numeric institution ID points to PKK or Posyandu.
4. Edit name, position, division, term, parent, and order as needed.
5. Choose the correct public role portrait in **Foto Anggota**.
6. Save inactive while reviewing; a super administrator activates it.
7. Verify `/kelembagaan/pkk` or `/kelembagaan/posyandu` at desktop and phone
   width.

The backend seeds 12 editable PKK appointments and 6 editable Posyandu
appointments from 16 supplied role-labelled web portraits. Some people hold
separate roles in both institutions, so edit the intended appointment rather
than assuming one record controls every role. A BUMDes shell remains draft.

Never upload/display the handwritten roster or copy family/spouse information
from source material.

## Services

Create the main **Layanan** first, then attach its ID to:

- **Alur Layanan**;
- **Persyaratan**;
- **Formulir Layanan**;
- **Kontak Layanan**.

The site provides verified information only; it does not accept online
civil-registration applications. Leave unknown fees, durations, requirements,
and hours blank instead of inventing them.

## News, transparency, and UMKM

For news, create categories/tags before articles and use public cover media.

For transparency, work in dependency order: fiscal year → categories →
items/revenue → projects/documents. Never label plan/amendment figures as
realization, and leave unknown realization empty.

For UMKM, obtain approval for public owner/contact/location/product/photo data
before publication. Use the public WhatsApp field only when the business has
authorized it.

## Destructive actions

The UI asks for browser confirmation and sends `confirm=true`. Deletion is
limited to super administrators in the current UI. Laravel can additionally
block deletion because of role, publication state, relationships, or final-admin
protection.

Audit logs are not content backups. Confirm database/media backups before
destructive production maintenance.
