import type { Metadata } from "next";
import Link from "next/link";
import { AdminLoginForm } from "@/components/admin/login-form";
import { Brand } from "@/components/public-shell";

export const metadata: Metadata = {
  title: "Masuk CMS",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="login-page">
      <section className="login-art">
        <div style={{ position: "relative", zIndex: 1, maxWidth: 680 }}>
          <Brand inverse />
          <h2 className="title-lg on-dark" style={{ marginTop: "2rem" }}>
            Konten yang akurat dimulai dari proses yang tertib.
          </h2>
          <p className="lead on-dark">
            Periksa sumber, lindungi data warga, dan gunakan status draf sebelum
            memublikasikan perubahan.
          </p>
          <Link className="button button-light" href="/">
            Kembali ke situs
          </Link>
        </div>
      </section>
      <section className="login-panel">
        <AdminLoginForm />
      </section>
    </main>
  );
}
