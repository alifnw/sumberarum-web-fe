import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dukcapilServices } from "@/lib/services-data";
import { ServiceDetailView } from "@/components/public-page-views";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = dukcapilServices.find((s) => s.slug === slug);
  return { title: service?.name ?? "Detail Layanan" };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = dukcapilServices.find((s) => s.slug === slug);
  if (!service) notFound();
  return <ServiceDetailView slug={slug} />;
}
