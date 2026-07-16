import type { Metadata } from "next";
import { ServicesView } from "@/components/public-page-views";

export const metadata: Metadata = {
  title: "Layanan",
  description: "Panduan layanan administrasi Desa Sumberarum.",
};

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const query = await searchParams;
  return <ServicesView search={query.search} />;
}
