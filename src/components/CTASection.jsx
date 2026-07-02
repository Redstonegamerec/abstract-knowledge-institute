import { business } from "../data/siteData";
import CTAButton from "./CTAButton";
import { useEnquiry } from "./EnquiryContext";
import WhatsAppButton from "./WhatsAppButton";

export default function CTASection({
  eyebrow = "Free counselling",
  title = "Not sure which course or subject support is right?",
  text = "Share the student's class, weak subjects and exam goals. The institute will guide you on the next best step.",
}) {
  const { openEnquiry } = useEnquiry();

  return (
    <div className="relative overflow-hidden rounded-lg border border-blue-100 bg-light-orbit p-6 shadow-premium sm:p-8 lg:p-10">
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-electric/40 to-transparent" aria-hidden="true" />
      <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-gold">{eyebrow}</p>
          <h2 className="mt-3 max-w-3xl text-balance text-3xl font-black leading-tight text-navy sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-graphite">{text}</p>
          <p className="mt-3 text-sm font-bold text-steel">Call: {business.phoneDisplay}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <CTAButton onClick={() => openEnquiry()}>Book Free Counselling</CTAButton>
          <WhatsAppButton form={{ message: "I want to book free counselling." }}>WhatsApp Now</WhatsAppButton>
        </div>
      </div>
    </div>
  );
}
