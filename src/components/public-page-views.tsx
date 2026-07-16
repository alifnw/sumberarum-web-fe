import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icon";
import { OrganizationChart } from "@/components/organization-chart";
import {
  Breadcrumbs,
  PageHero,
  PublicShell,
} from "@/components/public-shell";
import {
  ApiNotice,
  ApiUnavailableState,
  BudgetDonut,
  DocumentaryPhoto,
  DocumentDownload,
  EmptyState,
  InstitutionCard,
  MarketplaceCard,
  MediaVisual,
  NewsCard,
  Pagination,
  PersonCard,
  ProjectProgress,
  SectionHeading,
  ServiceCard,
  StatCard,
} from "@/components/ui";
import { publicApi } from "@/lib/api";
import {
  apbdesPlan2026,
  bpdMembers as fallbackBpdMembers,
  fallbackOfficials,
  fallbackServices,
  villageProfile,
} from "@/lib/content";
import {
  fallbackOfficialsGroupPhoto,
  fallbackVillagePhoto,
  firstMedia,
  mediaFromSettings,
} from "@/lib/media";
import { formatCurrency, formatDate, initials, safeHref } from "@/lib/utils";
import { ContactForm } from "@/components/contact-form";
import type { Official, ProfileSection } from "@/lib/types";

function flattenOfficials(officials: Official[]): Official[] {
  return officials.flatMap((official) => [
    official,
    ...flattenOfficials(official.children ?? []),
  ]);
}

function profileByKey(sections: ProfileSection[] | null, key: string) {
  return sections?.find((section) => section.key === key);
}

function plainText(html?: string | null) {
  return html
    ? html
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim()
    : "";
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object"
    ? (value as Record<string, unknown>)
    : {};
}

