import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "@/components/icon";
import { publicDocumentDownloadUrl } from "@/lib/api";
import type {
  Institution,
  Media,
  NewsArticle,
  Official,
  Project,
  PublicDocument,
  Service,
  Umkm,
} from "@/lib/types";
import { formatCurrency, formatDate, initials } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="section-heading">
      <div className="section-heading-copy">
        <p className={`eyebrow${dark ? " on-dark" : ""}`}>{eyebrow}</p>
        <h2 className={`title-lg${dark ? " on-dark" : ""}`}>{title}</h2>
        {description ? (
          <p className={`lead${dark ? " on-dark" : ""}`}>{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function MediaVisual({
  media,
  label = "Ilustrasi non-dokumenter",
  small = false,
  blue = false,
  priority = false,
  fit = "cover",
}: {
  media?: { url?: string | null; alt_text?: string | null } | null;
  label?: string;
  small?: boolean;
  blue?: boolean;
  priority?: boolean;
  fit?: "cover" | "contain";
}) {
  if (media?.url) {
    const isSvg = media.url.match(/\.svg(\?|$)/);
    const className = `media-placeholder${small ? " small" : ""}${blue ? " blue" : ""}${fit === "contain" ? " contain" : ""}`;
    const imgClass = fit === "contain" ? "image-contain" : "image-cover";

    if (isSvg) {
      return (
        <div className={className}>
          <img
            alt={media.alt_text || label}
            className={imgClass}
            src={media.url}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: fit === "contain" ? "contain" : "cover" }}
          />
        </div>
      );
    }

    return (
      <div className={className}>
        <Image
          alt={media.alt_text || label}
          className={imgClass}
          fill
          priority={priority}
          sizes="(max-width: 800px) 100vw, 40vw"
          src={media.url}
        />
      </div>
    );
  }

  return (
    <div
      aria-label={label}
      className={`media-placeholder${small ? " small" : ""}${blue ? " blue" : ""}`}
      role="img"
    >
      <span>{label}</span>
    </div>
  );
}

export function DocumentaryPhoto({
  media,
  fallbackLabel,
  priority = false,
}: {
  media: Media;
  fallbackLabel: string;
  priority?: boolean;
}) {
  return (
    <figure className="documentary-photo">
      <div className="documentary-photo-frame">
        {media.url ? (
          <Image
            alt={media.alt_text || fallbackLabel}
            className="image-cover"
            fill
            priority={priority}
            sizes="(max-width: 820px) 100vw, 1280px"
            src={media.url}
          />
        ) : (
          <div className="documentary-photo-empty" role="img" aria-label={fallbackLabel}>
            {fallbackLabel}
          </div>
        )}
      </div>
      {media.caption ? <figcaption>{media.caption}</figcaption> : null}
    </figure>
  );
}

function serviceIcon(icon?: string | null): IconName {
  const allowed: IconName[] = [
    "users",
    "file",
    "heart",
    "map",
    "shield",
    "download",
    "building",
    "info",
  ];
  return allowed.includes(icon as IconName) ? (icon as IconName) : "file";
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="card service-card">
      <div className="icon-box">
        <Icon name={serviceIcon(service.icon)} />
      </div>
      <span className="verification-pill" style={{ marginTop: 0 }}>
        Detail diverifikasi
      </span>
      <h3 className="card-title" style={{ marginTop: "1rem" }}>
        {service.name}
      </h3>
      <p className="card-copy">{service.summary}</p>
      <Link className="text-link" href={`/layanan/${service.slug}`}>
        Lihat panduan <Icon name="arrow" size={18} />
      </Link>
    </article>
  );
}

export function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <article className="card news-card">
      <MediaVisual
        media={article.featured_media}
        small
        label="Sampul berita belum tersedia"
      />
      <div className="card-body">
        <div className="meta-row">
          <span className="category-pill">
            {article.category?.name ?? "Berita desa"}
          </span>
          <time dateTime={article.published_at ?? undefined}>
            {formatDate(article.published_at)}
          </time>
        </div>
        <h3 className="card-title">{article.title}</h3>
        <p className="card-copy">
          {article.excerpt || "Ringkasan berita belum tersedia."}
        </p>
        <Link className="text-link" href={`/berita/${article.slug}`}>
          Baca selengkapnya <Icon name="arrow" size={18} />
        </Link>
      </div>
    </article>
  );
}

