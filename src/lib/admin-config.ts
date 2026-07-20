import type { IconName } from "@/components/icon";

export type AdminField = {
  name: string;
  label: string;
  type?:
    | "text"
    | "email"
    | "password"
    | "number"
    | "textarea"
    | "date"
    | "datetime-local"
    | "checkbox"
    | "select"
    | "json"
    | "media"
    | "file";
  required?: boolean;
  help?: string;
  options?: Array<{ label: string; value: string }>;
  createOnly?: boolean;
  full?: boolean;
  defaultValue?: unknown;
  mediaKind?: "image" | "any";
};

export type AdminResource = {
  key: string;
  label: string;
  singular: string;
  description: string;
  endpoint?: string;
  icon: IconName;
  group:
    | "Desa"
    | "Layanan"
    | "Berita"
    | "Transparansi"
    | "UMKM"
    | "Sistem";
  titleField: string;
  columns: Array<{ key: string; label: string }>;
  fields: AdminField[];
  readOnly?: boolean;
  superAdminOnly?: boolean;
  upload?: boolean;
  superAdminTransition?: {
    field: string;
    values: Array<string | boolean>;
  };
};

const publicationFields: AdminField[] = [
  {
    name: "status",
    label: "Status publikasi",
    type: "select",
    options: [
      { label: "Draf", value: "draft" },
      { label: "Terbit", value: "published" },
      { label: "Arsip", value: "archived" },
    ],
  },
  {
    name: "published_at",
    label: "Waktu terbit",
    type: "datetime-local",
    help: "Kosongkan untuk menggunakan waktu saat diterbitkan.",
  },
];

const sortField: AdminField = {
  name: "sort_order",
  label: "Urutan",
  type: "number",
};

const relationId = (name: string, label: string): AdminField => ({
  name,
  label,
  type: "number",
  help: "Gunakan ID dari data terkait.",
});

const mediaId = (
  name: string,
  label: string,
  mediaKind: NonNullable<AdminField["mediaKind"]> = "image",
): AdminField => ({
  name,
  label,
  type: "media",
  mediaKind,
  help: "Pilih media yang sudah diunggah. Media untuk konten terbit harus berstatus publik.",
  full: true,
});

