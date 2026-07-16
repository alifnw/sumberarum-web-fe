import type { Official, Service } from "@/lib/types";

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

export const fallbackOfficials: Official[] = [
  {
    id: 1,
    name: "Agus Widodo",
    position: "Kepala Desa",
    level: 0,
    sort_order: 1,
  },
  {
    id: 2,
    parent_id: 1,
    name: "Rantana Hergyanti",
    position: "Sekretaris Desa",
    level: 1,
    sort_order: 2,
  },
  {
    id: 3,
    parent_id: 2,
    name: "Reza Sopya Aprodita",
    position: "Kaur Umum dan Tata Usaha",
    level: 2,
    sort_order: 3,
  },
  {
    id: 4,
    parent_id: 2,
    name: "Iman Dumadi",
    position: "Kaur Keuangan",
    level: 2,
    sort_order: 4,
  },
  {
    id: 5,
    parent_id: 2,
    name: "Anton Nugroho",
    position: "Kaur Perencanaan",
    level: 2,
    sort_order: 5,
  },
  {
    id: 6,
    parent_id: 1,
    name: "Sugeng Hariyanto",
    position: "Kasi Pemerintahan",
    level: 1,
    sort_order: 6,
  },
  {
    id: 7,
    parent_id: 1,
    name: "Suyani",
    position: "Kasi Kesejahteraan",
    level: 1,
    sort_order: 7,
  },
  {
    id: 8,
    parent_id: 1,
    name: "Dwi Wijianto",
    position: "Kasi Pelayanan",
    level: 1,
    sort_order: 8,
  },
  {
    id: 9,
    parent_id: 1,
    name: "Suwarno",
    position: "Kadus Sumberarum",
    unit: "Pelaksana Kewilayahan",
    level: 2,
    sort_order: 9,
  },
  {
    id: 10,
    parent_id: 1,
    name: "Suraji",
    position: "Kadus Bulurejo",
    unit: "Pelaksana Kewilayahan",
    level: 2,
    sort_order: 10,
  },
  {
    id: 11,
    parent_id: 2,
    name: "Dias Afrul Nanda Dela",
    position: "Staf Desa",
    level: 2,
    sort_order: 11,
  },
];

export const bpdMembers = [
  { name: "Joko Susilo", position: "Ketua" },
  { name: "Jemangin", position: "Wakil Ketua" },
  { name: "Aris Purwantiningsih", position: "Sekretaris" },
  { name: "Mohadi Cahyono", position: "Anggota" },
  { name: "Eko Aribowo", position: "Anggota" },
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
