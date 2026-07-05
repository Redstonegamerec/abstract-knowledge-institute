import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl({ message: "I want to book counselling at Abstract Knowledge Institute." })}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 hidden h-14 items-center gap-3 rounded-full border border-line bg-cloud px-5 text-sm font-extrabold text-ink shadow-premium transition hover:-translate-y-1 hover:border-gold/60 lg:inline-flex"
      aria-label="WhatsApp Abstract Knowledge Institute"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint text-white">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </span>
      WhatsApp Counselling
    </a>
  );
}
