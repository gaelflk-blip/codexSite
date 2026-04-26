import type { Metadata } from "next";

import { SectionTitle } from "@/app/components/section-title";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez Acatacos pour toute demande de prestation ou information.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-14 md:px-6">
      <SectionTitle
        label="Contact"
        title="Parlons de votre prochaine expérience Acatacos"
        description="Pour une réservation, une demande traiteur ou une collaboration, écrivez-nous directement."
      />
      <div className="grid gap-4 text-sm md:grid-cols-3">
        <a className="rounded-2xl border border-white/10 bg-[#14120f] p-5" href={`tel:${siteConfig.phone}`}>
          <p className="text-[var(--muted)]">Téléphone</p>
          <p className="mt-2 text-lg font-bold">{siteConfig.phone}</p>
        </a>
        <a className="rounded-2xl border border-white/10 bg-[#14120f] p-5" href={`mailto:${siteConfig.email}`}>
          <p className="text-[var(--muted)]">Email</p>
          <p className="mt-2 text-lg font-bold">{siteConfig.email}</p>
        </a>
        <a className="rounded-2xl border border-white/10 bg-[#14120f] p-5" href={siteConfig.instagram} target="_blank" rel="noreferrer">
          <p className="text-[var(--muted)]">Instagram</p>
          <p className="mt-2 text-lg font-bold">@acatacos</p>
        </a>
      </div>
    </div>
  );
}
