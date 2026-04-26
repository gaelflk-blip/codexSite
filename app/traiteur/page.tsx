import type { Metadata } from "next";
import Link from "next/link";

import { SectionTitle } from "@/app/components/section-title";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Traiteur",
  description: "Service traiteur Acatacos pour événements privés, entreprises et prestations sur mesure.",
};

export default function CateringPage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-10 px-4 py-14 md:px-6">
      <SectionTitle
        label="Traiteur"
        title="Une expérience food premium pour vos événements"
        description="Mariages, événements privés, lancements de marque, team events : nous créons une offre sur mesure selon votre format et vos besoins."
      />
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1a1610] to-[#11100d] p-8">
        <ul className="grid gap-3 text-[var(--muted)] md:grid-cols-2">
          <li>• Production artisanale et organisation fiable</li>
          <li>• Menu adaptable à vos contraintes alimentaires</li>
          <li>• Service professionnel, rapide et chaleureux</li>
          <li>• Accompagnement personnalisé avant l’événement</li>
        </ul>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/contact">Demander une offre</Link>
          </Button>
          <Button asChild variant="ghost" size="lg">
            <a href={`tel:${siteConfig.phone}`}>Appeler maintenant</a>
          </Button>
        </div>
      </div>
    </div>
  );
}
