import type { Metadata } from "next";
import "./globals.css";

const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "Desa Sumberarum",
    template: "%s | Desa Sumberarum",
  },
  description:
    "Portal informasi, layanan publik, transparansi, dan potensi Desa Sumberarum.",
  robots: {
    index: allowIndexing,
    follow: allowIndexing,
  },
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="id"
    >
      <body>{children}</body>
    </html>
  );
}
