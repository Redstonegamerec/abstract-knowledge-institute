import { useState } from "react";
import { emptyEnquiry, openWhatsApp } from "../utils/whatsapp";
import CTAButton from "./CTAButton";

const inputClass =
  "h-12 rounded-2xl border border-line bg-pearl px-4 text-sm font-semibold text-ink outline-none transition placeholder:text-muted/70 focus:border-gold/70 focus:bg-surface focus:ring-4 focus:ring-gold/10";

export default function ContactForm() {
  const [form, setForm] = useState(emptyEnquiry);

  const updateField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    openWhatsApp(form);
  };

  return (
    <form onSubmit={submitForm} className="grid gap-4 rounded-[28px] border border-line bg-cloud p-5 shadow-premium sm:grid-cols-2 sm:p-6">
      <label className="grid gap-2 text-sm font-extrabold text-ink">
        Student Name
        <input
          required
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          placeholder="Enter student name"
          className={inputClass}
        />
      </label>
      <label className="grid gap-2 text-sm font-extrabold text-ink">
        Phone Number
        <input
          required
          inputMode="tel"
          value={form.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          placeholder="Enter phone number"
          className={inputClass}
        />
      </label>
      <label className="grid gap-2 text-sm font-extrabold text-ink">
        Class / Course
        <input
          required
          value={form.course}
          onChange={(event) => updateField("course", event.target.value)}
          placeholder="Example: Class 10, 11th PCM, CUET"
          className={inputClass}
        />
      </label>
      <label className="grid gap-2 text-sm font-extrabold text-ink">
        Subject / Stream
        <input
          value={form.subject}
          onChange={(event) => updateField("subject", event.target.value)}
          placeholder="Example: Maths, PCM, Commerce"
          className={inputClass}
        />
      </label>
      <label className="grid gap-2 text-sm font-extrabold text-ink">
        Preferred Contact Time
        <input
          value={form.time}
          onChange={(event) => updateField("time", event.target.value)}
          placeholder="Example: 1 PM"
          className={inputClass}
        />
      </label>
      <label className="grid gap-2 text-sm font-extrabold text-ink sm:col-span-2">
        Message
        <textarea
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          placeholder="Tell us what kind of support you need"
          rows="4"
          className="resize-none rounded-2xl border border-line bg-pearl px-4 py-3 text-sm font-semibold text-ink outline-none transition placeholder:text-muted/70 focus:border-gold/70 focus:bg-surface focus:ring-4 focus:ring-gold/10"
        />
      </label>
      <div className="sm:col-span-2">
        <CTAButton type="submit" full>
          Send Enquiry on WhatsApp
        </CTAButton>
      </div>
    </form>
  );
}