export async function HomeView() {
  const [services, news, umkms, profile, officials, budget, settings] =
    await Promise.all([
    publicApi.services(fallbackServices),
    publicApi.news({ per_page: 3 }),
    publicApi.umkms({ per_page: 3 }),
    publicApi.profile(),
    publicApi.officials(fallbackOfficials),
    publicApi.budgetSummary(),
    publicApi.settings(),
  ]);
  const history = profileByKey(profile.data, "history");
  const geography = profileByKey(profile.data, "geography");
  const historyCopy =
    history?.summary || plainText(history?.content) || villageProfile.history;
  const geographyCopy =
    geography?.summary ||
    plainText(geography?.content) ||
    villageProfile.geography;
  const homeGeographyData = record(geography?.data);
  const homeHamlets = Array.isArray(homeGeographyData.hamlets)
    ? homeGeographyData.hamlets.filter(
        (hamlet): hamlet is Record<string, unknown> =>
          Boolean(hamlet && typeof hamlet === "object"),
      )
    : [];
  const hamletCount = homeHamlets.length || 2;
  const rtCount =
    homeHamlets.reduce(
      (total, hamlet) =>
        total +
        (typeof hamlet.rt_count === "number" ? hamlet.rt_count : 0),
      0,
    ) || 10;
  const elevation =
    typeof homeGeographyData.elevation_m === "number"
      ? `${homeGeographyData.elevation_m.toLocaleString("id-ID")} m`
      : "387,60 m";
  const villageHead = flattenOfficials(officials.data.data).find(
    (official) => official.position === "Kepala Desa",
  );
  const villageMedia =
    firstMedia(
      mediaFromSettings(settings.data, [
        "home.hero",
        "homepage.hero_media",
        "homepage.hero_image_url",
        "profile.village",
        "profile.village_media",
        "profile.village_image_url",
      ]),
      geography?.media,
    ) ?? fallbackVillagePhoto;
  const budgetDatasetType = budget.data?.fiscal_year.dataset_type ?? "plan";
  const budgetIsRealization = budgetDatasetType === "realization";
  const budgetUsesDocumentFallback = !budget.data;
  const expenditureTotal = budget.data?.totals.find(
    (total) => total.type === "expenditure",
  );
  const displayedBudgetAmount = budgetUsesDocumentFallback
    ? apbdesPlan2026.spending
    : budgetIsRealization
      ? expenditureTotal?.realized_amount
      : expenditureTotal?.budget_amount;
  const budgetDatasetLabel = budgetUsesDocumentFallback
    ? "Perubahan APBDes 2026 — Rencana"
    : (budget.data?.fiscal_year.label ??
      `APBDes ${budget.data?.fiscal_year.year ?? 2026} — ${
        budgetIsRealization
          ? "Realisasi"
          : budgetDatasetType === "amendment"
            ? "Perubahan/Rencana"
            : "Rencana"
      }`);

  return (
    <PublicShell>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Portal Resmi Desa</p>
            <h1 className="title-xl">
              Bersama membangun Sumberarum yang mandiri dan berkelanjutan.
            </h1>
            <p className="lead" style={{ maxWidth: 680 }}>
              Akses informasi desa, panduan layanan, transparansi, berita, dan
              potensi masyarakat dalam satu ruang yang mudah dijangkau.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/layanan">
                Jelajahi layanan <Icon name="arrow" size={18} />
              </Link>
              <Link className="button button-secondary" href="/profil">
                Kenali desa
              </Link>
            </div>
            <span className="verification-pill">
              Data penduduk menunggu verifikasi administrator
            </span>
          </div>
          <div className="hero-panel">
            {villageMedia.url ? (
              <MediaVisual
                label="Dokumentasi Desa Sumberarum"
                media={villageMedia}
                priority
              />
            ) : null}
            <div className="hero-panel-content">
              <p className="eyebrow on-dark">Sumberarum, Wates</p>
              <h2 className="title-md on-dark">
                Dua dusun, satu semangat pelayanan.
              </h2>
              <p>
                {villageMedia.url
                  ? "Dokumentasi potensi Desa Sumberarum yang dapat diperbarui melalui media di panel administrasi."
                  : "Media dokumentasi desa sedang dimuat dari layanan konten."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="stats-strip">
            <StatCard label="Dusun" value={String(hamletCount)} />
            <StatCard label="Rukun Tetangga" value={String(rtCount)} />
            <StatCard label="Ketinggian wilayah" value={elevation} />
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell split">
          <div>
            <p className="eyebrow">Pemerintah Desa</p>
            <h2 className="title-lg">Pelayanan dipimpin dengan arah yang jelas.</h2>
            <p className="lead">
              Kepala Desa memimpin penyelenggaraan pemerintahan bersama
              perangkat desa sesuai struktur dan tugasnya. Bagian ini tidak
              memuat kutipan pribadi yang belum pernah diterbitkan.
            </p>
            <Link className="button button-primary" href="/profil/aparatur">
              Lihat struktur organisasi <Icon name="arrow" size={18} />
            </Link>
          </div>
          {villageHead ? (
            <PersonCard person={villageHead} />
          ) : (
            <div className="notice">
              <strong>Profil pimpinan sedang dimuat</strong>
              <p style={{ margin: 0 }}>
                Data aparatur belum tersedia dari API.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="section section-muted">
        <div className="shell">
          <SectionHeading
            action={
              <Link className="button button-secondary" href="/layanan">
                Semua layanan
              </Link>
            }
            description="Pilih jenis layanan untuk melihat informasi yang telah diterbitkan pemerintah desa."
            eyebrow="Layanan Warga"
            title="Mulai dari kebutuhan Anda"
          />
          <ApiNotice visible={services.source === "fallback"} />
          <div className="grid-3">
            {services.data.data.slice(0, 6).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell split">
          <div>
            <p className="eyebrow">Tentang Sumberarum</p>
            <h2 className="title-lg">Tumbuh dari sejarah, bergerak ke depan.</h2>
            <p className="lead">{historyCopy}</p>
            <p className="lead">{geographyCopy}</p>
            <Link className="button button-primary" href="/profil">
              Baca profil desa <Icon name="arrow" size={18} />
            </Link>
          </div>
          <MediaVisual
            label="Dokumentasi wilayah Desa Sumberarum"
            media={villageMedia}
          />
        </div>
      </section>

      <section className="section section-muted">
        <div className="shell">
          <SectionHeading
            description="Akses cepat ke orientasi wilayah dan ringkasan rencana anggaran desa."
            eyebrow="Desa Terbuka"
            title="Kenali wilayah dan perencanaannya"
          />
          <div className="grid-2">
            <Link className="card service-card" href="/peta-desa">
              <div className="icon-box">
                <Icon name="map" />
              </div>
              <h3 className="title-md">Peta dan wilayah desa</h3>
              <p className="card-copy">
                Lihat pembagian dua dusun, jumlah RT/RW, dan batas wilayah dalam
                visual orientasi non-kadastral.
              </p>
              <span className="text-link">
                Buka peta desa <Icon name="arrow" size={18} />
              </span>
            </Link>
            <Link className="card service-card" href="/transparansi">
              <div className="icon-box">
                <Icon name="dashboard" />
              </div>
              <h3 className="title-md">{budgetDatasetLabel}</h3>
              <p className="stat-value" style={{ fontSize: "1.8rem" }}>
                {formatCurrency(displayedBudgetAmount)}
              </p>
              <p className="card-copy">
                {budgetUsesDocumentFallback
                  ? "Nilai rencana belanja ini diturunkan dari dokumen sumber dan masih perlu ditinjau sebelum publikasi produksi."
                  : budgetIsRealization
                    ? "Nilai realisasi belanja hanya berasal dari dataset publik. Nilai yang kosong tetap ditampilkan sebagai belum tersedia."
                    : "Nilai rencana belanja, bukan realisasi. Rincian berasal dari dataset publik."}
              </p>
              <span className="text-link">
                Lihat transparansi <Icon name="arrow" size={18} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-green">
        <div className="shell">
          <SectionHeading
            dark
            description="Publikasi terbaru dari Pemerintah Desa Sumberarum akan tampil di sini setelah melalui proses editorial."
            eyebrow="Kabar Desa"
            title="Berita dan pengumuman"
          />
          {news.data.data.length ? (
            <div className="grid-3">
              {news.data.data.map((article) => (
                <NewsCard article={article} key={article.slug} />
              ))}
            </div>
          ) : news.failure ? (
            <ApiUnavailableState resource="berita desa" />
          ) : (
            <EmptyState
              adminHint="Kelola berita di CMS"
              description="Belum ada artikel berstatus terbit. Konten draf tidak ditampilkan kepada publik."
              icon="news"
              title="Belum ada berita terbaru"
            />
          )}
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading
            action={
              <Link className="button button-secondary" href="/umkm">
                Jelajahi UMKM
              </Link>
            }
            description="Profil usaha hanya ditampilkan setelah informasi pemilik dan izin publikasinya dikonfirmasi."
            eyebrow="Potensi Lokal"
            title="Ruang tumbuh pelaku usaha desa"
          />
          {umkms.data.data.length ? (
            <div className="grid-3">
              {umkms.data.data.map((item) => (
                <MarketplaceCard item={item} key={item.slug} />
              ))}
            </div>
          ) : umkms.failure ? (
            <ApiUnavailableState resource="katalog UMKM" />
          ) : (
            <EmptyState
              adminHint="Kelola profil UMKM di CMS"
              description="Katalog pemilik, kontak, dan produk UMKM belum tersedia dalam sumber yang dapat dipublikasikan."
              icon="store"
              title="Katalog UMKM sedang disiapkan"
            />
          )}
        </div>
      </section>
    </PublicShell>
  );
}

export async function ProfileView() {
  const [profile, settings] = await Promise.all([
    publicApi.profile(),
    publicApi.settings(),
  ]);
  const sections = profile.data;
  const history = profileByKey(sections, "history");
  const geography = profileByKey(sections, "geography");
  const visionMission = profileByKey(sections, "vision_mission");
  const visionData = record(visionMission?.data);
  const geographyData = record(geography?.data);
  const apiMission = Array.isArray(visionData.mission)
    ? visionData.mission.filter(
        (mission): mission is string => typeof mission === "string",
      )
    : [];
  const vision =
    (typeof visionData.vision === "string" && visionData.vision) ||
    plainText(visionMission?.content) ||
    villageProfile.vision;
  const missions = apiMission.length ? apiMission : villageProfile.missions;
  const apiBorders = record(geographyData.borders);
  const borderLabels: Record<string, string> = {
    west: "Barat",
    east: "Timur",
    south: "Selatan",
    north: "Utara",
  };
  const borders = Object.entries(apiBorders)
    .filter((entry): entry is [string, string] => typeof entry[1] === "string")
    .map(([direction, location]) => [
      borderLabels[direction] ?? direction,
      location,
    ]);
  const displayedBorders = borders.length ? borders : villageProfile.borders;
  const villageMedia =
    firstMedia(
      mediaFromSettings(settings.data, [
        "profile.village",
        "profile.village_media",
        "profile.village_image_url",
        "home.hero",
        "homepage.hero_media",
        "homepage.hero_image_url",
      ]),
      geography?.media,
    ) ?? fallbackVillagePhoto;

  return (
    <PublicShell>
      <Breadcrumbs items={[{ label: "Profil Desa" }]} />
      <PageHero
        description="Mengenal perjalanan, arah pembangunan, dan kondisi wilayah Desa Sumberarum berdasarkan dokumen perencanaan desa."
        eyebrow="Profil Desa"
        title="Sumberarum, desa yang tumbuh bersama warganya"
      />
      <section className="section">
        <div className="shell split">
          <article className="prose">
            <ApiNotice visible={profile.source === "fallback"} />
            <p className="eyebrow">Sejarah Singkat</p>
            <h2 style={{ marginTop: 0 }}>Dari Dukuh Pandan Arum</h2>
            {history?.content ? (
              // The Laravel CMS sanitizes rich text before storage; public API
              // HTML is the only content allowed across this trust boundary.
              <div dangerouslySetInnerHTML={{ __html: history.content }} />
            ) : (
              <p>{villageProfile.history}</p>
            )}
            <p>
              Nama dan perjalanan desa menjadi bagian dari identitas yang terus
              dirawat, sembari masyarakat mengembangkan pelayanan, potensi
              lokal, dan pembangunan berkelanjutan.
            </p>
            <h2>Kondisi wilayah</h2>
            {geography?.content ? (
              <div dangerouslySetInnerHTML={{ __html: geography.content }} />
            ) : (
              <p>{villageProfile.geography}</p>
            )}
            <div className="grid-2">
              {displayedBorders.map(([direction, location]) => (
                <div className="card card-body" key={direction}>
                  <p className="person-position">Batas {direction}</p>
                  <p className="person-name">{location}</p>
                </div>
              ))}
            </div>
          </article>
          <aside>
            <MediaVisual
              label="Dokumentasi Desa Sumberarum"
              media={villageMedia}
            />
            <div className="notice" style={{ marginTop: "1rem" }}>
              <strong>Data kependudukan</strong>
              <p style={{ margin: 0 }}>
                Angka jumlah penduduk belum ditampilkan karena sumber dokumen
                memuat total yang berbeda dan masih menunggu verifikasi
                administrator desa.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-muted">
        <div className="shell">
          <SectionHeading eyebrow="Arah Desa" title="Visi dan misi" />
          <div className="split">
            <div className="info-panel">
              <p className="eyebrow on-dark">Visi</p>
              <h2 className="title-md on-dark">{vision}</h2>
            </div>
            <ol className="check-list">
              {missions.map((mission, index) => (
                <li key={mission}>
                  <span className="step-number" style={{ width: 38, height: 38 }}>
                    {index + 1}
                  </span>
                  <span>{mission}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Pemerintahan Desa</p>
              <h2 className="title-lg">Kenali aparatur desa</h2>
            </div>
            <Link className="button button-primary" href="/profil/aparatur">
              Lihat struktur <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

export async function OfficialsView() {
  const [officials, bpd, settings] = await Promise.all([
    publicApi.officials(fallbackOfficials),
    publicApi.institution("bpd"),
    publicApi.settings(),
  ]);
  const flattenedOfficials = flattenOfficials(officials.data.data);
  const publishedBpdMembers =
    bpd.data?.members
      ?.filter((member) => member.name && member.position)
      .map((member) => ({
        name: member.name,
        position: member.position,
      })) ?? [];
  const bpdMemberNames = publishedBpdMembers.length
    ? publishedBpdMembers
    : fallbackBpdMembers;
  const bpdTerm = bpd.data?.members?.find((member) => member.term)?.term ?? undefined;
  const groupMedia =
    firstMedia(
      mediaFromSettings(settings.data, [
        "officials.group_photo",
        "officials.group_media",
        "officials.group_photo_url",
      ]),
    ) ?? fallbackOfficialsGroupPhoto;
  return (
    <PublicShell>
      <Breadcrumbs
        items={[
          { href: "/profil", label: "Profil Desa" },
          { label: "Aparatur Desa" },
        ]}
      />
      <PageHero
        description="Struktur eksekutif Pemerintah Desa dan BPD ditampilkan sesuai fungsi kelembagaannya agar hubungan kerja mudah dipahami."
        eyebrow="Pemerintahan"
        title="Struktur perangkat Desa Sumberarum"
      />
      <section className="section-tight">
        <div className="shell">
          <SectionHeading
            description="Foto bersama ini merupakan dokumentasi resmi yang dapat diganti melalui Media dan Aset Utama Situs di panel administrasi."
            eyebrow="Dokumentasi Aparatur"
            title="Perangkat Desa Sumberarum"
          />
          <DocumentaryPhoto
            fallbackLabel="Foto bersama perangkat Desa Sumberarum"
            media={groupMedia}
            priority
          />
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <ApiNotice visible={officials.source === "fallback"} />
          <OrganizationChart
            bpdMembers={bpdMemberNames}
            bpdTerm={bpdTerm}
            officials={officials.data.data}
          />
        </div>
      </section>
      <section className="section section-muted">
        <div className="shell">
          <SectionHeading
            description="Setiap potret dan data jabatan dikelola pada record aparatur masing-masing. Foto yang belum diterbitkan tetap menggunakan inisial."
            eyebrow="Daftar Aparatur"
            title="Pelaksana pemerintahan desa"
          />
          <div className="grid-3">
            {flattenedOfficials.map((official) => (
              <PersonCard key={`${official.position}-${official.name}`} person={official} />
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

export async function ServicesView({ search }: { search?: string }) {
  const services = await publicApi.services(
    search ? [] : fallbackServices,
    search ? { search } : undefined,
  );
  return (
    <PublicShell>
      <Breadcrumbs items={[{ label: "Layanan" }]} />
      <PageHero
        description="Temukan panduan layanan desa. Persyaratan, biaya, dan durasi hanya ditampilkan setelah diverifikasi petugas."
        eyebrow="Pelayanan Publik"
        title="Layanan yang lebih mudah dipahami"
      />
      <section className="section">
        <div className="shell">
          <form action="/layanan" className="filter-bar">
            <label className="form-field" style={{ flex: 1 }}>
              <span className="field-help">Cari layanan</span>
              <input
                className="search-field"
                defaultValue={search}
                name="search"
                placeholder="Contoh: surat keterangan"
                type="search"
              />
            </label>
            <button className="button button-primary" type="submit">
              <Icon name="search" size={18} /> Cari
            </button>
          </form>
          <ApiNotice
            visible={
              services.source === "fallback" && services.data.data.length > 0
            }
          />
          {services.data.data.length ? (
            <div className="grid-3">
              {services.data.data.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          ) : services.failure ? (
            <ApiUnavailableState resource="daftar layanan" />
          ) : (
            <EmptyState
              description="Tidak ada layanan terbit yang sesuai dengan pencarian."
              icon="search"
              title="Layanan tidak ditemukan"
            />
          )}
        </div>
      </section>
      <section className="section section-green">
        <div className="shell split">
          <div>
            <p className="eyebrow on-dark">Catatan Penting</p>
            <h2 className="title-lg on-dark">
              Verifikasi formulir sebelum digunakan.
            </h2>
          </div>
          <p className="lead on-dark">
            Template administrasi tersedia sebagai dokumen kosong untuk
            diunduh. Jangan mengirim NIK, KK, atau berkas kependudukan melalui
            website. Konfirmasikan versi formulir kepada petugas desa atau
            instansi penerbit.
          </p>
        </div>
      </section>
    </PublicShell>
  );
}

export async function ServiceDetailView({ slug }: { slug: string }) {
  const fallback = fallbackServices.find((service) => service.slug === slug);
  const result = await publicApi.service(slug, fallback);
  const service = result.data;

  if (result.failure === "not_found") notFound();

  if (!service) {
    return (
      <PublicShell>
        <Breadcrumbs
          items={[
            { href: "/layanan", label: "Layanan" },
            { label: "Tidak tersedia" },
          ]}
        />
        <section className="section">
          <div className="shell">
            <ApiUnavailableState resource="detail layanan" />
          </div>
        </section>
      </PublicShell>
    );
  }

  return (
    <PublicShell>
      <Breadcrumbs
        items={[
          { href: "/layanan", label: "Layanan" },
          { label: service.name },
        ]}
      />
      <PageHero
        description={
          service.summary ||
          "Rincian layanan sedang disiapkan dan diverifikasi oleh petugas."
        }
        eyebrow="Detail Layanan"
        title={service.name}
      />
      <section className="section">
        <div className="shell split">
          <div>
            <ApiNotice visible={result.source === "fallback"}>
              Rincian persyaratan, biaya, durasi, dan formulir untuk layanan ini
              belum diverifikasi. Hubungi kantor desa sebelum mengurus dokumen.
            </ApiNotice>
            <article className="prose">
              <h2 style={{ marginTop: 0 }}>Tentang layanan</h2>
              {service.description ? (
                <div dangerouslySetInnerHTML={{ __html: service.description }} />
              ) : (
                <p>
                  Penjelasan rinci belum diterbitkan. Halaman ini disediakan
                  sebagai kerangka informasi layanan dan akan diperbarui
                  setelah petugas melakukan verifikasi.
                </p>
              )}
            </article>
            <h2 className="title-md" style={{ margin: "2.5rem 0 1rem" }}>
              Persyaratan
            </h2>
            {service.requirements?.length ? (
              <ul className="check-list">
                {service.requirements.map((requirement) => (
                  <li key={requirement.id ?? requirement.title}>
                    <Icon name="check" />
                    <span>
                      <strong>{requirement.title}</strong>
                      {requirement.description ? (
                        <small style={{ display: "block" }}>
                          {requirement.description}
                        </small>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                description="Daftar dokumen tidak ditampilkan sampai petugas memastikan persyaratan yang berlaku."
                icon="file"
                title="Persyaratan sedang diverifikasi"
              />
            )}

            <h2 className="title-md" style={{ margin: "2.5rem 0 1rem" }}>
              Alur layanan
            </h2>
            {service.steps?.length ? (
              <div className="steps">
                {service.steps.map((step, index) => (
                  <article className="step" key={step.id ?? step.title}>
                    <span className="step-number">{index + 1}</span>
                    <div>
                      <h3 className="card-title">{step.title}</h3>
                      <p className="card-copy">{step.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="notice">
                <strong>Alur belum diterbitkan</strong>
                <p style={{ margin: 0 }}>
                  Prosedur layanan perlu dikonfirmasi langsung kepada petugas
                  desa.
                </p>
              </div>
            )}
          </div>
          <aside className="info-panel">
            <p className="eyebrow on-dark">Ringkasan</p>
            <h2>Informasi layanan</h2>
            <ul className="info-list">
              <li>
                <Icon name="calendar" />
                <span>
                  <strong>Durasi</strong>
                  <br />
                  {service.duration || "Menunggu verifikasi"}
                </span>
              </li>
              <li>
                <Icon name="file" />
                <span>
                  <strong>Biaya</strong>
                  <br />
                  {service.cost_label || "Menunggu verifikasi"}
                </span>
              </li>
              <li>
                <Icon name="building" />
                <span>
                  <strong>Jam layanan</strong>
                  <br />
                  {service.office_hours || "Konfirmasi kepada kantor desa"}
                </span>
              </li>
            </ul>
            <Link className="button button-light" href="/pengaduan" style={{ marginTop: "1.5rem" }}>
              Hubungi kantor desa
            </Link>
          </aside>
        </div>
      </section>
      {service.documents?.length ? (
        <section className="section section-muted">
          <div className="shell">
            <SectionHeading eyebrow="Unduhan" title="Dokumen layanan" />
            {service.documents.map((document) => (
              <DocumentDownload
                document={{
                  title: document.title,
                  description: document.description,
                  media: document.media,
                  document_type: "Formulir layanan",
                }}
                key={document.id ?? document.title}
              />
            ))}
          </div>
        </section>
      ) : null}
    </PublicShell>
  );
}

export async function InstitutionsView() {
  const institutions = await publicApi.institutions();
  return (
    <PublicShell>
      <Breadcrumbs items={[{ label: "Kelembagaan" }]} />
      <PageHero
        description="Ruang informasi lembaga kemasyarakatan dan badan desa yang telah memiliki data serta masa kepengurusan terverifikasi."
        eyebrow="Kelembagaan Desa"
        title="Kolaborasi untuk masyarakat"
      />
      <section className="section">
        <div className="shell">
          {institutions.data.data.length ? (
            <div className="grid-3">
              {institutions.data.data.map((institution) => (
                <InstitutionCard
                  institution={institution}
                  key={institution.slug}
                />
              ))}
            </div>
          ) : institutions.failure ? (
            <ApiUnavailableState resource="data kelembagaan" />
          ) : (
            <EmptyState
              adminHint="Kelola kelembagaan di CMS"
              description="Struktur PKK masih memiliki perbedaan antar sumber, sedangkan masa kepengurusan LPMD dan Karang Taruna yang tersedia telah berakhir. Data tidak akan dipublikasikan sebelum diperbarui."
              icon="building"
              title="Data kelembagaan sedang diverifikasi"
            />
          )}
        </div>
      </section>
    </PublicShell>
  );
}

export async function InstitutionDetailView({ slug }: { slug: string }) {
  const result = await publicApi.institution(slug);
  const institution = result.data;

  if (result.failure === "not_found") notFound();

  if (!institution) {
    return (
      <PublicShell>
        <Breadcrumbs
          items={[
            { href: "/kelembagaan", label: "Kelembagaan" },
            { label: "Tidak tersedia" },
          ]}
        />
        <section className="section">
          <div className="shell">
            <ApiUnavailableState resource="detail kelembagaan" />
          </div>
        </section>
      </PublicShell>
    );
  }

  return (
    <PublicShell>
      <Breadcrumbs
        items={[
          { href: "/kelembagaan", label: "Kelembagaan" },
          { label: institution.name },
        ]}
      />
      <PageHero
        description={
          institution.summary || "Informasi lembaga sedang dilengkapi."
        }
        eyebrow={institution.acronym || "Kelembagaan Desa"}
        title={institution.name}
      />
      <section className="section">
        <div className="shell split">
          <article className="prose">
            <h2 style={{ marginTop: 0 }}>Tentang lembaga</h2>
            {institution.description ? (
              <div
                dangerouslySetInnerHTML={{ __html: institution.description }}
              />
            ) : (
              <p>Deskripsi lembaga belum diterbitkan.</p>
            )}
            {institution.vision ? (
              <>
                <h2>Visi</h2>
                <div dangerouslySetInnerHTML={{ __html: institution.vision }} />
              </>
            ) : null}
            {institution.mission?.length ? (
              <>
                <h2>Misi</h2>
                <ol>
                  {institution.mission.map((mission) => (
                    <li key={mission}>{mission}</li>
                  ))}
                </ol>
              </>
            ) : null}
          </article>
          <MediaVisual
            blue
            media={institution.media}
            label="Identitas lembaga belum tersedia"
          />
        </div>
      </section>
      <section className="section section-muted">
        <div className="shell">
          <SectionHeading eyebrow="Pengurus" title="Struktur lembaga" />
          {institution.members?.length ? (
            <div className="grid-3">
              {institution.members.map((member) => (
                <article className="card person-card" key={member.id ?? member.name}>
                  <div className="person-avatar">
                    {member.media?.url ? (
                      <Image
                        alt={
                          member.media.alt_text ||
                          `Potret ${member.name}, ${member.position}`
                        }
                        className="image-cover"
                        fill
                        sizes="78px"
                        src={member.media.url}
                      />
                    ) : (
                      <span
                        aria-label={`Potret ${member.name} belum tersedia`}
                        role="img"
                      >
                        {initials(member.name)}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="person-position">{member.position}</p>
                    <h3 className="person-name">{member.name}</h3>
                    {member.division ? (
                      <p className="card-copy">{member.division}</p>
                    ) : null}
                    {member.term ? (
                      <p className="field-help">Masa bakti: {member.term}</p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              description="Daftar pengurus belum diterbitkan atau masa kepengurusannya sedang diverifikasi."
              icon="users"
              title="Susunan pengurus belum tersedia"
            />
          )}
        </div>
      </section>
    </PublicShell>
  );
}

export async function NewsView({
  page = 1,
  search,
}: {
  page?: number;
  search?: string;
}) {
  const news = await publicApi.news({ page, search, per_page: 9 });
  return (
    <PublicShell>
      <Breadcrumbs items={[{ label: "Berita" }]} />
      <PageHero
        description="Berita, pengumuman, dan agenda yang telah melewati proses editorial Pemerintah Desa Sumberarum."
        eyebrow="Kabar Desa"
        title="Informasi terbaru untuk warga"
      />
      <section className="section">
        <div className="shell">
          <form action="/berita" className="filter-bar">
            <input
              aria-label="Cari berita"
              className="search-field"
              defaultValue={search}
              name="search"
              placeholder="Cari berita…"
              type="search"
            />
            <button className="button button-primary" type="submit">
              <Icon name="search" size={18} /> Cari
            </button>
          </form>
          {news.data.data.length ? (
            <>
              <div className="grid-3">
                {news.data.data.map((article) => (
                  <NewsCard article={article} key={article.slug} />
                ))}
              </div>
              <Pagination
                basePath="/berita"
                current={news.data.meta?.current_page}
                last={news.data.meta?.last_page}
                query={{ search }}
              />
            </>
          ) : news.failure ? (
            <ApiUnavailableState resource="daftar berita" />
          ) : (
            <EmptyState
              adminHint="Kelola berita di CMS"
              description={
                search
                  ? "Tidak ada artikel terbit yang cocok dengan pencarian."
                  : "Belum ada berita berstatus terbit. Konten draf tetap tersimpan di CMS."
              }
              icon="news"
              title={search ? "Berita tidak ditemukan" : "Belum ada berita"}
            />
          )}
        </div>
      </section>
    </PublicShell>
  );
}

export async function ArticleView({ slug }: { slug: string }) {
  const result = await publicApi.article(slug);
  const article = result.data;

  if (result.failure === "not_found") notFound();

  if (!article) {
    return (
      <PublicShell>
        <Breadcrumbs
          items={[
            { href: "/berita", label: "Berita" },
            { label: "Tidak tersedia" },
          ]}
        />
        <section className="section">
          <div className="shell">
            <ApiUnavailableState resource="detail berita" />
          </div>
        </section>
      </PublicShell>
    );
  }

  return (
    <PublicShell>
      <Breadcrumbs
        items={[
          { href: "/berita", label: "Berita" },
          { label: article.title },
        ]}
      />
      <article>
        <header className="page-hero">
          <div className="shell" style={{ maxWidth: 920 }}>
            <div className="meta-row">
              <span className="category-pill">
                {article.category?.name ?? "Berita desa"}
              </span>
              <time dateTime={article.published_at ?? undefined}>
                {formatDate(article.published_at)}
              </time>
              {article.author?.name ? (
                <span>Oleh {article.author.name}</span>
              ) : null}
            </div>
            <h1 className="title-lg">{article.title}</h1>
            {article.excerpt ? <p className="lead">{article.excerpt}</p> : null}
          </div>
        </header>
        <div className="shell section-tight" style={{ maxWidth: 920 }}>
          <MediaVisual
            media={article.featured_media}
            label="Sampul berita belum tersedia"
            priority
          />
          <div
            className="prose"
            dangerouslySetInnerHTML={{
              __html:
                article.content ||
                "<p>Isi artikel belum tersedia. Silakan kembali ke daftar berita.</p>",
            }}
            style={{ marginTop: "2rem" }}
          />
          {article.tags?.length ? (
            <div className="button-row">
              {article.tags.map((tag) => (
                <span className="category-pill" key={tag.slug ?? tag.name}>
                  #{tag.name}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </article>
    </PublicShell>
  );
}

export async function UmkmView({
  page = 1,
  search,
}: {
  page?: number;
  search?: string;
}) {
  const umkms = await publicApi.umkms({ page, search, per_page: 9 });
  return (
    <PublicShell>
      <Breadcrumbs items={[{ label: "UMKM" }]} />
      <PageHero
        description="Etalase pelaku usaha dan produk lokal yang telah memberikan informasi serta persetujuan publikasi."
        eyebrow="Potensi Desa"
        title="Temukan karya warga Sumberarum"
      />
      <section className="section">
        <div className="shell">
          <form action="/umkm" className="filter-bar">
            <input
              aria-label="Cari usaha atau produk"
              className="search-field"
              defaultValue={search}
              name="search"
              placeholder="Cari usaha atau produk…"
              type="search"
            />
            <button className="button button-primary" type="submit">
              <Icon name="search" size={18} /> Cari
            </button>
          </form>
          {umkms.data.data.length ? (
            <>
              <div className="grid-3">
                {umkms.data.data.map((item) => (
                  <MarketplaceCard item={item} key={item.slug} />
                ))}
              </div>
              <Pagination
                basePath="/umkm"
                current={umkms.data.meta?.current_page}
                last={umkms.data.meta?.last_page}
                query={{ search }}
              />
            </>
          ) : umkms.failure ? (
            <ApiUnavailableState resource="katalog UMKM" />
          ) : (
            <EmptyState
              adminHint="Kelola profil UMKM di CMS"
              description="Belum ada katalog usaha yang dapat dipublikasikan. Informasi pemilik, kontak, dan produk tidak akan dibuat dari asumsi."
              icon="store"
              title="Katalog UMKM sedang disiapkan"
            />
          )}
        </div>
      </section>
    </PublicShell>
  );
}

export async function UmkmDetailView({ slug }: { slug: string }) {
  const result = await publicApi.umkm(slug);
  const item = result.data;

  if (result.failure === "not_found") notFound();

  if (!item) {
    return (
      <PublicShell>
        <Breadcrumbs
          items={[
            { href: "/umkm", label: "UMKM" },
            { label: "Tidak tersedia" },
          ]}
        />
        <section className="section">
          <div className="shell">
            <ApiUnavailableState resource="detail UMKM" />
          </div>
        </section>
      </PublicShell>
    );
  }

  const instagram = safeHref(item.instagram_url);
  const marketplace = safeHref(item.marketplace_url);
  const map = safeHref(item.map_url);

  return (
    <PublicShell>
      <Breadcrumbs
        items={[
          { href: "/umkm", label: "UMKM" },
          { label: item.name },
        ]}
      />
      <PageHero
        description={item.summary || "Profil usaha lokal Desa Sumberarum."}
        eyebrow={item.category?.name || "Potensi Desa"}
        title={item.name}
      />
      <section className="section">
        <div className="shell split">
          <div>
            <MediaVisual
              media={item.featured_media}
              label="Foto usaha belum diterbitkan"
            />
            <article className="prose">
              <h2>Tentang usaha</h2>
              {item.description ? (
                <div dangerouslySetInnerHTML={{ __html: item.description }} />
              ) : (
                <p>Deskripsi usaha belum dilengkapi.</p>
              )}
              {item.products?.length ? (
                <>
                  <h2>Produk</h2>
                  <ul>
                    {item.products.map((product) => (
                      <li key={product}>{product}</li>
                    ))}
                  </ul>
                </>
              ) : null}
            </article>
          </div>
          <aside className="info-panel">
            <h2>Informasi usaha</h2>
            <ul className="info-list">
              {item.address ? (
                <li>
                  <Icon name="map" /> <span>{item.address}</span>
                </li>
              ) : null}
              {item.opening_hours ? (
                <li>
                  <Icon name="calendar" /> <span>{item.opening_hours}</span>
                </li>
              ) : null}
            </ul>
            <div className="button-row">
              {marketplace ? (
                <a
                  className="button button-light"
                  href={marketplace}
                  rel="noreferrer"
                  target="_blank"
                >
                  Marketplace <Icon name="external" size={18} />
                </a>
              ) : null}
              {instagram ? (
                <a
                  className="button button-secondary"
                  href={instagram}
                  rel="noreferrer"
                  target="_blank"
                >
                  Instagram
                </a>
              ) : null}
              {map ? (
                <a
                  className="button button-secondary"
                  href={map}
                  rel="noreferrer"
                  target="_blank"
                >
                  Peta
                </a>
              ) : null}
            </div>
            {!marketplace && !instagram && !map ? (
              <p className="lead on-dark">
                Kanal publik usaha belum diterbitkan.
              </p>
            ) : null}
          </aside>
        </div>
      </section>
    </PublicShell>
  );
}

export async function TransparencyView() {
  const [summary, projects, documents] = await Promise.all([
    publicApi.budgetSummary(),
    publicApi.projects(),
    publicApi.documents(),
  ]);
  const usesDocumentFallback = !summary.data;
  const datasetType = summary.data?.fiscal_year.dataset_type ?? "amendment";
  const isRealization = datasetType === "realization";
  const totalFor = (type: "revenue" | "expenditure" | "financing") => {
    const total = summary.data?.totals.find((item) => item.type === type);
    return isRealization ? total?.realized_amount : total?.budget_amount;
  };
  const revenue = usesDocumentFallback
    ? apbdesPlan2026.revenue
    : (totalFor("revenue") ?? null);
  const spending = usesDocumentFallback
    ? apbdesPlan2026.spending
    : (totalFor("expenditure") ?? null);
  const financing = usesDocumentFallback
    ? apbdesPlan2026.financing
    : (totalFor("financing") ?? null);
  const colors = ["#006038", "#1f7a4d", "#435f89", "#83c46f", "#c8d6cc"];
  const expenditureCategories =
    summary.data?.categories.filter(
      (category) => category.type === "expenditure",
    ) ?? [];
  const hasCompleteRealizationCategories =
    !isRealization ||
    (expenditureCategories.length > 0 &&
      expenditureCategories.every(
        (category) =>
          category.realized_amount !== null &&
          category.realized_amount !== undefined &&
          category.realized_amount.trim() !== "" &&
          Number.isFinite(Number(category.realized_amount)),
      ));
  const apiCategories = hasCompleteRealizationCategories
    ? expenditureCategories
      .map((category, index) => {
        const raw = isRealization
          ? category.realized_amount
          : category.budget_amount;
        return raw === null || raw === undefined || raw.trim() === ""
          ? null
          : ([
              category.name,
              Number(raw),
              colors[index % colors.length],
            ] as [string, number, string]);
      })
      .filter((category): category is [string, number, string] => category !== null)
      .filter((category) => Number.isFinite(category[1]))
    : [];
  const budgetCategories = usesDocumentFallback
    ? apbdesPlan2026.categories
    : apiCategories;
  const datasetLabel = isRealization
    ? "Realisasi"
    : datasetType === "amendment"
      ? "Perubahan/Rencana"
      : "Rencana";
  const fiscalLabel = usesDocumentFallback
    ? "Perubahan APBDes 2026 — Rencana"
    : (summary.data?.fiscal_year.label ??
      `APBDes ${summary.data?.fiscal_year.year ?? 2026} — ${datasetLabel}`);
  const amountPrefix = isRealization ? "Realisasi" : "Rencana";
  const fiscalYear = summary.data?.fiscal_year.year ?? 2026;
  const chartAriaLabel = usesDocumentFallback
    ? "Komposisi rencana belanja Perubahan APBDes 2026 dari dokumen sumber. Rincian tersedia pada daftar di sebelahnya dan masih perlu ditinjau."
    : isRealization
      ? `Komposisi realisasi belanja APBDes ${fiscalYear}. Nilai yang tidak diterbitkan ditandai belum tersedia pada daftar di sebelahnya.`
      : `Komposisi rencana belanja APBDes ${fiscalYear}. Rincian tersedia pada daftar di sebelahnya.`;
  return (
    <PublicShell>
      <Breadcrumbs items={[{ label: "Transparansi" }]} />
      <PageHero
        description="Ringkasan anggaran, proyek, dan dokumen publik. Jenis dataset selalu ditandai agar rencana tidak tertukar dengan realisasi."
        eyebrow="Transparansi Desa"
        title="Anggaran terbuka, informasi lebih jelas"
      />
      <section className="section">
        <div className="shell">
          <SectionHeading
            description={
              isRealization
                ? "Nilai realisasi hanya ditampilkan dari dataset resmi. Angka yang belum diterbitkan tetap ditandai “Belum tersedia”."
                : "Nilai berikut merupakan rencana anggaran. Pecahan rupiah dipertahankan sesuai sumber dan memerlukan kebijakan rekonsiliasi sebelum impor produksi."
            }
            eyebrow={fiscalLabel}
            title="Ikhtisar anggaran"
          />
          <ApiNotice visible={usesDocumentFallback}>
            Ringkasan API belum tersedia. Nilai rencana di bawah diturunkan dari
            dokumen Perubahan APBDes 2026, bukan realisasi, dan masih perlu
            ditinjau sebelum publikasi produksi.
          </ApiNotice>
          <div className="stats-strip" style={{ marginBottom: "2rem" }}>
            <StatCard
              label={`${amountPrefix} pendapatan`}
              value={formatCurrency(revenue)}
            />
            <StatCard
              label={`${amountPrefix} belanja`}
              value={formatCurrency(spending)}
            />
            <StatCard
              label={`${amountPrefix} pembiayaan / SILPA`}
              value={formatCurrency(financing)}
            />
          </div>
          <BudgetDonut
            ariaLabel={chartAriaLabel}
            categories={budgetCategories}
            centerLabel={`${amountPrefix} ${fiscalYear}`}
            emptyLabel={`Rincian ${amountPrefix.toLocaleLowerCase("id-ID")} belanja`}
          />
          <div className="notice" style={{ marginTop: "2rem" }}>
            {isRealization && !usesDocumentFallback ? (
              <>
                <strong>Ini adalah dataset realisasi yang diterbitkan.</strong>
                <p style={{ margin: 0 }}>
                  Nilai realisasi yang kosong tetap “Belum tersedia” dan tidak
                  pernah diganti dengan nilai rencana atau hasil perhitungan
                  website.
                </p>
              </>
            ) : (
              <>
                <strong>Ini adalah rencana anggaran, bukan realisasi.</strong>
                <p style={{ margin: 0 }}>
                  Website tidak menghitung atau mengarang persentase penyerapan.
                  Realisasi hanya akan tampil setelah data resmi diterbitkan.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="shell">
          <SectionHeading
            description="Kemajuan hanya ditampilkan bila status dan persentasenya tersedia dari sumber resmi."
            eyebrow="Pembangunan"
            title="Proyek desa"
          />
          {projects.data.data.length ? (
            projects.data.data.map((project) => (
              <ProjectProgress key={project.slug} project={project} />
            ))
          ) : projects.failure ? (
            <ApiUnavailableState resource="data proyek pembangunan" />
          ) : (
            <EmptyState
              adminHint="Kelola proyek di CMS"
              description="Matriks perencanaan yang tersedia tidak membuktikan suatu proyek telah didanai atau berjalan, sehingga tidak digunakan sebagai progres publik."
              icon="building"
              title="Progres proyek belum diterbitkan"
            />
          )}
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading
            description="Setiap berkas perlu disanitasi, diberi versi, dan diperiksa sebelum tersedia untuk publik."
            eyebrow="Dokumen Publik"
            title="Unduhan resmi"
          />
          {documents.data.data.length ? (
            documents.data.data.map((document) => (
              <DocumentDownload document={document} key={document.id ?? document.title} />
            ))
          ) : documents.failure ? (
            <ApiUnavailableState resource="dokumen publik" />
          ) : (
            <EmptyState
              adminHint="Kelola dokumen di CMS"
              description="Belum ada berkas yang lolos pemeriksaan publikasi. Dokumen sumber internal tidak disalin ke website."
              icon="download"
              title="Dokumen publik sedang disiapkan"
            />
          )}
        </div>
      </section>
    </PublicShell>
  );
}

export async function VillageMapView() {
  const profile = await publicApi.profile();
  const geography = profileByKey(profile.data, "geography");
  const data = record(geography?.data);
  const rawHamlets = Array.isArray(data.hamlets) ? data.hamlets : [];
  const hamlets = rawHamlets
    .filter(
      (hamlet): hamlet is Record<string, unknown> =>
        Boolean(hamlet && typeof hamlet === "object"),
    )
    .map((hamlet) => ({
      name:
        typeof hamlet.name === "string" ? hamlet.name : "Nama belum tersedia",
      rw: typeof hamlet.rw === "string" ? hamlet.rw : "—",
      rt:
        typeof hamlet.rt_count === "number"
          ? hamlet.rt_count
          : "belum tersedia",
    }));
  const displayedHamlets = hamlets.length
    ? hamlets
    : [
        { name: "Sumberarum", rw: "01", rt: 6 },
        { name: "Bulurejo", rw: "02", rt: 4 },
      ];
  const apiBorders = record(data.borders);
  const borderLabels: Record<string, string> = {
    west: "Barat",
    east: "Timur",
    south: "Selatan",
    north: "Utara",
  };
  const borders = Object.entries(apiBorders)
    .filter((entry): entry is [string, string] => typeof entry[1] === "string")
    .map(([direction, location]) => [
      borderLabels[direction] ?? direction,
      location,
    ]);
  const displayedBorders = borders.length ? borders : villageProfile.borders;

  return (
    <PublicShell>
      <Breadcrumbs items={[{ label: "Peta Desa" }]} />
      <PageHero
        description="Gambaran orientasi wilayah Desa Sumberarum. Peta ilustratif ini bukan peta kadastral atau penentu batas hukum."
        eyebrow="Wilayah Desa"
        title="Dua dusun di kawasan Wates"
      />
      <section className="section">
        <div className="shell">
          <div className="map-shell" aria-label="Ilustrasi pembagian dua dusun" role="img">
            <div className="map-label one">
              <p className="person-position">
                RW {displayedHamlets[0].rw} · {displayedHamlets[0].rt} RT
              </p>
              <h2 className="card-title">
                Dusun {displayedHamlets[0].name}
              </h2>
            </div>
            <div className="map-label two">
              <p className="person-position">
                RW {displayedHamlets[1]?.rw ?? "—"} ·{" "}
                {displayedHamlets[1]?.rt ?? "belum tersedia"} RT
              </p>
              <h2 className="card-title">
                Dusun {displayedHamlets[1]?.name ?? "kedua"}
              </h2>
            </div>
          </div>
          <ApiNotice visible={profile.source === "fallback"} />
          <div className="notice" style={{ marginTop: "1.5rem" }}>
            <strong>Peta ilustratif</strong>
            <p style={{ margin: 0 }}>
              Visual ini tidak menggunakan dokumen peta internal, data warga,
              atau titik GPS rumah. Koordinat perkiraan pusat desa dan batas
              administrasi perlu diverifikasi sebelum integrasi peta produksi.
            </p>
          </div>
          <div className="grid-2" style={{ marginTop: "1.5rem" }}>
            {displayedBorders.map(([direction, location]) => (
              <div className="card card-body" key={direction}>
                <p className="person-position">Sebelah {direction}</p>
                <p className="person-name">{location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

export function ContactView() {
  return (
    <PublicShell>
      <Breadcrumbs items={[{ label: "Hubungi Desa" }]} />
      <PageHero
        description="Sampaikan permintaan informasi umum atau saran tanpa membagikan data pribadi sensitif."
        eyebrow="Kontak dan Aspirasi"
        title="Kami siap mendengar"
      />
      <section className="section">
        <div className="shell complaint-layout">
          <ContactForm />
          <aside className="info-panel">
            <p className="eyebrow on-dark">Kontak Resmi</p>
            <h2 className="title-md on-dark">Kantor Desa Sumberarum</h2>
            <ul className="info-list" style={{ marginTop: "1.5rem" }}>
              <li>
                <Icon name="map" />
                <span>
                  Jl. Merdeka No. 150, Desa Sumberarum, Kecamatan Wates,
                  Kabupaten Blitar
                </span>
              </li>
              <li>
                <Icon name="file" />
                <a href="mailto:sumberarumpemdes@gmail.com">
                  sumberarumpemdes@gmail.com
                </a>
              </li>
              <li>
                <Icon name="external" />
                <a
                  href="https://www.instagram.com/pemdes.sumberarum_official"
                  rel="noreferrer"
                  target="_blank"
                >
                  @pemdes.sumberarum_official
                </a>
              </li>
            </ul>
            <p className="lead on-dark" style={{ marginTop: "1.5rem" }}>
              Nomor telepon atau WhatsApp publik belum terverifikasi, sehingga
              tidak dicantumkan.
            </p>
          </aside>
        </div>
      </section>
    </PublicShell>
  );
}
