import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icon";
import { MobileNav } from "@/components/mobile-nav";
import { publicApi } from "@/lib/api";
import { fallbackBrandLogo, mediaFromSettings } from "@/lib/media";
import { publicNavigation } from "@/lib/navigation";
import type { Media } from "@/lib/types";
import { safeHref } from "@/lib/utils";

export function Brand({
  inverse = false,
  name = "Desa Sumberarum",
  district = "Kecamatan Wates",
  logo = fallbackBrandLogo,
}: {
  inverse?: boolean;
  name?: string;
  district?: string;
  logo?: Media | null;
}) {
  return (
    <Link
      aria-label="Desa Sumberarum - kembali ke beranda"
      className="brand"
      href="/"
      style={inverse ? { color: "white" } : undefined}
    >
      <span className="brand-mark">
        {logo?.url ? (
          <Image
            alt=""
            className="brand-logo"
            height={48}
            priority
            src={logo.url}
            width={48}
          />
        ) : (
          <Icon name="building" size={23} />
        )}
      </span>
      <span className="brand-copy">
        {name}
        <small style={inverse ? { color: "rgba(255,255,255,.62)" } : undefined}>
          {district}
        </small>
      </span>
    </Link>
  );
}

export function PublicHeader({
  name,
  district,
  logo,
  institutions,
}: {
  name?: string;
  district?: string;
  logo?: Media | null;
  institutions?: { href: string; label: string }[];
}) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand district={district} logo={logo} name={name} />
        <nav aria-label="Navigasi utama" className="desktop-nav">
          {publicNavigation.map((item) =>
            item.children ? (
              <div className="nav-dropdown" key={item.href}>
                <Link className="nav-link" href={item.href}>
                  {item.label} <Icon name="chevron" size={12} />
                </Link>
                <div className="nav-dropdown-menu">
                  {(item.href === "/kelembagaan" && institutions
                    ? [{ href: "/kelembagaan", label: "Semua Lembaga" }, ...institutions]
                    : item.children
                  ).map((child) => (
                    <Link className="nav-dropdown-item" href={child.href} key={child.href}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link className="nav-link" href={item.href} key={item.href}>
                {item.label}
              </Link>
            ),
          )}
          <Link className="button button-primary" href="/pengaduan">
            Hubungi Desa
          </Link>
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}

export function PublicFooter({
  name,
  district,
  address,
  email,
  instagram,
  instagramPkk,
  phone,
  whatsapp,
  logo,
}: {
  name?: string;
  district?: string;
  address?: string;
  email?: string;
  instagram?: string;
  instagramPkk?: string;
  phone?: string;
  whatsapp?: string;
  logo?: Media | null;
}) {
  const instagramUrl = safeHref(instagram);
  const instagramPkkUrl = safeHref(instagramPkk);
  const instagramUser = instagramUrl ? new URL(instagramUrl).pathname.replace(/^\//, "") : "";
  const instagramPkkUser = instagramPkkUrl ? new URL(instagramPkkUrl).pathname.replace(/^\//, "") : "";
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Brand district={district} inverse logo={logo} name={name} />
            <p style={{ lineHeight: 1.8, maxWidth: 360, marginTop: "1.2rem" }}>
              Pemerintah Desa Sumberarum, Kecamatan Wates, Kabupaten Blitar.
            </p>
          </div>
          <div>
            <h2 className="footer-title">Jelajahi</h2>
            <ul className="footer-links">
              <li>
                <Link href="/profil">Profil desa</Link>
              </li>
              <li>
                <Link href="/profil/aparatur">Perangkat desa</Link>
              </li>
              <li>
                <Link href="/berita">Berita</Link>
              </li>
              <li>
                <Link href="/peta-desa">Peta desa</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="footer-title">Pelayanan</h2>
            <ul className="footer-links">
              <li>
                <Link href="/layanan">Layanan warga</Link>
              </li>
              <li>
                <Link href="/transparansi">Transparansi</Link>
              </li>
              <li>
                <Link href="/umkm">Potensi UMKM</Link>
              </li>
              <li>
                <Link href="/pengaduan">Kontak desa</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="footer-title">Kantor Desa</h2>
            <p style={{ lineHeight: 1.8 }}>
              {address ||
                "Jl. Merdeka No. 150, Desa Sumberarum, Kecamatan Wates, Kabupaten Blitar"}
            </p>
            <a href={`mailto:${email || "pemdessumberarum150@gmail.com"}`}>
              {email || "pemdessumberarum150@gmail.com"}
            </a>
            {phone ? <p>Telepon: {phone}</p> : null}
            {whatsapp ? <p>WhatsApp: {whatsapp}</p> : null}
            {instagramUrl ? (
              <p>
              <a
                className="social-link"
                href={instagramUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Icon name="instagram" size={18} /> {instagramUser}
              </a>
              </p>
            ) : null}
            {instagramPkkUrl ? (
              <p>
              <a
                className="social-link"
                href={instagramPkkUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Icon name="instagram" size={18} /> {instagramPkkUser}
              </a>
              </p>
            ) : null}
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Pemerintah Desa Sumberarum.
          </span>
          <span>
            Informasi layanan perlu dikonfirmasi kepada petugas sebelum
            digunakan.
          </span>
          <Link href="/privasi">Kebijakan privasi</Link>
        </div>
      </div>
    </footer>
  );
}

function setting(
  settings: Record<string, unknown> | null,
  key: string,
  fallback?: string,
) {
  const value = settings?.[key];
  return typeof value === "string" && value.trim() ? value : fallback;
}

export async function PublicShell({ children }: { children: ReactNode }) {
  const [settingsResult, institutionsResult] = await Promise.all([
    publicApi.settings(),
    publicApi.institutions(),
  ]);
  const settings = settingsResult.data;
  const name = setting(settings, "village.name", "Desa Sumberarum");
  const district = setting(settings, "village.district", "Kecamatan Wates");
  const regency = setting(settings, "village.regency", "Kabupaten Blitar");
  const logo =
    mediaFromSettings(settings, [
      "branding.logo",
      "branding.logo_url",
      "village.logo",
    ]) ?? fallbackBrandLogo;
  const institutions = institutionsResult.data?.data?.map(
    (i: { slug: string; name: string }) => ({
      href: `/kelembagaan/${i.slug}`,
      label: i.name,
    }),
  );
  return (
    <>
      <a className="skip-link" href="#konten-utama">
        Lewati ke konten utama
      </a>
      <PublicHeader
        district={district}
        institutions={institutions}
        logo={logo}
        name={name}
      />
      <main className="page-main" id="konten-utama" tabIndex={-1}>
        {children}
      </main>
      <PublicFooter
        address={setting(
          settings,
          "contact.address",
          "Jl. Merdeka No. 150, Desa Sumberarum, Kecamatan Wates, Kabupaten Blitar",
        )}
        district={[district, regency].filter(Boolean).join(", ")}
        email={setting(
          settings,
          "contact.email",
          "pemdessumberarum150@gmail.com",
        )}
        instagram={setting(
          settings,
          "social.instagram",
          "https://www.instagram.com/pemdes.sumberarum_official",
        )}
        instagramPkk={setting(
          settings,
          "social.instagram_pkk",
          "https://www.instagram.com/pkk_desasumberarum",
        )}
        logo={logo}
        name={name}
        phone={setting(settings, "contact.phone")}
        whatsapp={setting(settings, "contact.whatsapp")}
      />
    </>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: Array<{ label: string; href?: string }>;
}) {
  return (
    <div className="breadcrumb-wrap">
      <nav aria-label="Breadcrumb" className="shell breadcrumb">
        <Link href="/">Beranda</Link>
        {items.map((item, index) => (
          <span
            aria-current={index === items.length - 1 ? "page" : undefined}
            key={`${item.label}-${index}`}
            style={{ display: "contents" }}
          >
            <span aria-hidden="true">/</span>
            {item.href ? <Link href={item.href}>{item.label}</Link> : item.label}
          </span>
        ))}
      </nav>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="page-hero">
      <div className="shell">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="title-lg">{title}</h1>
        {description ? <p className="lead">{description}</p> : null}
        <div className="page-hero-badge">
          <Image
            alt="Lambang Kabupaten Blitar"
            height={40}
            src="/assets/logo-kabupaten-blitar.png"
            width={40}
          />
          <span>Kabupaten Blitar</span>
        </div>
      </div>
    </section>
  );
}
