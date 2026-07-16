import type { Metadata } from "next";
import { Breadcrumbs, PageHero, PublicShell } from "@/components/public-shell";

export const metadata: Metadata = {
  title: "Privasi",
  description: "Pemberitahuan privasi portal Desa Sumberarum.",
};

export default function PrivacyPage() {
  return (
    <PublicShell>
      <Breadcrumbs items={[{ label: "Privasi" }]} />
      <PageHero
        description="Ringkasan cara portal pengembangan lokal ini memperlakukan pesan dan data kontak."
        eyebrow="Privasi"
        title="Data warga harus diperlakukan dengan hati-hati"
      />
      <section className="section">
        <article className="shell prose" style={{ maxWidth: 900 }}>
          <div className="notice">
            <strong>Pemberitahuan lingkungan pengembangan</strong>
            <p style={{ margin: 0 }}>
              Halaman ini merupakan ringkasan operasional, bukan nasihat hukum.
              Kebijakan final perlu disahkan Pemerintah Desa sebelum peluncuran
              produksi.
            </p>
          </div>
          <h2>Tujuan pengumpulan</h2>
          <p>
            Formulir kontak hanya digunakan untuk menerima permintaan
            informasi, pertanyaan, aspirasi, atau keluhan umum dan untuk
            menindaklanjutinya melalui kontak yang diberikan.
          </p>
          <h2>Data yang tidak boleh dikirim</h2>
          <p>
            Jangan mengirim NIK, nomor KK, data kesehatan, data anak, informasi
            kepindahan, tanda tangan, dokumen kependudukan, atau data pribadi
            sensitif lainnya. Portal tidak menyediakan unggahan berkas melalui
            kanal kontak.
          </p>
          <h2>Akses dan keamanan</h2>
          <p>
            Pesan hanya dapat dibaca oleh akun pengelola yang diautentikasi.
            Perubahan status tindak lanjut dicatat untuk keperluan audit.
            Sistem tidak menampilkan pesan warga pada halaman publik.
          </p>
          <h2>Penyimpanan</h2>
          <p>
            Pesan disimpan selama diperlukan untuk tindak lanjut dan
            pengelolaan arsip desa. Jadwal retensi dan penghapusan produksi
            harus ditetapkan oleh Pemerintah Desa; lingkungan lokal ini tidak
            boleh dianggap sebagai arsip permanen.
          </p>
          <h2>Koreksi atau penghapusan</h2>
          <p>
            Untuk meminta koreksi atau penghapusan pesan, hubungi{" "}
            <a href="mailto:sumberarumpemdes@gmail.com">
              sumberarumpemdes@gmail.com
            </a>{" "}
            dengan informasi yang cukup untuk menemukan pesan tanpa mengirim
            data sensitif tambahan.
          </p>
        </article>
      </section>
    </PublicShell>
  );
}
