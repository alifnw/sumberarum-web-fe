import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/public-page-views";
import { publicApi } from "@/lib/api";

export const metadata: Metadata = {
  title: "Detail Layanan",
};

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await publicApi.service(slug);
  if (result.failure === "not_found") notFound();
  return <ServiceDetailView slug={slug} />;
}
