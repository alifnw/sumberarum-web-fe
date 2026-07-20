import { dukcapilServices } from "@/lib/services-data";

export type NavItem = {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
};

export const publicNavigation: NavItem[] = [
  { href: "/", label: "Beranda" },
  {
    href: "/profil",
    label: "Profil",
    children: [
      { href: "/profil", label: "Profil Desa" },
      { href: "/profil/aparatur", label: "Aparatur Desa" },
    ],
  },
  {
    href: "/layanan",
    label: "Layanan",
    children: dukcapilServices.map((s) => ({
      href: `/layanan/${s.slug}`,
      label: s.name,
    })),
  },
  {
    href: "/kelembagaan",
    label: "Kelembagaan",
    children: [
      { href: "/kelembagaan", label: "Semua Lembaga" },
    ],
  },
  { href: "/berita", label: "Berita" },
  { href: "/umkm", label: "UMKM" },
  {
    href: "/transparansi",
    label: "Transparansi",
    children: [
      { href: "/transparansi#anggaran", label: "Anggaran" },
      { href: "/transparansi#proyek", label: "Proyek" },
      { href: "/transparansi#dokumen", label: "Dokumen" },
    ],
  },
];
