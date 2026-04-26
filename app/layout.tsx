import type { Metadata } from "next";

import "@/app/globals.css";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://acatacos.be"),
  title: {
    default: `${siteConfig.name} · Street food mexicaine à Bruxelles`,
    template: `%s · ${siteConfig.name}`,
  },
  description:
    "Acatacos, street food mexicaine premium à Bruxelles. Tacos artisanaux, marchés locaux et service traiteur sur mesure.",
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: "https://acatacos.be",
    siteName: siteConfig.name,
    locale: "fr_BE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