const resources: AdminResource[] = [
  {
    key: "site-settings",
    label: "Pengaturan Situs",
    singular: "Pengaturan",
    description: "Identitas, kontak, tautan, dan konfigurasi konten publik.",
    icon: "dashboard",
    group: "Desa",
    titleField: "key",
    columns: [
      { key: "key", label: "Kunci" },
      { key: "group", label: "Grup" },
      { key: "type", label: "Tipe" },
      { key: "is_public", label: "Publik" },
    ],
    fields: [
      { name: "group", label: "Grup", required: true },
      { name: "key", label: "Kunci", required: true },
      { name: "value", label: "Nilai", type: "json", full: true },
      {
        name: "type",
        label: "Tipe",
        type: "select",
        options: ["text", "textarea", "url", "email", "phone", "json", "boolean", "number", "image"].map(
          (value) => ({ label: value, value }),
        ),
      },
      { name: "is_public", label: "Dapat diakses publik", type: "checkbox" },
    ],
  },
  {
    key: "site-assets",
    label: "Aset Utama Situs",
    singular: "Slot Aset",
    description:
      "Logo dan foto utama yang digunakan pada halaman publik.",
    icon: "image",
    group: "Desa",
    titleField: "title",
    columns: [
      { key: "title", label: "Nama Slot" },
      { key: "key", label: "Kunci Tetap" },
      { key: "media.original_name", label: "Media" },
      { key: "status", label: "Status" },
    ],
    fields: [
      {
        name: "key",
        label: "Kunci slot",
        type: "select",
        required: true,
        options: [
          { label: "Logo Desa Sumberarum", value: "branding.logo" },
          { label: "Logo Kabupaten Blitar", value: "branding.kabupaten_logo" },
          { label: "Foto utama beranda", value: "home.hero" },
          { label: "Foto profil desa", value: "profile.village" },
          {
            label: "Foto bersama perangkat desa",
            value: "officials.group_photo",
          },
        ],
        help: "Pilih lokasi aset yang akan diperbarui.",
      },
      { name: "title", label: "Nama slot", required: true },
      {
        name: "description",
        label: "Keterangan penggunaan",
        type: "textarea",
        full: true,
      },
      mediaId("media_id", "Media yang ditampilkan"),
      sortField,
      ...publicationFields,
    ],
  },
  {
    key: "profile-sections",
    label: "Profil Desa",
    singular: "Bagian Profil",
    description: "Sejarah, visi-misi, geografi, dan narasi profil.",
    icon: "home",
    group: "Desa",
    titleField: "title",
    columns: [
      { key: "title", label: "Judul" },
      { key: "key", label: "Kunci" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "key", label: "Kunci", required: true },
      { name: "title", label: "Judul", required: true },
      { name: "slug", label: "Slug" },
      { name: "summary", label: "Ringkasan", type: "textarea", full: true },
      { name: "content", label: "Konten", type: "textarea", full: true },
      { name: "data", label: "Data terstruktur", type: "json", full: true },
      mediaId("media_id", "Media Profil"),
      sortField,
      ...publicationFields,
    ],
  },
  {
    key: "officials",
    label: "Aparatur Desa",
    singular: "Aparatur",
    description: "Struktur eksekutif Pemerintah Desa.",
    icon: "users",
    group: "Desa",
    titleField: "name",
    columns: [
      { key: "name", label: "Nama" },
      { key: "position", label: "Jabatan" },
      { key: "unit", label: "Unit" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "name", label: "Nama", required: true },
      { name: "position", label: "Jabatan", required: true },
      { name: "unit", label: "Unit" },
      relationId("parent_id", "ID Atasan"),
      mediaId("media_id", "Foto Aparatur"),
      { name: "level", label: "Tingkat struktur", type: "number" },
      { name: "biography", label: "Biografi", type: "textarea", full: true },
      { name: "email", label: "Email", type: "email" },
      { name: "phone", label: "Telepon" },
      { name: "term_start", label: "Awal masa jabatan", type: "date" },
      { name: "term_end", label: "Akhir masa jabatan", type: "date" },
      sortField,
      ...publicationFields,
    ],
  },
  {
    key: "institutions",
    label: "Lembaga",
    singular: "Lembaga",
    description: "Profil lembaga dan badan desa.",
    icon: "building",
    group: "Desa",
    titleField: "name",
    columns: [
      { key: "name", label: "Nama" },
      { key: "acronym", label: "Singkatan" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "name", label: "Nama", required: true },
      { name: "acronym", label: "Singkatan" },
      { name: "slug", label: "Slug" },
      { name: "summary", label: "Ringkasan", type: "textarea", full: true },
      { name: "description", label: "Deskripsi", type: "textarea", full: true },
      { name: "vision", label: "Visi", type: "textarea", full: true },
      { name: "mission", label: "Misi (JSON)", type: "json", full: true },
      { name: "address", label: "Alamat", type: "textarea", full: true },
      { name: "phone", label: "Telepon" },
      { name: "email", label: "Email", type: "email" },
      { name: "whatsapp", label: "WhatsApp" },
      mediaId("media_id", "Media Lembaga"),
      sortField,
      ...publicationFields,
    ],
  },
  {
    key: "institution-members",
    label: "Pengurus Lembaga",
    singular: "Pengurus",
    description: "Susunan pengurus dengan masa bakti yang terverifikasi.",
    icon: "users",
    group: "Desa",
    titleField: "name",
    columns: [
      { key: "name", label: "Nama" },
      { key: "position", label: "Jabatan" },
      { key: "institution_id", label: "ID Lembaga" },
      { key: "status", label: "Status" },
    ],
    fields: [
      relationId("institution_id", "ID Lembaga"),
      relationId("parent_id", "ID Atasan"),
      mediaId("media_id", "Foto Anggota"),
      { name: "name", label: "Nama", required: true },
      { name: "position", label: "Jabatan", required: true },
      { name: "division", label: "Divisi" },
      { name: "term", label: "Masa bakti" },
      { name: "biography", label: "Biografi", type: "textarea", full: true },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["active", "inactive", "archived"].map((value) => ({
          label: value,
          value,
        })),
      },
      sortField,
    ],
  },
  {
    key: "institution-programs",
    label: "Program Lembaga",
    singular: "Program",
    description: "Program kerja dan kegiatan publik lembaga.",
    icon: "calendar",
    group: "Desa",
    titleField: "title",
    columns: [
      { key: "title", label: "Judul" },
      { key: "institution_id", label: "ID Lembaga" },
      { key: "status", label: "Status" },
    ],
    fields: [
      relationId("institution_id", "ID Lembaga"),
      mediaId("media_id", "Media Program"),
      { name: "title", label: "Judul", required: true },
      { name: "slug", label: "Slug" },
      { name: "summary", label: "Ringkasan", type: "textarea", full: true },
      { name: "description", label: "Deskripsi", type: "textarea", full: true },
      { name: "starts_at", label: "Mulai", type: "date" },
      { name: "ends_at", label: "Selesai", type: "date" },
      sortField,
      ...publicationFields,
    ],
  },
  {
    key: "institution-documents",
    label: "Dokumen Lembaga",
    singular: "Dokumen Lembaga",
    description: "Dokumen publik yang terkait dengan lembaga.",
    icon: "file",
    group: "Desa",
    titleField: "title",
    columns: [
      { key: "title", label: "Judul" },
      { key: "document_type", label: "Jenis" },
      { key: "status", label: "Status" },
    ],
    fields: [
      relationId("institution_id", "ID Lembaga"),
      mediaId("media_id", "Dokumen/Media", "any"),
      { name: "title", label: "Judul", required: true },
      { name: "document_type", label: "Jenis dokumen" },
      { name: "description", label: "Deskripsi", type: "textarea", full: true },
      sortField,
      ...publicationFields,
    ],
  },
  {
    key: "services",
    label: "Layanan",
    singular: "Layanan",
    description: "Halaman utama setiap layanan warga.",
    icon: "file",
    group: "Layanan",
    titleField: "name",
    columns: [
      { key: "name", label: "Nama" },
      { key: "status", label: "Status" },
      { key: "is_featured", label: "Unggulan" },
    ],
    fields: [
      { name: "name", label: "Nama", required: true },
      { name: "slug", label: "Slug" },
      { name: "summary", label: "Ringkasan", type: "textarea", full: true },
      { name: "description", label: "Deskripsi", type: "textarea", full: true },
      { name: "icon", label: "Nama ikon" },
      { name: "duration", label: "Durasi terverifikasi" },
      { name: "cost_amount", label: "Nominal biaya", type: "number" },
      { name: "cost_label", label: "Label biaya" },
      { name: "office_hours", label: "Jam layanan", type: "textarea" },
      { name: "notes", label: "Catatan", type: "textarea", full: true },
      mediaId("hero_media_id", "Media Hero"),
      { name: "is_featured", label: "Layanan unggulan", type: "checkbox" },
      sortField,
      ...publicationFields,
    ],
  },
  {
    key: "service-steps",
    label: "Alur Layanan",
    singular: "Tahap Layanan",
    description: "Tahapan proses yang terhubung ke layanan.",
    icon: "arrow",
    group: "Layanan",
    titleField: "title",
    columns: [
      { key: "title", label: "Tahap" },
      { key: "service_id", label: "ID Layanan" },
      { key: "is_active", label: "Aktif" },
    ],
    fields: [
      relationId("service_id", "ID Layanan"),
      { name: "title", label: "Judul tahap", required: true },
      { name: "description", label: "Deskripsi", type: "textarea", full: true },
      { name: "timing", label: "Perkiraan waktu terverifikasi" },
      { name: "icon", label: "Nama ikon" },
      { name: "is_active", label: "Aktif", type: "checkbox" },
      sortField,
    ],
  },
  {
    key: "service-requirements",
    label: "Persyaratan",
    singular: "Persyaratan",
    description: "Dokumen, kelayakan, dan catatan persyaratan layanan.",
    icon: "check",
    group: "Layanan",
    titleField: "title",
    columns: [
      { key: "title", label: "Persyaratan" },
      { key: "service_id", label: "ID Layanan" },
      { key: "type", label: "Tipe" },
    ],
    fields: [
      relationId("service_id", "ID Layanan"),
      { name: "title", label: "Judul", required: true },
      { name: "description", label: "Deskripsi", type: "textarea", full: true },
      {
        name: "type",
        label: "Tipe",
        type: "select",
        options: ["document", "eligibility", "note"].map((value) => ({
          label: value,
          value,
        })),
      },
      { name: "is_active", label: "Aktif", type: "checkbox" },
      sortField,
    ],
  },
  {
    key: "service-documents",
    label: "Formulir Layanan",
    singular: "Formulir Layanan",
    description: "Berkas kosong yang aman untuk diunduh.",
    icon: "download",
    group: "Layanan",
    titleField: "title",
    columns: [
      { key: "title", label: "Judul" },
      { key: "service_id", label: "ID Layanan" },
      { key: "is_active", label: "Aktif" },
    ],
    fields: [
      relationId("service_id", "ID Layanan"),
      mediaId("media_id", "Dokumen/Media", "any"),
      { name: "title", label: "Judul", required: true },
      { name: "description", label: "Deskripsi", type: "textarea", full: true },
      { name: "is_active", label: "Aktif", type: "checkbox" },
      sortField,
    ],
  },
  {
    key: "service-contacts",
    label: "Kontak Layanan",
    singular: "Kontak Layanan",
    description: "Unit pelayanan dan kanal kontak yang telah diverifikasi.",
    icon: "building",
    group: "Layanan",
    titleField: "unit_name",
    columns: [
      { key: "unit_name", label: "Unit" },
      { key: "service_id", label: "ID Layanan" },
      { key: "is_active", label: "Aktif" },
    ],
    fields: [
      relationId("service_id", "ID Layanan"),
      { name: "unit_name", label: "Nama unit", required: true },
      { name: "contact_person", label: "Petugas kontak" },
      { name: "phone", label: "Telepon" },
      { name: "whatsapp", label: "WhatsApp" },
      { name: "email", label: "Email", type: "email" },
      { name: "address", label: "Alamat", type: "textarea", full: true },
      { name: "map_url", label: "Tautan peta" },
      { name: "is_active", label: "Aktif", type: "checkbox" },
      sortField,
    ],
  },
  {
    key: "news-articles",
    label: "Artikel",
    singular: "Artikel",
    description: "Berita dan pengumuman desa.",
    icon: "news",
    group: "Berita",
    titleField: "title",
    columns: [
      { key: "title", label: "Judul" },
      { key: "status", label: "Status" },
      { key: "published_at", label: "Terbit" },
    ],
    fields: [
      { name: "title", label: "Judul", required: true },
      { name: "slug", label: "Slug" },
      relationId("news_category_id", "ID Kategori"),
      mediaId("featured_media_id", "Media Sampul"),
      { name: "excerpt", label: "Ringkasan", type: "textarea", full: true },
      { name: "content", label: "Isi", type: "textarea", required: true, full: true },
      { name: "tag_ids", label: "ID Tag (JSON)", type: "json", full: true },
      { name: "is_featured", label: "Berita unggulan", type: "checkbox" },
      { name: "seo_title", label: "Judul SEO" },
      { name: "seo_description", label: "Deskripsi SEO", type: "textarea", full: true },
      ...publicationFields,
    ],
  },
  {
    key: "news-categories",
    label: "Kategori Berita",
    singular: "Kategori",
    description: "Pengelompokan editorial berita.",
    icon: "news",
    group: "Berita",
    titleField: "name",
    columns: [
      { key: "name", label: "Nama" },
      { key: "slug", label: "Slug" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "name", label: "Nama", required: true },
      { name: "slug", label: "Slug" },
      { name: "description", label: "Deskripsi", type: "textarea", full: true },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { label: "Draf", value: "draft" },
          { label: "Aktif", value: "active" },
          { label: "Nonaktif", value: "inactive" },
        ],
      },
    ],
  },
  {
    key: "news-tags",
    label: "Tag Berita",
    singular: "Tag",
    description: "Kata kunci lintas kategori.",
    icon: "news",
    group: "Berita",
    titleField: "name",
    columns: [
      { key: "name", label: "Nama" },
      { key: "slug", label: "Slug" },
    ],
    fields: [
      { name: "name", label: "Nama", required: true },
      { name: "slug", label: "Slug" },
    ],
  },
  {
    key: "fiscal-years",
    label: "Tahun Anggaran",
    singular: "Tahun Anggaran",
    description: "Periode fiskal dan status publikasinya.",
    icon: "calendar",
    group: "Transparansi",
    titleField: "label",
    columns: [
      { key: "year", label: "Tahun" },
      { key: "label", label: "Label" },
      { key: "dataset_type", label: "Jenis Data" },
      { key: "status", label: "Status" },
      { key: "is_default", label: "Utama" },
    ],
    fields: [
      { name: "year", label: "Tahun", type: "number", required: true },
      { name: "label", label: "Label", required: true },
      {
        name: "dataset_type",
        label: "Jenis data",
        type: "select",
        required: true,
        defaultValue: "plan",
        options: [
          { label: "Rencana", value: "plan" },
          { label: "Perubahan", value: "amendment" },
          { label: "Realisasi", value: "realization" },
        ],
      },
      { name: "is_default", label: "Tahun utama", type: "checkbox" },
      ...publicationFields,
    ],
  },
  {
    key: "budget-categories",
    label: "Kategori Anggaran",
    singular: "Kategori Anggaran",
    description: "Struktur pendapatan, belanja, dan pembiayaan.",
    icon: "dashboard",
    group: "Transparansi",
    titleField: "name",
    columns: [
      { key: "code", label: "Kode" },
      { key: "name", label: "Nama" },
      { key: "type", label: "Jenis" },
    ],
    fields: [
      relationId("fiscal_year_id", "ID Tahun Anggaran"),
      relationId("parent_id", "ID Kategori Induk"),
      {
        name: "type",
        label: "Jenis",
        type: "select",
        required: true,
        options: ["revenue", "expenditure", "financing"].map((value) => ({
          label: value,
          value,
        })),
      },
      { name: "code", label: "Kode" },
      { name: "name", label: "Nama", required: true },
      sortField,
    ],
  },
  {
    key: "budget-items",
    label: "Item Anggaran",
    singular: "Item Anggaran",
    description: "Rencana dan realisasi per item anggaran.",
    icon: "dashboard",
    group: "Transparansi",
    titleField: "name",
    columns: [
      { key: "name", label: "Nama" },
      { key: "budget_amount", label: "Rencana" },
      { key: "realized_amount", label: "Realisasi" },
      { key: "status", label: "Status" },
    ],
    fields: [
      relationId("fiscal_year_id", "ID Tahun Anggaran"),
      relationId("budget_category_id", "ID Kategori"),
      { name: "name", label: "Nama", required: true },
      { name: "description", label: "Deskripsi", type: "textarea", full: true },
      { name: "budget_amount", label: "Nilai rencana", type: "number", required: true },
      { name: "realized_amount", label: "Nilai realisasi", type: "number" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["active", "archived"].map((value) => ({
          label: value,
          value,
        })),
      },
      sortField,
    ],
  },
  {
    key: "revenue-sources",
    label: "Sumber Pendapatan",
    singular: "Sumber Pendapatan",
    description: "Sumber pendapatan desa per tahun anggaran.",
    icon: "dashboard",
    group: "Transparansi",
    titleField: "name",
    columns: [
      { key: "name", label: "Sumber" },
      { key: "budget_amount", label: "Rencana" },
      { key: "realized_amount", label: "Realisasi" },
      { key: "status", label: "Status" },
    ],
    fields: [
      relationId("fiscal_year_id", "ID Tahun Anggaran"),
      { name: "name", label: "Nama", required: true },
      { name: "description", label: "Deskripsi", type: "textarea", full: true },
      { name: "budget_amount", label: "Nilai rencana", type: "number", required: true },
      { name: "realized_amount", label: "Nilai realisasi", type: "number" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["active", "archived"].map((value) => ({
          label: value,
          value,
        })),
      },
      sortField,
    ],
  },
  {
    key: "development-projects",
    label: "Proyek Pembangunan",
    singular: "Proyek",
    description: "Rencana, status, dan progres yang telah diverifikasi.",
    icon: "building",
    group: "Transparansi",
    titleField: "title",
    columns: [
      { key: "title", label: "Proyek" },
      { key: "project_status", label: "Status proyek" },
      { key: "progress", label: "Progres" },
      { key: "status", label: "Publikasi" },
    ],
    fields: [
      relationId("fiscal_year_id", "ID Tahun Anggaran"),
      mediaId("featured_media_id", "Media Sampul"),
      { name: "title", label: "Judul", required: true },
      { name: "slug", label: "Slug" },
      { name: "location", label: "Lokasi" },
      { name: "description", label: "Deskripsi", type: "textarea", full: true },
      { name: "budget_amount", label: "Anggaran", type: "number", required: true },
      {
        name: "project_status",
        label: "Status proyek",
        type: "select",
        options: ["planned", "active", "paused", "completed", "cancelled"].map(
          (value) => ({ label: value, value }),
        ),
      },
      { name: "progress", label: "Progres terverifikasi (%)", type: "number" },
      { name: "starts_at", label: "Mulai", type: "date" },
      { name: "ends_at", label: "Selesai", type: "date" },
      { name: "media_ids", label: "ID Media (JSON)", type: "json", full: true },
      { name: "is_featured", label: "Unggulan", type: "checkbox" },
      sortField,
      ...publicationFields,
    ],
  },
  {
    key: "public-documents",
    label: "Dokumen Publik",
    singular: "Dokumen Publik",
    description: "Berkas yang telah ditinjau dan aman dipublikasikan.",
    icon: "download",
    group: "Transparansi",
    titleField: "title",
    columns: [
      { key: "title", label: "Judul" },
      { key: "document_type", label: "Jenis" },
      { key: "document_date", label: "Tanggal" },
      { key: "status", label: "Status" },
    ],
    fields: [
      relationId("fiscal_year_id", "ID Tahun Anggaran"),
      mediaId("media_id", "Dokumen/Media", "any"),
      { name: "title", label: "Judul", required: true },
      { name: "slug", label: "Slug" },
      { name: "document_type", label: "Jenis", required: true },
      { name: "reference_number", label: "Nomor referensi" },
      { name: "description", label: "Deskripsi", type: "textarea", full: true },
      { name: "document_date", label: "Tanggal dokumen", type: "date" },
      sortField,
      ...publicationFields,
    ],
  },
  {
    key: "umkms",
    label: "Profil UMKM",
    singular: "UMKM",
    description: "Profil usaha yang telah menyetujui publikasi.",
    icon: "store",
    group: "UMKM",
    titleField: "name",
    columns: [
      { key: "name", label: "Usaha" },
      { key: "owner_name", label: "Pemilik" },
      { key: "status", label: "Status" },
    ],
    fields: [
      relationId("umkm_category_id", "ID Kategori"),
      mediaId("featured_media_id", "Media Sampul"),
      { name: "name", label: "Nama usaha", required: true },
      { name: "slug", label: "Slug" },
      { name: "owner_name", label: "Nama pemilik" },
      { name: "summary", label: "Ringkasan", type: "textarea", full: true },
      { name: "description", label: "Deskripsi", type: "textarea", full: true },
      { name: "address", label: "Alamat publik", type: "textarea", full: true },
      { name: "phone", label: "Telepon publik" },
      { name: "whatsapp", label: "WhatsApp publik" },
      { name: "instagram_url", label: "Instagram" },
      { name: "marketplace_url", label: "Marketplace" },
      { name: "map_url", label: "Peta" },
      { name: "opening_hours", label: "Jam buka" },
      { name: "products", label: "Produk (JSON)", type: "json", full: true },
      { name: "media_ids", label: "ID Galeri (JSON)", type: "json", full: true },
      { name: "is_featured", label: "Unggulan", type: "checkbox" },
      sortField,
      ...publicationFields,
    ],
  },
  {
    key: "umkm-categories",
    label: "Kategori UMKM",
    singular: "Kategori UMKM",
    description: "Pengelompokan jenis usaha.",
    icon: "store",
    group: "UMKM",
    titleField: "name",
    columns: [
      { key: "name", label: "Nama" },
      { key: "slug", label: "Slug" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "name", label: "Nama", required: true },
      { name: "slug", label: "Slug" },
      { name: "description", label: "Deskripsi", type: "textarea", full: true },
      sortField,
      ...publicationFields,
    ],
  },
  {
    key: "media",
    label: "Media",
    singular: "Media",
    description: "Unggah gambar dan dokumen dengan metadata aksesibel.",
    endpoint: "media",
    icon: "image",
    group: "Sistem",
    titleField: "name",
    columns: [
      { key: "name", label: "Berkas" },
      { key: "mime_type", label: "Tipe" },
      { key: "visibility", label: "Visibilitas" },
      { key: "size", label: "Ukuran" },
    ],
    fields: [
      { name: "file", label: "Berkas", type: "file", required: true, createOnly: true, full: true },
      { name: "alt_text", label: "Teks alternatif", required: true, full: true },
      { name: "caption", label: "Keterangan", type: "textarea", full: true },
      {
        name: "visibility",
        label: "Visibilitas",
        type: "select",
        options: [
          { label: "Privat", value: "private" },
          { label: "Publik", value: "public" },
        ],
        defaultValue: "private",
      },
    ],
    upload: true,
    superAdminTransition: {
      field: "visibility",
      values: ["public"],
    },
  },
  {
    key: "users",
    label: "Pengguna",
    singular: "Pengguna",
    description: "Akun editor dan super administrator.",
    endpoint: "users",
    icon: "users",
    group: "Sistem",
    titleField: "name",
    columns: [
      { key: "name", label: "Nama" },
      { key: "email", label: "Email" },
      { key: "role.label", label: "Peran" },
      { key: "is_active", label: "Aktif" },
    ],
    fields: [
      { name: "name", label: "Nama", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "password", label: "Kata sandi", type: "password", createOnly: true, required: true },
      {
        name: "password_confirmation",
        label: "Konfirmasi kata sandi",
        type: "password",
        createOnly: true,
        required: true,
      },
      relationId("role_id", "ID Peran"),
      { name: "is_active", label: "Akun aktif", type: "checkbox" },
    ],
    superAdminOnly: true,
  },
  {
    key: "contact-messages",
    label: "Pesan Warga",
    singular: "Pesan",
    description: "Tindak lanjut pesan yang dikirim melalui kanal publik.",
    endpoint: "contact-messages",
    icon: "file",
    group: "Sistem",
    titleField: "subject",
    columns: [
      { key: "subject", label: "Subjek" },
      { key: "name", label: "Pengirim" },
      { key: "category", label: "Kategori" },
      { key: "status", label: "Status" },
    ],
    fields: [
      {
        name: "status",
        label: "Status tindak lanjut",
        type: "select",
        options: ["new", "in_progress", "resolved", "archived"].map((value) => ({
          label: value,
          value,
        })),
      },
    ],
  },
  {
    key: "audit-logs",
    label: "Audit Log",
    singular: "Catatan Audit",
    description:
      "Jejak perubahan konten dan akun untuk peninjauan administrator.",
    endpoint: "audit-logs",
    icon: "shield",
    group: "Sistem",
    titleField: "resource_type",
    columns: [
      { key: "actor.name", label: "Pelaku" },
      { key: "action", label: "Aksi" },
      { key: "resource_type", label: "Sumber Daya" },
      { key: "status_from", label: "Status Awal" },
      { key: "status_to", label: "Status Akhir" },
      { key: "changed_fields", label: "Bidang Berubah" },
      { key: "created_at", label: "Waktu" },
    ],
    fields: [],
    readOnly: true,
    superAdminOnly: true,
  },
];

