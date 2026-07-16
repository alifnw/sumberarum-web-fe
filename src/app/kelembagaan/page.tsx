import type { Metadata } from "next";
import { InstitutionsView } from "@/components/public-page-views";

export const metadata: Metadata = {
  title: "Kelembagaan",
  description: "Informasi lembaga kemasyarakatan dan badan Desa Sumberarum.",
};

export default function InstitutionsPage() {
  return <InstitutionsView />;
}
