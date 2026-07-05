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
        "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-mint/25 bg-mint px-5 text-sm font-extrabold text-white shadow-soft transition duration-300 hover:-translate-y-0.5 hover:bg-[#3d6a53]",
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
