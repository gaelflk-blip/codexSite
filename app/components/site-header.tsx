import Link from "next/link";
import { PhoneCall } from "lucide-react";

import { Logo } from "@/app/components/logo";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site";

const links = [
  { href: "/menu", label: "Menu" },
  { href: "/ou-nous-trouver", label: "Où nous trouver" },
  { href: "/traiteur", label: "Traiteur" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0f0e0c]/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-[var(--muted)] transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <Button asChild size="default" className="hidden md:inline-flex">
          <a href={`tel:${siteConfig.phone}`}>
            <PhoneCall className="mr-2 h-4 w-4" /> Réserver
          </a>
        </Button>
      </div>
    </header>
  );
}
