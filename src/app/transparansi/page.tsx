import type { Metadata } from "next";
import { TransparencyView } from "@/components/public-page-views";

export const metadata: Metadata = {
  title: "Transparansi",
  description: "Rencana anggaran dan dokumen publik Desa Sumberarum.",
};

export default function TransparencyPage() {
  return <TransparencyView />;
}
