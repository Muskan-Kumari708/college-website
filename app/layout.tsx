import type { Metadata } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/seo";
import JsonLd from "@/components/JsonLd"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.name,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description:
    "Official website of Maharani Punam Sahi B.Ed College, Hathwa, Gopalganj, Bihar.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-white font-sans antialiased">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}