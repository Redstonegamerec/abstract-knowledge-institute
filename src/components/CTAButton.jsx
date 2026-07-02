import { ArrowRight } from "lucide-react";

const variantClass = {
  primary:
    "bg-electric text-white shadow-glow hover:-translate-y-0.5 hover:bg-navy focus-visible:outline-electric",
  secondary:
    "border border-blue-200 bg-white text-navy shadow-soft hover:-translate-y-0.5 hover:border-electric/50 hover:bg-cloud focus-visible:outline-electric",
  gold:
    "bg-gold text-white shadow-gold hover:-translate-y-0.5 hover:bg-[#c58714] focus-visible:outline-gold",
  ghost:
    "text-navy hover:bg-blue-50 focus-visible:outline-electric",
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
    "inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-black tracking-normal transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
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
