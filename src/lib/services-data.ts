import type { Service } from "@/lib/types";

export const dukcapilServices: Service[] = [
  {
    name: "Biodata dan Kartu Keluarga",
    slug: "biodata-dan-kartu-keluarga",
    summary: "Pendaftaran biodata keluarga, perubahan data KK, KTP-el, dan Kartu Identitas Anak (KIA).",
    icon: "users",
    is_featured: true,
    duration: "3–14 hari kerja",
    cost_label: "Gratis (penerbitan pertama)",
    office_hours: "Senin–Kamis 08.00–14.00 WIB, Jumat 08.00–11.30 WIB (libur akhir pekan & hari libur nasional)",
    description: `<h3>Layanan ini mencakup:</h3>
<ul>
  <li><strong>F-1.01 — Formulir Biodata Keluarga:</strong> Input data kepala keluarga dan anggota untuk penerbitan KK baru, perubahan data, atau WNI di luar negeri.</li>
  <li><strong>F-1.02 — Formulir Pendaftaran Peristiwa Kependudukan:</strong> Permohonan KK baru, KTP-el, KIA, perubahan data, hilang/rusak.</li>
  <li><strong>F-1.03A — Surat Kuasa Pengasuhan Anak</strong> dari orang tua/wali dengan materai cukup.</li>
  <li><strong>F-1.03B — Surat Pernyataan Bersedia Menerima Anggota Keluarga</strong> untuk penambahan anggota KK.</li>
  <li><strong>F-1.03C — Surat Pernyataan Tidak Keberatan Penggunaan Alamat</strong> untuk domisili di alamat yang sama.</li>
  <li><strong>F1.04 — Surat Pernyataan Tidak Memiliki Dokumen Kependudukan</strong> untuk penerbitan dokumen pertama.</li>
  <li><strong>F1.06 — Surat Pernyataan Perubahan Elemen Data Kependudukan</strong> untuk koreksi pendidikan, pekerjaan, agama, dan data lainnya.</li>
</ul>
<p>Seluruh formulir memerlukan materai Rp10.000 pada pernyataan tertentu. Verifikasi data dilakukan oleh petugas Desa dan Dinas Dukcapil.</p>`,
    steps: [
      { title: "Datang ke kantor desa/kelurahan", description: "Bawa dokumen asli yang diperlukan. Petugas akan membantu mengisi formulir.", timing: "1 hari" },
      { title: "Verifikasi data", description: "Petugas desa memverifikasi kelengkapan dan kebenaran data. Surat pernyataan bermaterai ditandatangani di hadapan petugas.", timing: "1–3 hari" },
      { title: "Penerusan ke Dinas Dukcapil", description: "Berkas dikirim ke Dinas Kependudukan dan Pencatatan Sipil Kabupaten Blitar.", timing: "1–7 hari" },
      { title: "Penerbitan dokumen", description: "Dokumen diterbitkan dan dapat diambil di kantor desa atau Dinas Dukcapil.", timing: "1–3 hari" },
    ],
    requirements: [
      { title: "KK lama (untuk perubahan/perbaruan)" },
      { title: "KTP-el pemohon" },
      { title: "Buku nikah/kutipan akta perkawinan (bila ada)" },
      { title: "Akta kelahiran anggota keluarga (bila ada)" },
      { title: "Surat keterangan pindah (bila pindahan)" },
      { title: "Materai Rp10.000 untuk surat pernyataan" },
      { title: "Paspor (untuk WNA)" },
    ],
  },
  {
    name: "Perpindahan Penduduk",
    slug: "perpindahan-penduduk",
    summary: "Surat Keterangan Pindah, SKPLN, SKTT orang asing, dan mutasi akta pencatatan sipil.",
    icon: "map",
    is_featured: true,
    duration: "3–7 hari kerja",
    cost_label: "Gratis",
    office_hours: "Senin–Kamis 08.00–14.00 WIB, Jumat 08.00–11.30 WIB (libur akhir pekan & hari libur nasional)",
    description: `<h3>Layanan ini mencakup:</h3>
<ul>
  <li><strong>F-1.03 — Formulir Pendaftaran Perpindahan Penduduk:</strong> Untuk Surat Keterangan Pindah (SKP), Surat Keterangan Pindah Luar Negeri (SKPLN), atau Surat Keterangan Tempat Tinggal (SKTT) bagi orang asing.</li>
  <li><strong>Surat Permohonan Pindah Data Kependudukan</strong> ke Kabupaten Blitar dengan materai Rp10.000.</li>
  <li><strong>Surat Pernyataan Batal Pindah Penduduk:</strong> Pembatalan kepindahan yang sudah diajukan.</li>
  <li><strong>Formulir Pindah/Mutasi Akta Pencatatan Sipil WNI:</strong> Perpindahan domisili akta kelahiran antar wilayah.</li>
</ul>
<p>Klasifikasi kepindahan: dalam desa, antar desa/kecamatan, antar kabupaten/provinsi, atau ke luar negeri.</p>`,
    steps: [
      { title: "Ajukan permohonan ke kantor desa", description: "Sampaikan maksud pindah. Petugas menyiapkan formulir F-1.03.", timing: "1 hari" },
      { title: "Isi dan lengkapi data", description: "Isi alamat asal, alamat tujuan, alasan pindah, dan daftar anggota keluarga yang ikut pindah.", timing: "1 hari" },
      { title: "Tanda tangan dan pengesahan", description: "Kepala Desa/Kelurahan mengesahkan surat keterangan pindah.", timing: "1–3 hari" },
      { title: "Urus administrasi di tujuan", description: "Laporkan diri ke desa/kelurahan tujuan dengan membawa SKP untuk penerbitan KK dan KTP-el baru.", timing: "1–3 hari" },
    ],
    requirements: [
      { title: "KK asli", type: "document" },
      { title: "KTP-el pemohon", type: "document" },
      { title: "Materai Rp10.000", type: "document" },
      { title: "Nomor HP dan email aktif", type: "eligibility" },
      { title: "Paspor dan KITAS/KITAP (untuk WNA/SKPLN)", type: "document" },
    ],
  },
  {
    name: "Pencatatan Sipil (Akta)",
    slug: "pencatatan-sipil-akta",
    summary: "Pelaporan kelahiran, perkawinan, perceraian, kematian, pengangkatan anak, pengakuan anak, perubahan nama, dan perubahan status kewarganegaraan.",
    icon: "file",
    is_featured: true,
    duration: "3–14 hari kerja",
    cost_label: "Gratis",
    office_hours: "Senin–Kamis 08.00–14.00 WIB, Jumat 08.00–11.30 WIB (libur akhir pekan & hari libur nasional)",
    description: `<h3>Layanan ini mencakup 16 jenis pelaporan:</h3>
<ol>
  <li>Kelahiran</li>
  <li>Lahir mati</li>
  <li>Perkawinan</li>
  <li>Pembatalan perkawinan</li>
  <li>Perceraian</li>
  <li>Pembatalan perceraian</li>
  <li>Kematian</li>
  <li>Pengangkatan anak</li>
  <li>Pengakuan anak</li>
  <li>Pengesahan anak</li>
  <li>Perubahan nama</li>
  <li>Perubahan status kewarganegaraan</li>
  <li>Pencatatan peristiwa penting lainnya</li>
  <li>Pembetulan akta</li>
  <li>Pembatalan akta</li>
  <li>Pelaporan dari luar wilayah NKRI</li>
</ol>
<p>Semua jenis pelaporan menggunakan <strong>F-2.01 — Formulir Pelaporan Pencatatan Sipil di Dalam Wilayah NKRI</strong> yang memiliki 22 sub-bagian (kolom A–V). Pemohon mengisi kolom yang relevan sesuai jenis peristiwa.</p>`,
    steps: [
      { title: "Datang ke kantor desa", description: "Bawa dokumen pendukung. Petugas membantu menentukan jenis pelaporan dan kolom formulir yang perlu diisi.", timing: "1 hari" },
      { title: "Isi formulir F-2.01", description: "Formulir multi-bagian. Hanya isi kolom yang relevan dengan peristiwa yang dilaporkan.", timing: "1 hari" },
      { title: "Verifikasi dan pengesahan", description: "Kepala Desa/Lurah mengesahkan. Saksi I dan II (jika diperlukan) menandatangani.", timing: "1–3 hari" },
      { title: "Penerbitan akta", description: "Dinas Dukcapil menerbitkan kutipan akta pencatatan sipil.", timing: "1–7 hari" },
    ],
    requirements: [
      { title: "KK dan KTP-el pelapor", type: "document" },
      { title: "Saksi I dan II (nama + NIK)", type: "eligibility" },
      { title: "Dokumen pendukung sesuai jenis peristiwa (akta sebelumnya, surat pengadilan, dll.)", type: "document" },
      { title: "Materai Rp10.000 (bila diperlukan)", type: "document" },
    ],
  },
  {
    name: "Surat Pernyataan Pendukung Kelahiran",
    slug: "surat-pernyataan-kelahiran",
    summary: "SPTJM kebenaran data kelahiran, pernyataan akta tidak ditemukan, ketiadaan nama ayah, dan surat pernyataan lainnya untuk penerbitan akta kelahiran.",
    icon: "heart",
    duration: "3–7 hari kerja",
    office_hours: "Senin–Kamis 08.00–14.00 WIB, Jumat 08.00–11.30 WIB (libur akhir pekan & hari libur nasional)",
    description: `<h3>Layanan ini mencakup:</h3>
<ul>
  <li><strong>F-2.03 — SPTJM Kebenaran Data Kelahiran:</strong> Bila surat keterangan lahir tidak dapat dipenuhi. Disertai saksi I & II dan materai Rp10.000.</li>
  <li><strong>SPTJM Pelaporan Peristiwa Kelahiran di Luar Wilayah NKRI</strong></li>
  <li><strong>Surat Pernyataan Akta Kelahiran Tidak Ditemukan</strong> (2 varian: umum dan khusus Kabupaten Blitar)</li>
  <li><strong>Surat Pernyataan Alasan Kepengurusan Akta Kelahiran</strong></li>
  <li><strong>Surat Pernyataan Tidak Dapat Melampirkan KTP Orang Tua</strong></li>
  <li><strong>Surat Pernyataan Ketiadaan Nama Ayah</strong> — berdasarkan Permendagri No. 9 Tahun 2016</li>
  <li><strong>Surat Pernyataan Belum Pernah Mengurus Akta Kelahiran</strong></li>
  <li><strong>Surat Pernyataan Perbedaan Nama Orang Tua</strong> (KK vs surat nikah/akta cerai)</li>
</ul>
<p>Sebagian besar surat pernyataan memerlukan materai Rp10.000 dan ditandatangani di hadapan petugas.</p>`,
    steps: [
      { title: "Konsultasi dengan petugas desa", description: "Petugas menentukan jenis surat pernyataan yang sesuai dengan kondisi pemohon.", timing: "1 hari" },
      { title: "Siapkan pernyataan bermaterai", description: "Tulis pernyataan sesuai format, lampirkan materai Rp10.000, dan tanda tangani di hadapan saksi.", timing: "1 hari" },
      { title: "Pengesahan desa", description: "Kepala Desa/Lurah mengesahkan surat pernyataan.", timing: "1 hari" },
      { title: "Proses ke Dinas Dukcapil", description: "Surat pernyataan dilampirkan pada permohonan akta kelahiran.", timing: "1–5 hari" },
    ],
    requirements: [
      { title: "KTP-el pemohon", type: "document" },
      { title: "KK pemohon", type: "document" },
      { title: "Materai Rp10.000", type: "document" },
      { title: "Saksi I & II (nama + NIK) — untuk SPTJM", type: "eligibility" },
      { title: "Dokumen pendukung lain sesuai jenis pernyataan", type: "document" },
    ],
  },
  {
    name: "Surat Pernyataan Pendukung Kematian",
    slug: "surat-pernyataan-kematian",
    summary: "SPTJM kebenaran data kematian, pernyataan kematian di luar negeri, dan surat keterangan pengganti untuk penerbitan akta kematian.",
    icon: "shield",
    office_hours: "Senin–Kamis 08.00–14.00 WIB, Jumat 08.00–11.30 WIB (libur akhir pekan & hari libur nasional)",
    description: `<h3>Layanan ini mencakup:</h3>
<ul>
  <li><strong>SPTJM Kebenaran Data Kematian:</strong> Dilengkapi data pelapor, data jenazah, dan saksi I & II. Materai Rp10.000.</li>
  <li><strong>SPTJM Kebenaran Data (Akta Kematian tanpa NIK):</strong> Untuk jenazah yang belum memiliki NIK.</li>
  <li><strong>SPTJM Pelaporan Peristiwa Kematian di Luar Wilayah NKRI</strong></li>
  <li><strong>Surat Pernyataan Tidak Bisa Melampirkan KTP Termohon:</strong> Bila jenazah belum ber-KTP atau belum perekaman.</li>
</ul>
<p>Pelaporan kematian sebaiknya dilakukan paling lambat 30 hari sejak kematian terjadi.</p>`,
    steps: [
      { title: "Lapor ke kantor desa", description: "Bawa dokumen pendukung. Petugas membantu menyiapkan surat pernyataan.", timing: "1 hari" },
      { title: "Isi surat pernyataan", description: "Lengkapi data pelapor, data jenazah, tanggal kematian, dan penyebab. Sertakan saksi I & II.", timing: "1 hari" },
      { title: "Tanda tangan dan materai", description: "Bubuhkan materai Rp10.000 dan tanda tangan di hadapan petugas.", timing: "1 hari" },
      { title: "Penerbitan akta kematian", description: "Dinas Dukcapil menerbitkan akta kematian.", timing: "1–5 hari" },
    ],
    requirements: [
      { title: "KTP-el pelapor", type: "document" },
      { title: "KK yang meninggal", type: "document" },
      { title: "KTP-el yang meninggal (bila ada)", type: "document" },
      { title: "Materai Rp10.000", type: "document" },
      { title: "Saksi I & II (nama + NIK)", type: "eligibility" },
    ],
  },
  {
    name: "Pembetulan dan Pembatalan Data & Akta",
    slug: "pembetulan-pembatalan-akta",
    summary: "Pembetulan data pendidikan, data kependudukan, akta pencatatan sipil, dan pembatalan akta tanpa penetapan pengadilan.",
    icon: "edit",
    duration: "7–30 hari kerja",
    cost_label: "Gratis",
    office_hours: "Senin–Kamis 08.00–14.00 WIB, Jumat 08.00–11.30 WIB (libur akhir pekan & hari libur nasional)",
    description: `<h3>Layanan ini mencakup:</h3>
<ul>
  <li><strong>Surat Pernyataan Pembetulan Data Pendidikan:</strong> Perubahan data pendidikan dari tingkat X menjadi Y. Dilampiri ijazah atau surat keterangan pengganti.</li>
  <li><strong>Surat Pernyataan Pembetulan Data Kependudukan</strong> (umum): Koreksi elemen data yang salah entri. Dapat dilampiri hingga 5 dokumen pendukung.</li>
  <li><strong>F-2.04B — SPTJM Pembetulan Akta Pencatatan Sipil:</strong> Pembetulan nama, nama orang tua, atau data lain pada akta kelahiran/perkawinan/perceraian/kematian. Disertai saksi I & II.</li>
  <li><strong>F-2.04C — SPTJM Pembatalan Akta Pencatatan Sipil</strong> (tanpa penetapan pengadilan/Contrarius Actus): Pembatalan akta yang diterbitkan oleh Dinas Dukcapil/UPT/Perwakilan RI.</li>
</ul>
<p>Setiap pembetulan/pembatalan memerlukan materai cukup dan dokumen pendukung yang jelas.</p>`,
    steps: [
      { title: "Ajukan permohonan", description: "Datang ke kantor desa dengan dokumen asli yang menunjukkan data yang benar.", timing: "1 hari" },
      { title: "Isi surat pernyataan", description: "Tulis data semula, data yang diinginkan, dan dasar dokumen pendukung. Materai Rp10.000.", timing: "1 hari" },
      { title: "Verifikasi desa dan Dukcapil", description: "Petugas memverifikasi kebenaran data. Pembetulan akta memerlukan saksi I & II.", timing: "3–14 hari" },
      { title: "Penerbitan dokumen baru", description: "KK, KTP-el, atau akta yang telah dibetulkan/dibatalkan diterbitkan.", timing: "3–14 hari" },
    ],
    requirements: [
      { title: "Dokumen Asli (KK, KTP, Akta) yang akan dibetulkan", type: "document" },
      { title: "Dokumen pendukung yang benar (ijazah, akta, surat nikah, dll.)", type: "document" },
      { title: "Materai Rp10.000", type: "document" },
      { title: "Saksi I & II (untuk pembetulan akta — F-2.04B/C)", type: "eligibility" },
    ],
  },
  {
    name: "Hak Asuh Anak",
    slug: "hak-asuh-anak",
    summary: "Surat pernyataan hak asuh anak berdasarkan Kompilasi Hukum Islam (KHI) untuk anak belum mumayiz dan anak sudah mumayiz.",
    icon: "heart",
    duration: "3–7 hari kerja",
    cost_label: "Gratis",
    office_hours: "Senin–Kamis 08.00–14.00 WIB, Jumat 08.00–11.30 WIB (libur akhir pekan & hari libur nasional)",
    description: `<h3>Layanan ini mencakup:</h3>
<ul>
  <li><strong>Hak Asuh Anak — Pasal 105a KHI (anak belum mumayiz / di bawah 12 tahun):</strong> Hak asuh otomatis pada ibu. Diisi data ibu/ayah kandung, data anak, dan alasan mantan pasangan tidak dapat memberi izin tertulis.</li>
  <li><strong>Hak Asuh Anak — Pasal 105b KHI (anak sudah mumayiz):</strong> Anak memilih ikut ayah atau ibu. Dilengkapi pernyataan pilihan anak.</li>
</ul>
<p>Kedua surat pernyataan memerlukan materai Rp10.000. Digunakan untuk penerbitan KK dan dokumen kependudukan anak sesuai hak asuh.</p>`,
    steps: [
      { title: "Datang ke kantor desa", description: "Bawa dokumen kependudukan orang tua dan anak. Petugas membantu menentukan pasal yang sesuai.", timing: "1 hari" },
      { title: "Isi surat pernyataan", description: "Data orang tua dan anak. Untuk anak mumayiz, sertakan pernyataan tertulis pilihan anak.", timing: "1 hari" },
      { title: "Tanda tangan dan materai", description: "Bubuhkan materai Rp10.000 dan tanda tangan.", timing: "1 hari" },
      { title: "Pengesahan dan tindak lanjut", description: "Kepala Desa mengesahkan. Surat digunakan untuk penerbitan KK anak sesuai hak asuh.", timing: "1–5 hari" },
    ],
    requirements: [
      { title: "KTP-el dan KK orang tua", type: "document" },
      { title: "Akta kelahiran anak", type: "document" },
      { title: "Akta perkawinan/perceraian orang tua", type: "document" },
      { title: "Materai Rp10.000", type: "document" },
      { title: "Pernyataan tertulis anak (untuk anak mumayiz, Pasal 105b)", type: "document" },
    ],
  },
  {
    name: "Orang Asing",
    slug: "orang-asing",
    summary: "Surat keterangan tempat tinggal (SKTT) dan surat pernyataan jaminan bagi orang asing yang tinggal di wilayah Desa Sumberarum.",
    icon: "building",
    duration: "7–14 hari kerja",
    cost_label: "Gratis",
    office_hours: "Senin–Kamis 08.00–14.00 WIB, Jumat 08.00–11.30 WIB (libur akhir pekan & hari libur nasional)",
    description: `<h3>Surat Pernyataan dan Jaminan (SKTT Orang Asing)</h3>
<p>Ditujukan untuk penerbitan Surat Keterangan Tempat Tinggal (SKTT) bagi orang asing dengan izin tinggal terbatas.</p>
<p>Data yang diperlukan:</p>
<ul>
  <li><strong>Penjamin/penanggung jawab (WNI):</strong> nama, tempat/tanggal lahir, kewarganegaraan, no. KTP, pekerjaan, alamat</li>
  <li><strong>Orang asing yang dijamin:</strong> nama, tempat/tanggal lahir, kewarganegaraan, no. paspor, hubungan/pengikut, alamat di negara asal & di Indonesia</li>
</ul>
<p>Penjamin menyatakan tanggung jawab atas keberadaan dan kegiatan WNA, perubahan status sipil/keimigrasian/alamat, serta segala biaya hingga pemulangan.</p>`,
    steps: [
      { title: "Penjamin datang ke kantor desa", description: "WNI penjamin membawa KTP-el dan dokumen orang asing yang dijamin.", timing: "1 hari" },
      { title: "Isi surat pernyataan dan jaminan", description: "Lengkapi data penjamin dan data orang asing. Materai Rp10.000.", timing: "1 hari" },
      { title: "Verifikasi desa", description: "Petugas desa memverifikasi data penjamin dan orang asing.", timing: "1–3 hari" },
      { title: "Penerbitan SKTT", description: "Dinas Dukcapil menerbitkan Surat Keterangan Tempat Tinggal.", timing: "3–7 hari" },
    ],
    requirements: [
      { title: "KTP-el penjamin (WNI)", type: "document" },
      { title: "KK penjamin", type: "document" },
      { title: "Paspor orang asing", type: "document" },
      { title: "KITAS/KITAP orang asing", type: "document" },
      { title: "Materai Rp10.000", type: "document" },
    ],
  },
  {
    name: "Ijazah (Kemdikbud)",
    slug: "ijazah",
    summary: "Surat keterangan kesalahan penulisan ijazah dan surat keterangan pengganti ijazah rusak/hilang — berdasarkan Permendikbudristek No. 58 Tahun 2024.",
    icon: "file",
    duration: "7–30 hari kerja",
    cost_label: "Gratis",
    office_hours: "Senin–Kamis 08.00–14.00 WIB, Jumat 08.00–11.30 WIB (libur akhir pekan & hari libur nasional)",
    description: `<h3>Layanan ini mencakup:</h3>
<ul>
  <li><strong>Surat Keterangan Kesalahan Penulisan Ijazah</strong> — untuk satuan pendidikan aktif (Format 1) dan satuan pendidikan tutup (Format 2). Dilengkapi pas foto 3×4, cap jari, stempel satuan pendidikan dan dinas.</li>
  <li><strong>Surat Keterangan Pengganti Ijazah</strong> (rusak/hilang) — 5 format:
    <ol>
      <li>Satuan pendidikan aktif</li>
      <li>SILN/SPK/satuan nonformal luar negeri aktif</li>
      <li>Satuan pendidikan tutup</li>
      <li>SILN/SPK luar negeri tutup</li>
      <li>SKYBS (Surat Keterangan Berpenghargaan Sama dengan STTB) rusak/hilang</li>
    </ol>
  </li>
</ul>
<p>Catatan: Layanan ini berasal dari Kementerian Pendidikan (Kemdikbudristek), bukan Dinas Dukcapil. Prosedur dapat berbeda.</p>`,
    steps: [
      { title: "Ajukan permohonan ke satuan pendidikan", description: "Untuk satuan aktif, hubungi sekolah asal. Untuk satuan tutup, hubungi Dinas Pendidikan Kabupaten/Kota.", timing: "1–3 hari" },
      { title: "Siapkan dokumen pendukung", description: "Pas foto 3×4, cap jari, fotokopi ijazah asli (bila ada), surat pernyataan tanggung jawab mutlak.", timing: "1–3 hari" },
      { title: "Verifikasi oleh sekolah/dinas", description: "Kepala Satuan Pendidikan atau Kepala Dinas Pendidikan menandatangani surat keterangan.", timing: "3–14 hari" },
      { title: "Terbit surat keterangan", description: "Surat keterangan diterbitkan dengan stempel satuan pendidikan dan stempel unit kerja dinas.", timing: "3–14 hari" },
    ],
    requirements: [
      { title: "Fotokopi ijazah asli (bila masih ada)", type: "document" },
      { title: "Pas foto 3×4", type: "document" },
      { title: "Cap jari pemohon", type: "document" },
      { title: "Surat pernyataan tanggung jawab mutlak (untuk pengganti ijazah hilang)", type: "document" },
      { title: "NISN dan nomor induk siswa", type: "eligibility" },
    ],
  },
];
