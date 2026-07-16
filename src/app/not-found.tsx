import Link from "next/link";
import { Icon } from "@/components/icon";
import { PublicShell } from "@/components/public-shell";

export default function NotFound() {
  return (
    <PublicShell>
      <section className="section">
        <div className="shell empty-state">
          <div className="icon-box" style={{ marginInline: "auto" }}>
            <Icon name="map" />
          </div>
          <h1 className="title-lg">Halaman tidak ditemukan</h1>
          <p>
            Alamat mungkin berubah, konten belum diterbitkan, atau halaman telah
            diarsipkan.
          </p>
          <Link className="button button-primary" href="/" style={{ marginTop: "1.2rem" }}>
            Kembali ke beranda
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
