import type { Metadata } from "next";
import { UmkmView } from "@/components/public-page-views";

export const metadata: Metadata = {
  title: "UMKM",
  description: "Profil usaha dan produk lokal Desa Sumberarum.",
};

export default async function UmkmPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; search?: string }>;
}) {
  const query = await searchParams;
  return (
    <UmkmView
      page={Math.max(1, Number(query.page) || 1)}
      search={query.search}
    />
  );
}
