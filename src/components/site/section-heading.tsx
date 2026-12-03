interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  /** Set when the section has a dark background. */
  dark?: boolean;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        // Gold eyebrow text only on dark backgrounds; navy on light ones for contrast.
        <p className={`eyebrow kicker ${dark ? "text-accent" : "text-navy-600"}`}>{eyebrow}</p>
      )}
      <h2
        id={id}
        className={`h-display mt-4 text-4xl text-balance sm:text-5xl ${
          dark ? "text-white" : "text-navy-950"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 max-w-2xl text-lg leading-relaxed ${centered ? "mx-auto" : ""} ${
            dark ? "text-mist" : "text-slate-600"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
