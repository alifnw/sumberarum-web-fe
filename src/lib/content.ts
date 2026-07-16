import type { Service } from "@/lib/types";

export const villageProfile = {
  name: "Desa Sumberarum",
  district: "Kecamatan Wates, Kabupaten Blitar",
  history:
    "Wilayah yang dahulu dikenal sebagai Dukuh Pandan Arum ini berkaitan dengan kisah Iman Aruman dan Binangun. Pada 1890, Djoyo Sumito (juga ditulis Djoyo Suminto pada bagian lain dokumen) mengusulkan pembentukan desa dan kemudian menjadi kepala desa pertama.",
  geography:
    "Desa Sumberarum terdiri atas dua dusun: Sumberarum (RW 01, enam RT) dan Bulurejo (RW 02, empat RT), dengan ketinggian sekitar 387,60 meter di atas permukaan laut.",
  borders: [
    ["Barat", "Sumberkembar dan Binangun"],
    ["Timur", "Mojorejo dan Wates"],
    ["Selatan", "Tulungrejo dan Wates"],
    ["Utara", "Binangun"],
  ],
  vision:
    "Terwujudnya Desa Sumberarum yang mandiri, mampu dalam pengelolaan potensi desa dan pembangunan berkelanjutan untuk mewujudkan masyarakat yang sejahtera, berbudaya, maju, dan peduli terhadap lingkungan.",
  missions: [
    "Mewujudkan tata kelola pemerintahan desa yang baik dan transparan.",
    "Meningkatkan kualitas sumber daya manusia masyarakat.",
    "Mendorong partisipasi masyarakat yang inklusif dalam pembangunan.",
    "Mengembangkan pemanfaatan teknologi informasi.",
    "Meningkatkan kualitas dan pemerataan infrastruktur desa.",
    "Mengelola potensi desa secara bertanggung jawab.",
    "Melestarikan budaya dan kearifan lokal.",
    "Menjaga kualitas lingkungan permukiman.",
    "Meningkatkan kualitas dan kesadaran kesehatan.",
    "Menguatkan perekonomian dan kesejahteraan masyarakat.",
  ],
};

export const fallbackServices: Service[] = [
  {
    name: "Administrasi Kependudukan",
    slug: "administrasi-kependudukan",
    summary:
      "Informasi pengantar dan formulir administrasi kependudukan bagi warga.",
    icon: "users",
  },
  {
    name: "Surat Keterangan",
    slug: "surat-keterangan",
    summary:
      "Panduan pengajuan berbagai surat keterangan yang diterbitkan desa.",
    icon: "file",
  },
  {
    name: "Kelahiran dan Kematian",
    slug: "kelahiran-dan-kematian",
    summary:
      "Informasi dokumen pendukung untuk pencatatan kelahiran dan kematian.",
    icon: "heart",
  },
  {
    name: "Perpindahan Penduduk",
    slug: "perpindahan-penduduk",
    summary:
      "Panduan awal bagi warga yang akan mengurus perpindahan atau kedatangan.",
    icon: "map",
  },
  {
    name: "Bantuan Hukum",
    slug: "bantuan-hukum",
    summary:
      "Informasi dan rujukan awal melalui Pos Bantuan Hukum Desa.",
    icon: "shield",
  },
  {
    name: "Unduhan Formulir",
    slug: "unduhan-formulir",
    summary:
      "Kumpulan formulir kosong dengan catatan untuk selalu memverifikasi versi terbaru.",
    icon: "download",
  },
];

export const apbdesPlan2026 = {
  revenue: 1_295_955_991.59,
  spending: 1_316_325_230.17,
  financing: 20_369_238.58,
  categories: [
    ["Penyelenggaraan pemerintahan", 664_995_509.17, "#006038"],
    ["Pelaksanaan pembangunan", 325_370_000, "#1f7a4d"],
    ["Pembinaan kemasyarakatan", 103_589_721, "#435f89"],
    ["Pemberdayaan masyarakat", 219_815_000, "#83c46f"],
    ["Penanggulangan bencana dan kebutuhan mendesak", 2_555_000, "#c8d6cc"],
  ] as Array<[string, number, string]>,
};
