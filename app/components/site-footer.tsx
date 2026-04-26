import Link from "next/link";

import { Logo } from "@/app/components/logo";
import { siteConfig } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0c0b09]">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-sm text-sm text-[var(--muted)]">
            Tacos artisanaux, tortillas maison et service traiteur premium pour vos événements à Bruxelles.
          </p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-white/80">Navigation</h3>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li><Link href="/menu">Menu</Link></li>
            <li><Link href="/ou-nous-trouver">Où nous trouver</Link></li>
            <li><Link href="/traiteur">Traiteur</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-white/80">Contact</h3>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li><a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a></li>
            <li><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            <li>
              <a href={siteConfig.instagram} target="_blank" rel="noreferrer">Instagram</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
