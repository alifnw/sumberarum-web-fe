import type { Metadata } from "next";
import { NewsView } from "@/components/public-page-views";

export const metadata: Metadata = {
  title: "Berita",
  description: "Berita dan pengumuman resmi Desa Sumberarum.",
};

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; search?: string }>;
}) {
  const query = await searchParams;
  return (
    <NewsView
      page={Math.max(1, Number(query.page) || 1)}
      search={query.search}
    />
  );
}
