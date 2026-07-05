import { ArrowRight } from "lucide-react";

const variantClass = {
  primary:
    "bg-ink text-white shadow-soft hover:-translate-y-0.5 hover:bg-navy focus-visible:outline-gold",
  secondary:
    "border border-line bg-cloud text-ink shadow-soft hover:-translate-y-0.5 hover:border-gold/60 hover:bg-surface focus-visible:outline-gold",
  gold:
    "bg-gold text-white shadow-gold hover:-translate-y-0.5 hover:bg-[#9f7538] focus-visible:outline-gold",
  ghost:
    "text-ink hover:bg-gold-soft/30 focus-visible:outline-gold",
};

export default function CTAButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  icon = true,
  full = false,
  ariaLabel,
}) {
  const classes = [
    "inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-extrabold tracking-normal transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    variantClass[variant],
    full ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {icon ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} aria-label={ariaLabel}>
      {content}
    </button>
  );
}