export function PersonCard({ person }: { person: Official }) {
  return (
    <article className="card person-card">
      <div className="person-avatar" aria-hidden="true">
        {person.media?.url ? (
          <Image
            alt=""
            className="image-cover"
            fill
            sizes="78px"
            src={person.media.url}
          />
        ) : (
          initials(person.name)
        )}
      </div>
      <div>
        <p className="person-position">{person.position}</p>
        <h3 className="person-name">{person.name}</h3>
        {person.unit ? <p className="card-copy">{person.unit}</p> : null}
      </div>
    </article>
  );
}

export function InstitutionCard({
  institution,
}: {
  institution: Institution;
}) {
  return (
    <article className="card news-card">
      {institution.media?.url ? (
        <MediaVisual
          fit="contain"
          media={institution.media}
          small
          label={`Logo ${institution.name}`}
        />
      ) : null}
      <div className="card-body">
        {institution.acronym ? (
          <span className="category-pill">{institution.acronym}</span>
        ) : null}
        <h3 className="card-title" style={{ marginTop: "0.9rem" }}>
          {institution.name}
        </h3>
        <p className="card-copy">
          {institution.summary || "Deskripsi lembaga sedang disiapkan."}
        </p>
        <Link className="text-link" href={`/kelembagaan/${institution.slug}`}>
          Lihat lembaga <Icon name="arrow" size={18} />
        </Link>
      </div>
    </article>
  );
}

export function MarketplaceCard({ item }: { item: Umkm }) {
  return (
    <article className="card news-card">
      <MediaVisual
        media={item.featured_media}
        small
        label="Foto usaha belum diterbitkan"
      />
      <div className="card-body">
        <div className="meta-row">
          <span className="category-pill">
            {item.category?.name ?? "Potensi desa"}
          </span>
        </div>
        <h3 className="card-title">{item.name}</h3>
        <p className="card-copy">
          {item.summary || "Informasi usaha sedang dilengkapi pemilik."}
        </p>
        <Link className="text-link" href={`/umkm/${item.slug}`}>
          Lihat profil <Icon name="arrow" size={18} />
        </Link>
      </div>
    </article>
  );
}

