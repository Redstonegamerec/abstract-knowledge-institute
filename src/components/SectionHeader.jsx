export default function SectionHeader({ eyebrow, title, text, align = "left", className = "" }) {
  const alignment = align === "center" ? "mx-auto text-center" : "";

  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-gold">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="display-heading text-balance text-3xl leading-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-pretty text-base leading-8 text-muted sm:text-lg">{text}</p> : null}
    </div>
  );
}
