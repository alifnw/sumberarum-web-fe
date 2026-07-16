import type { Metadata } from "next";
import { VillageMapView } from "@/components/public-page-views";

export const metadata: Metadata = {
  title: "Peta Desa",
  description: "Gambaran wilayah dan dusun di Desa Sumberarum.",
};

export default function VillageMapPage() {
  return <VillageMapView />;
}
