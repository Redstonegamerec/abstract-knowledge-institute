import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, emptyEnquiry } from "../utils/whatsapp.js";

export default function WhatsAppButton({
  children = "WhatsApp Enquiry",
  form = emptyEnquiry,
  className = "",
  full = false,
}) {
  return (
    <a
      href={buildWhatsAppUrl({ ...emptyEnquiry, ...form })}
      target="_blank"
      rel="noreferrer"
      className={[
        "inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-mint/30 bg-mint px-5 text-sm font-black text-white shadow-soft transition duration-300 hover:-translate-y-0.5 hover:bg-[#10835f]",
        full ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span>{children}</span>
    </a>
  );
}
