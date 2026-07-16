import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/public-page-views";
import { publicApi } from "@/lib/api";

export const metadata: Metadata = {
  title: "Berita Desa",
};

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await publicApi.article(slug);
  if (result.failure === "not_found") notFound();
  return <ArticleView slug={slug} />;
}
