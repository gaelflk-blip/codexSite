interface SectionTitleProps {
  label: string;
  title: string;
  description?: string;
}

export function SectionTitle({ label, title, description }: SectionTitleProps) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--brand)]">{label}</p>
      <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">{title}</h2>
      {description ? <p className="max-w-2xl text-[var(--muted)]">{description}</p> : null}
    </div>
  );
}
