/**
 * The eyebrow + serif heading pair used at the top of /projects and /skills.
 * Keeps both pages typographically identical without duplicating classes.
 */
export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mb-16">
      <p className="mb-3 font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
        {eyebrow}
      </p>

      <h1 className="mb-4 font-serif text-[clamp(34px,5vw,48px)] leading-tight font-normal">
        {title}
      </h1>

      {intro ? (
        <p className="max-w-[56ch] text-[15px] text-muted">{intro}</p>
      ) : null}
    </div>
  );
}
