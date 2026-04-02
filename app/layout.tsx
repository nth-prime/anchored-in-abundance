import type { Metadata } from "next";
import "./globals.css";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export const metadata: Metadata = {
  metadataBase: new URL("https://anchoredinabundance.org"),
  title: {
    default: "Anchored in Abundance",
    template: "%s | Anchored in Abundance",
  },
  description:
    "A gentle, faith-centered space for healing, identity, and purpose.",
  openGraph: {
    title: "Anchored in Abundance",
    description:
      "A gentle, faith-centered space for healing, identity, and purpose.",
    url: "https://anchoredinabundance.org",
    siteName: "Anchored in Abundance",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full bg-[var(--color-background)] text-[var(--color-text-primary)]">
        <div className="relative flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
