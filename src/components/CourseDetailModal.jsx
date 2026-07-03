import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Sparkles, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { business } from "../data/siteData";
import CTAButton from "./CTAButton";
import { useEnquiry } from "./EnquiryContext";
import WhatsAppButton from "./WhatsAppButton";

function BulletList({ title, items }) {
  if (!items?.length) return null;

  return (
    <div className="rounded-lg border border-blue-100 bg-white p-4 shadow-soft">
      <h4 className="text-xs font-black uppercase tracking-[0.18em] text-electric">{title}</h4>
      <ul className="mt-4 grid gap-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm font-semibold leading-6 text-graphite">
            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CourseDetailModal({ course, onClose }) {
  const { openEnquiry } = useEnquiry();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [course?.id]);

  useEffect(() => {
    if (!course) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [course, onClose]);

  const selected = useMemo(() => {
    if (!course?.options?.length) return course;
    return course.options[activeIndex] || course.options[0];
  }, [course, activeIndex]);

  const selectedSubject = course?.options?.length ? selected?.label : course?.shortTitle || course?.title || "";

  return (
    <AnimatePresence>
      {course ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-navy/30 px-4 py-8 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-detail-title"
        >
          <motion.div
            className="w-full max-w-5xl overflow-hidden rounded-lg border border-white/80 bg-white shadow-premium"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.28 }}
          >
            <div className="relative overflow-hidden bg-light-orbit p-5 sm:p-7">
              <div className="absolute right-5 top-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 bg-white/80 text-navy shadow-soft transition hover:bg-cloud"
                  aria-label="Close course details"
                  title="Close"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="inline-flex items-center gap-2 rounded-lg border border-gold/20 bg-white/80 px-3 py-2 text-xs font-black uppercase tracking-[0.18em] text-gold shadow-soft">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {course.eyebrow}
              </div>
              <h2 id="course-detail-title" className="mt-4 max-w-3xl pr-12 text-balance text-3xl font-black leading-tight text-navy sm:text-4xl">
                {course.title}
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-graphite">
                {selected?.intro || course.description}
              </p>

              {course.options?.length ? (
                <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
                  {course.options.map((option, index) => (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={[
                        "h-11 shrink-0 rounded-lg px-4 text-sm font-black transition",
                        activeIndex === index
                          ? "bg-electric text-white shadow-glow"
                          : "border border-blue-100 bg-white/80 text-navy hover:bg-cloud",
                      ].join(" ")}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="grid gap-5">
                <div className="rounded-lg border border-blue-100 bg-pearl p-5">
                  <h3 className="text-xl font-black text-navy">Best for whom</h3>
                  <p className="mt-3 text-sm leading-7 text-graphite">{selected?.bestFor || course.bestFor}</p>
                </div>

                <div className="rounded-lg border border-blue-100 bg-white p-5 shadow-soft">
                  <h3 className="text-xl font-black text-navy">Teaching approach</h3>
                  <p className="mt-3 text-sm leading-7 text-graphite">{selected?.approach || course.approach}</p>
                  <p className="mt-4 rounded-lg border border-gold/20 bg-gold/10 px-4 py-3 text-sm font-bold leading-6 text-navy">
                    {course.notes}
                  </p>
                </div>
              </div>

              <div className="grid gap-5">
                <BulletList title="Subjects covered" items={selected?.subjects || course.subjects} />
                <BulletList title="Key benefits" items={selected?.benefits || course.benefits} />
              </div>
            </div>

            <div className="grid gap-3 border-t border-blue-100 bg-pearl p-5 sm:grid-cols-2 sm:p-7">
              <CTAButton
                onClick={() =>
                  openEnquiry({
                    course: course.title,
                    subject: selectedSubject,
                    message: `I want details about ${course.title}${selectedSubject ? ` - ${selectedSubject}` : ""}.`,
                  })
                }
                full
              >
                Book Free Counselling
              </CTAButton>
              <WhatsAppButton
                full
                form={{
                  course: course.title,
                  subject: selectedSubject,
                  message: `I want details about ${course.title}${selectedSubject ? ` - ${selectedSubject}` : ""}.`,
                }}
              >
                WhatsApp Enquiry
              </WhatsAppButton>
              <p className="sm:col-span-2 text-center text-xs font-bold leading-5 text-steel">
                {business.paymentNote} WhatsApp opens with this course already filled.
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
