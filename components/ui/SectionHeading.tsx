type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false
}: SectionHeadingProps) {
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
      ) : null}
      <h2 className="font-[var(--font-display)] text-3xl font-semibold text-espresso sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-relaxed text-cocoa/85">{description}</p> : null}
    </div>
  );
}


