import type { Metadata } from "next";
import { ContactView } from "@/components/public-page-views";

export const metadata: Metadata = {
  title: "Hubungi Desa",
  description: "Kontak dan kanal aspirasi umum Desa Sumberarum.",
};

export default function ContactPage() {
  return <ContactView />;
}
