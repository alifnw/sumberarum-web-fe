import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InstitutionDetailView } from "@/components/public-page-views";
import { publicApi } from "@/lib/api";

export const metadata: Metadata = {
  title: "Detail Kelembagaan",
};

export default async function InstitutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await publicApi.institution(slug);
  if (result.failure === "not_found") notFound();
  return <InstitutionDetailView slug={slug} />;
}
