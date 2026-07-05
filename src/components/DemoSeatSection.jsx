import { IndianRupee, ShieldCheck } from "lucide-react";
import { business } from "../data/siteData";
import CTAButton from "./CTAButton";
import { useEnquiry } from "./EnquiryContext";
import WhatsAppButton from "./WhatsAppButton";

export default function DemoSeatSection() {
  const { openEnquiry } = useEnquiry();
  const demoForm = {
    course: "Demo Seat",
    subject: "Demo class confirmation",
    message: `I want to book a demo seat for ${business.demoSeatFee}. I understand ${business.demoSeatNote}`,
  };

  return (
    <section className="section-pad">
      <div className="site-container">
        <div className="grid gap-6 rounded-[32px] border border-line bg-surface p-6 shadow-premium sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="eyebrow-line">Optional demo seat</p>
            <h2 className="display-heading mt-4 text-balance text-4xl leading-tight sm:text-5xl">
              Book a demo seat for {business.demoSeatFee}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              Reserve a demo interaction before joining regular classes. {business.demoSeatNote}
            </p>
          </div>

          <div className="rounded-[26px] border border-gold-soft bg-light-orbit p-5">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-white shadow-gold">
                <IndianRupee className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold text-ink">Clear payment wording</h3>
                <p className="mt-2 text-sm font-semibold leading-7 text-muted">
                  The {business.demoSeatFee} amount confirms only the demo seat. Course fees, batch timing and payment method are discussed separately after counselling.
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <CTAButton onClick={() => openEnquiry(demoForm)} variant="gold" full>
                Book Demo Seat
              </CTAButton>
              <WhatsAppButton form={demoForm} full>
                WhatsApp for Demo
              </WhatsAppButton>
            </div>
            <p className="mt-4 flex items-start gap-2 text-xs font-bold leading-5 text-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
              {business.paymentNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
