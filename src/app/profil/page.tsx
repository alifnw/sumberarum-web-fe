import type { Metadata } from "next";
import { ProfileView } from "@/components/public-page-views";

export const metadata: Metadata = {
  title: "Profil Desa",
  description: "Sejarah, visi, misi, dan kondisi wilayah Desa Sumberarum.",
};

export default function ProfilePage() {
  return <ProfileView />;
}
