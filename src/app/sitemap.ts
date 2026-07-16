import type { MetadataRoute } from "next";

const routes = [
  "",
  "/profil",
  "/profil/aparatur",
  "/layanan",
  "/kelembagaan",
  "/berita",
  "/umkm",
  "/transparansi",
  "/peta-desa",
  "/pengaduan",
  "/privasi",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