export function EmptyState({
  title,
  description,
  icon = "info",
}: {
  title: string;
  description: string;
  icon?: IconName;
}) {
  return (
    <div className="empty-state">
      <div className="icon-box" style={{ marginInline: "auto" }}>
        <Icon name={icon} />
      </div>
      <h2 className="title-md">{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export function ApiUnavailableState({
  resource = "data",
}: {
  resource?: string;
}) {
  return (
    <EmptyState
      description={`Sumber ${resource} sedang tidak dapat dihubungi. Silakan coba kembali beberapa saat lagi.`}
      icon="info"
      title="Data sementara tidak dapat dimuat"
    />
  );
}

export function ApiNotice({
  visible,
  children = "Sebagian informasi belum dapat diperbarui saat ini.",
}: {
  visible: boolean;
  children?: ReactNode;
}) {
  if (!visible) return null;
  return (
    <div className="notice" role="status" style={{ marginBottom: "1.5rem" }}>
      <strong>Informasi sementara</strong>
      <p style={{ margin: 0 }}>{children}</p>
    </div>
  );
}

export function Pagination({
  current = 1,
  last = 1,
  basePath,
  query,
}: {
  current?: number;
  last?: number;
  basePath: string;
  query?: Record<string, string | undefined>;
}) {
  if (last <= 1) return null;
  const href = (page: number) => {
    const params = new URLSearchParams();
    Object.entries(query ?? {}).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    params.set("page", String(page));
    return `${basePath}?${params}`;
  };
  return (
    <nav aria-label="Paginasi" className="pagination">
      <span>
        Halaman {current} dari {last}
      </span>
      <div className="button-row" style={{ margin: 0 }}>
        {current <= 1 ? (
          <span
            aria-disabled="true"
            className="button button-secondary button-disabled"
          >
            Sebelumnya
          </span>
        ) : (
          <Link
            className="button button-secondary"
            href={href(current - 1)}
          >
            Sebelumnya
          </Link>
        )}
        {current >= last ? (
          <span
            aria-disabled="true"
            className="button button-secondary button-disabled"
          >
            Berikutnya
          </span>
        ) : (
          <Link
            className="button button-secondary"
            href={href(current + 1)}
          >
            Berikutnya
          </Link>
        )}
      </div>
    </nav>
  );
}

export function StatCard({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="stat-card">
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  );
}

export function ProjectProgress({ project }: { project: Project }) {
  const hasVerifiedProgress =
    typeof project.progress === "number" &&
    ["active", "completed", "paused"].includes(project.project_status ?? "");
  return (
    <article className="project-card">
      <div style={{ flex: 1 }}>
        <div className="meta-row">
          <span className="status-pill">
            {project.project_status ?? "Status belum diterbitkan"}
          </span>
          {project.fiscal_year?.year ? (
            <span>{project.fiscal_year.year}</span>
          ) : null}
        </div>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-copy">
          {project.location || "Lokasi belum diterbitkan"} ·{" "}
          {formatCurrency(project.budget_amount)}
        </p>
        {hasVerifiedProgress ? (
          <>
            <div
              aria-label={`Kemajuan ${project.progress} persen`}
              className="project-progress"
              role="progressbar"
              aria-valuemax={100}
              aria-valuemin={0}
              aria-valuenow={project.progress ?? 0}
            >
              <span style={{ width: `${project.progress}%` }} />
            </div>
            <p className="field-help">{project.progress}% kemajuan</p>
          </>
        ) : (
          <p className="field-help">
            Persentase kemajuan belum diverifikasi dan tidak ditampilkan.
          </p>
        )}
      </div>
    </article>
  );
}

export function DocumentDownload({ document }: { document: PublicDocument }) {
  const href = document.slug
    ? publicDocumentDownloadUrl(document.slug)
    : undefined;
  return (
    <article className="document-card">
      <div>
        <div className="meta-row">
          <span className="category-pill">
            {document.document_type || "Dokumen publik"}
          </span>
          {document.document_date ? (
            <time dateTime={document.document_date}>
              {formatDate(document.document_date)}
            </time>
          ) : null}
        </div>
        <h3 className="card-title">{document.title}</h3>
        <p className="card-copy">
          {document.description ||
            "Pastikan versi dokumen masih berlaku sebelum digunakan."}
        </p>
      </div>
      {href ? (
        <a
          className="button button-secondary"
          href={href}
          rel="noreferrer"
          target="_blank"
        >
          <Icon name="download" size={18} /> Unduh
        </a>
      ) : (
        <span className="status-pill">Berkas belum tersedia</span>
      )}
    </article>
  );
}

export function BudgetDonut({
  categories,
  ariaLabel,
  centerLabel,
  emptyLabel = "Rincian anggaran",
}: {
  categories: Array<[string, number, string]>;
  ariaLabel: string;
  centerLabel: string;
  emptyLabel?: string;
}) {
  const total = categories.reduce((sum, [, value]) => sum + value, 0);
  let cursor = 0;
  const segments = categories.map(([, value, color]) => {
    const start = cursor;
    cursor += total > 0 ? (value / total) * 100 : 0;
    return `${color} ${start}% ${cursor}%`;
  });
  return (
    <div className="budget-layout">
      <div
        aria-label={ariaLabel}
        className="budget-donut"
        role="img"
        style={{
          background:
            total > 0 ? `conic-gradient(${segments.join(",")})` : "#e3ebe5",
        }}
      >
        <span className="budget-donut-label">
          {total > 0 ? centerLabel : "Belum tersedia"}
        </span>
      </div>
      <ul className="budget-legend">
        {categories.length ? (
          categories.map(([label, value, color]) => (
            <li key={label}>
              <span
                aria-hidden="true"
                className="legend-dot"
                style={{ background: color } as CSSProperties}
              />
              <span>{label}</span>
              <strong>{formatCurrency(value)}</strong>
            </li>
          ))
        ) : (
          <li>
            <span
              aria-hidden="true"
              className="legend-dot"
              style={{ background: "#c8d6cc" }}
            />
            <span>{emptyLabel}</span>
            <strong>Belum tersedia</strong>
          </li>
        )}
      </ul>
    </div>
  );
}
