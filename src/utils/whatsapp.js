import { business } from "../data/siteData.js";

export const emptyEnquiry = {
  name: "",
  phone: "",
  course: "",
  subject: "",
  time: "",
  message: "",
};

export function buildWhatsAppUrl(form) {
  const lines = [
    "Hello Abstract Knowledge Institute, I want to book free counselling.",
    "",
    `Student Name: ${form.name || "-"}`,
    `Phone Number: ${form.phone || "-"}`,
    `Class/Course: ${form.course || "-"}`,
    `Subject/Stream: ${form.subject || "-"}`,
    `Preferred Contact Time: ${form.time || "-"}`,
    `Message: ${form.message || "-"}`,
  ];

  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function openWhatsApp(form) {
  window.open(buildWhatsAppUrl(form), "_blank", "noopener,noreferrer");
}
