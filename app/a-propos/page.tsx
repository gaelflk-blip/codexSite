import type { Metadata } from "next";

import { SectionTitle } from "@/app/components/section-title";

export const metadata: Metadata = {
  title: "À propos",
  description: "L'histoire d'Acatacos : 7 à 8 ans d'expérience street food à Bruxelles.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-14 md:px-6">
      <SectionTitle
        label="À propos"
        title="L’artisanat de rue, perfectionné depuis 7 à 8 ans"
        description="Acatacos s’est construit autour d’une clientèle fidèle qui revient pour une promesse simple : authenticité, constance et générosité."
      />
      <div className="space-y-5 text-[var(--muted)]">
        <p>
          Notre savoir-faire repose sur des tortillas maison, des marinades préparées avec précision et une cuisson minute qui respecte le produit.
        </p>
        <p>
          Nous ne suivons pas les effets de mode : nous développons une signature culinaire moderne, urbaine et chaleureuse, pensée pour durer.
        </p>
      </div>
    </div>
  );
}