const superAdminTransitions: Record<
  string,
  NonNullable<AdminResource["superAdminTransition"]>
> = {
  "site-settings": { field: "is_public", values: [true] },
  "site-assets": { field: "status", values: ["published"] },
  "profile-sections": { field: "status", values: ["published"] },
  officials: { field: "status", values: ["published"] },
  institutions: { field: "status", values: ["published"] },
  "institution-members": { field: "status", values: ["active"] },
  "institution-programs": { field: "status", values: ["published"] },
  "institution-documents": { field: "status", values: ["published"] },
  services: { field: "status", values: ["published"] },
  "service-steps": { field: "is_active", values: [true] },
  "service-requirements": { field: "is_active", values: [true] },
  "service-documents": { field: "is_active", values: [true] },
  "service-contacts": { field: "is_active", values: [true] },
  "news-articles": { field: "status", values: ["published"] },
  "news-categories": { field: "status", values: ["active"] },
  "fiscal-years": { field: "status", values: ["published"] },
  "budget-items": { field: "status", values: ["active"] },
  "revenue-sources": { field: "status", values: ["active"] },
  "development-projects": { field: "status", values: ["published"] },
  "public-documents": { field: "status", values: ["published"] },
  umkms: { field: "status", values: ["published"] },
  "umkm-categories": { field: "status", values: ["published"] },
  media: { field: "visibility", values: ["public"] },
};

resources.forEach((resource) => {
  resource.superAdminTransition = superAdminTransitions[resource.key];
});

export function adminEndpoint(resource: AdminResource) {
  return resource.endpoint
    ? `/api/admin/${resource.endpoint}`
    : `/api/admin/content/${resource.key}`;
}

export const adminResources = resources;

export const adminResourceMap = new Map(
  adminResources.map((resource) => [resource.key, resource]),
);

export const adminGroups = [
  "Desa",
  "Layanan",
  "Berita",
  "Transparansi",
  "UMKM",
  "Sistem",
] as const;
