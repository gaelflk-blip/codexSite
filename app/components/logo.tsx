import Link from "next/link";

import { siteConfig } from "@/content/site";

export function Logo() {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label={`${siteConfig.name} accueil`}>
      <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-gradient-to-br from-[var(--brand)] to-[var(--brand-dark)] text-lg font-black text-[#1f1006]">
        A
      </span>
      <div>
        <p className="text-base font-extrabold uppercase tracking-[0.2em]">{siteConfig.name}</p>
        <p className="text-xs text-[var(--muted)] transition-colors group-hover:text-[var(--foreground)]">
          {siteConfig.baseline}
        </p>
      </div>
    </Link>
  );
}
