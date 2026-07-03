import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { emptyEnquiry, openWhatsApp } from "../utils/whatsapp";
import CTAButton from "./CTAButton";

const fields = [
  { name: "name", label: "Student Name", placeholder: "Enter student name", required: true },
  { name: "phone", label: "Phone Number", placeholder: "Enter phone number", required: true, inputMode: "tel" },
  { name: "course", label: "Class / Course", placeholder: "Example: Class 10, 11th PCM, CUET, B.Com", required: true },
  { name: "subject", label: "Subject / Stream", placeholder: "Example: Maths, PCMB, Commerce, Accounts" },
  { name: "time", label: "Preferred Contact Time", placeholder: "Example: 12 PM to 2 PM" },
];

export default function EnquiryModal({ open, onClose, initialValues = emptyEnquiry }) {
  const [form, setForm] = useState({ ...emptyEnquiry, ...initialValues });

  useEffect(() => {
    if (open) setForm({ ...emptyEnquiry, ...initialValues });
  }, [open, initialValues]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const updateField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    openWhatsApp(form);
    onClose();
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-navy/28 px-4 py-8 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <motion.div
            className="w-full max-w-2xl overflow-hidden rounded-lg border border-white/80 bg-white shadow-premium"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.28 }}
          >
            <div className="relative border-b border-blue-100 bg-light-orbit p-5 sm:p-6">
              <div className="absolute right-5 top-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white/80 text-navy shadow-soft transition hover:bg-cloud"
                  aria-label="Close enquiry form"
                  title="Close"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-gold">Free counselling</p>
              <h2 id="enquiry-modal-title" className="mt-2 pr-12 text-2xl font-black text-navy">
                Book a guidance call
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-steel">
                Fill this once and WhatsApp opens with your details ready to send. Online fees payment is accepted after counselling.
              </p>
            </div>

            <form onSubmit={submitForm} className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
              {fields.map((field) => (
                <label key={field.name} className="grid gap-2 text-sm font-black text-navy">
                  {field.label}
                  <input
                    required={field.required}
                    inputMode={field.inputMode}
                    value={form[field.name]}
                    onChange={(event) => updateField(field.name, event.target.value)}
                    placeholder={field.placeholder}
                    className="h-12 rounded-lg border border-blue-100 bg-pearl px-4 text-sm font-semibold text-navy outline-none transition placeholder:text-steel/70 focus:border-electric/70 focus:bg-white focus:ring-4 focus:ring-electric/10"
                  />
                </label>
              ))}

              <label className="grid gap-2 text-sm font-black text-navy sm:col-span-2">
                Message
                <textarea
                  value={form.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  placeholder="Tell us about current class, school exams or weak subjects"
                  rows="4"
                  className="resize-none rounded-lg border border-blue-100 bg-pearl px-4 py-3 text-sm font-semibold text-navy outline-none transition placeholder:text-steel/70 focus:border-electric/70 focus:bg-white focus:ring-4 focus:ring-electric/10"
                />
              </label>

              <div className="sm:col-span-2">
                <CTAButton type="submit" full>
                  Send Details on WhatsApp
                </CTAButton>
                <p className="mt-3 text-center text-xs leading-5 text-steel">
                  WhatsApp-only enquiry. Online fees payment is accepted separately after confirmation.
                </p>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
