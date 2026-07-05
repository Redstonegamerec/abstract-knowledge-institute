import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { business } from "../data/siteData";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { useEnquiry } from "./EnquiryContext";

export default function MobileCTA() {
  const { openEnquiry } = useEnquiry();
  const whatsappUrl = buildWhatsAppUrl({
    message: "I want to book free counselling for Abstract Knowledge Institute.",
  });

  return (
    <div className="fixed inset-x-3 bottom-3 z-40 rounded-2xl border border-line bg-cloud/95 p-2 shadow-premium backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:${business.tel}`}
          className="flex h-14 flex-col items-center justify-center gap-1 rounded-xl border border-line bg-surface text-xs font-extrabold text-ink"
          aria-label={`Call ${business.name}`}
        >
          <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
          Call
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex h-14 flex-col items-center justify-center gap-1 rounded-xl bg-mint text-xs font-extrabold text-white shadow-soft"
          aria-label={`WhatsApp ${business.name}`}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openEnquiry()}
          className="flex h-14 flex-col items-center justify-center gap-1 rounded-xl bg-ink text-xs font-extrabold text-white shadow-soft"
          aria-label="Book free counselling"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          Book
        </button>
      </div>
    </div>
  );
}
