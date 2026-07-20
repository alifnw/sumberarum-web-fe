import type { Metadata } from "next";
import { dukcapilServices } from "@/lib/services-data";
import { ServiceCard } from "@/components/ui";
import { PublicShell, Breadcrumbs, PageHero } from "@/components/public-shell";

export const metadata: Metadata = {
  title: "Layanan",
  description: "Panduan layanan administrasi Desa Sumberarum.",
};

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const query = await searchParams;
  const services = query.search
    ? dukcapilServices.filter((s) =>
        s.name.toLowerCase().includes(query.search!.toLowerCase()) ||
        s.summary?.toLowerCase().includes(query.search!.toLowerCase()),
      )
    : dukcapilServices;

  return (
    <PublicShell>
      <Breadcrumbs items={[{ label: "Layanan" }]} />
      <PageHero
        description="Panduan lengkap layanan administrasi kependudukan dan pencatatan sipil sesuai standar Dinas Dukcapil Kabupaten Blitar."
        eyebrow="Layanan & Informasi"
        title="Layanan yang lebih mudah dipahami"
      />
      <section className="section">
        <div className="shell">
          <form action="/layanan" className="filter-bar">
            <input
              aria-label="Cari layanan"
              className="search-field"
              defaultValue={query.search}
              name="search"
              placeholder="Cari layanan…"
              type="search"
            />
            <button className="button button-secondary" type="submit">
              Cari
            </button>
          </form>
          {services.length ? (
            <div className="grid-3">
              {services.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p className="card-title">Layanan tidak ditemukan</p>
              <p>Coba gunakan kata kunci lain.</p>
            </div>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
