import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UmkmDetailView } from "@/components/public-page-views";
import { publicApi } from "@/lib/api";

export const metadata: Metadata = {
  title: "Profil UMKM",
};

export default async function UmkmDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await publicApi.umkm(slug);
  if (result.failure === "not_found") notFound();
  return <UmkmDetailView slug={slug} />;
}
