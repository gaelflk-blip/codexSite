import type { Metadata } from "next";

import { SectionTitle } from "@/app/components/section-title";
import { marketSchedule } from "@/content/site";

export const metadata: Metadata = {
  title: "Où nous trouver",
  description: "Retrouvez Acatacos à Saint-Gilles, Ixelles et Schaerbeek.",
};

export default function LocationPage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-10 px-4 py-14 md:px-6">
      <SectionTitle
        label="Où nous trouver"
        title="Votre rendez-vous street food à Bruxelles"
        description="Présents chaque semaine avec la même exigence de qualité et de service."
      />
      <div className="space-y-4">
        {marketSchedule.map((entry) => (
          <article key={entry.day} className="rounded-2xl border border-white/10 bg-[#14120f] p-5 md:flex md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-bold">{entry.day}</h2>
              <p className="text-[var(--muted)]">{entry.place}</p>
            </div>
            <p className="mt-2 font-semibold text-[var(--brand)] md:mt-0">{entry.time}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
