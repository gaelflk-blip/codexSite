import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { FadeIn } from "@/app/components/fade-in";
import { SectionTitle } from "@/app/components/section-title";
import { Button } from "@/components/ui/button";
import { marketSchedule } from "@/content/site";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-24 px-4 pb-24 pt-10 md:px-6 md:pt-16">
      <section className="grid items-center gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-7 md:grid-cols-2 md:p-10">
        <FadeIn>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--brand)]/30 bg-[var(--brand)]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
            <Sparkles className="h-3.5 w-3.5" /> Street food premium à Bruxelles
          </p>
          <h1 className="text-4xl font-black leading-tight md:text-6xl">L’âme mexicaine, l’énergie urbaine.</h1>
          <p className="mt-5 max-w-xl text-lg text-[var(--muted)]">
            Acatacos propose une cuisine artisanale et généreuse, pensée pour les marchés bruxellois et vos événements privés.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/menu">Découvrir le menu</Link></Button>
            <Button asChild variant="ghost" size="lg"><Link href="/traiteur">Demande traiteur <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div className="rounded-2xl border border-white/10 bg-[#14120f] p-6">
            <p className="text-sm text-[var(--muted)]">Offre signature</p>
            <p className="mt-2 text-3xl font-black">4 tacos à partir de 14€</p>
            <p className="mt-3 text-sm text-[var(--muted)]">Recettes saisonnières, viandes marinées et options végétariennes.</p>
            <div className="mt-8 grid gap-3 text-sm">
              <div className="rounded-xl border border-white/10 p-3">Tortillas maison chaque semaine</div>
              <div className="rounded-xl border border-white/10 p-3">Produits frais et sourcing local</div>
              <div className="rounded-xl border border-white/10 p-3">Expérience 7+ ans sur les marchés</div>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="space-y-8">
        <SectionTitle
          label="Marchés"
          title="Retrouvez Acatacos toute la semaine"
          description="Notre présence locale est notre force : proximité, régularité et cuisine minute."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {marketSchedule.map((entry, index) => (
            <FadeIn delay={index * 0.1} key={entry.day}>
              <article className="rounded-2xl border border-white/10 bg-[#14120f] p-5">
                <p className="text-sm uppercase tracking-widest text-[var(--brand)]">{entry.day}</p>
                <h3 className="mt-3 text-xl font-bold">{entry.place.replace(",", " ·")}</h3>
                <p className="mt-2 text-[var(--muted)]">{entry.time}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
