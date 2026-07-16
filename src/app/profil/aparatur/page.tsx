import type { Metadata } from "next";
import { OfficialsView } from "@/components/public-page-views";

export const metadata: Metadata = {
  title: "Aparatur Desa",
  description: "Struktur Pemerintah Desa Sumberarum.",
};

export default function OfficialsPage() {
  return <OfficialsView />;
}
