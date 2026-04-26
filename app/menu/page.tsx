import type { Metadata } from "next";

import { SectionTitle } from "@/app/components/section-title";
import { menuSections } from "@/content/site";

export const metadata: Metadata = {
  title: "Menu",
  description: "Menu Acatacos : tacos, quesadillas et boissons artisanales.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-14 md:px-6">
      <SectionTitle
        label="Menu"
        title="Des recettes franches, généreuses et maîtrisées"
        description="Une carte courte, exigeante, adaptée au rythme des marchés et de vos événements."
      />
      <p className="inline-flex rounded-full border border-[var(--brand)]/30 bg-[var(--brand)]/10 px-4 py-2 text-sm font-semibold text-[var(--brand)]">
        4 tacos à partir de 14€
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        {menuSections.map((section) => (
          <section key={section.title} className="rounded-2xl border border-white/10 bg-[#14120f] p-5">
            <h2 className="text-2xl font-extrabold">{section.title}</h2>
            <ul className="mt-4 space-y-2 text-[var(--muted)]">
              {section.items.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
