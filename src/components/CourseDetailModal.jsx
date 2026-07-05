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
    <div className="rounded-[22px] border border-line bg-surface p-4 shadow-soft">
      <h4 className="text-xs font-extrabold uppercase tracking-[0.18em] text-gold">{title}</h4>
      <ul className="mt-4 grid gap-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm font-semibold leading-6 text-ink">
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
          className="fixed inset-0 z-50 grid items-end overflow-y-auto bg-ink/35 px-3 py-0 backdrop-blur-md sm:place-items-center sm:px-4 sm:py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-detail-title"
        >
          <motion.div
            className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-[30px] border border-line bg-cloud shadow-premium sm:rounded-[30px]"
            initial={{ opacity: 0, y: 34, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 34, scale: 0.98 }}
            transition={{ duration: 0.28 }}
          >
            <div className="relative overflow-hidden bg-light-orbit p-5 sm:p-7">
              <div className="absolute right-5 top-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-cloud/85 text-ink shadow-soft transition hover:bg-pearl"
                  aria-label="Close course details"
                  title="Close"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-gold-soft bg-cloud/80 px-3 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-gold shadow-soft">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {course.eyebrow}
              </div>
              <h2 id="course-detail-title" className="display-heading mt-4 max-w-3xl pr-12 text-balance text-3xl leading-tight sm:text-4xl">
                {course.title}
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-muted">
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
                        "h-11 shrink-0 rounded-full px-4 text-sm font-extrabold transition",
                        activeIndex === index
                          ? "bg-ink text-white shadow-soft"
                          : "border border-line bg-cloud/80 text-ink hover:bg-pearl",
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
                <div className="rounded-[22px] border border-line bg-pearl p-5">
                  <h3 className="font-display text-xl font-semibold text-ink">Best for whom</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{selected?.bestFor || course.bestFor}</p>
                </div>

                <div className="rounded-[22px] border border-line bg-surface p-5 shadow-soft">
                  <h3 className="font-display text-xl font-semibold text-ink">Teaching approach</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{selected?.approach || course.approach}</p>
                  <p className="mt-4 rounded-2xl border border-gold-soft bg-gold-soft/20 px-4 py-3 text-sm font-bold leading-6 text-ink">
                    {course.notes}
                  </p>
                </div>
              </div>

              <div className="grid gap-5">
                <BulletList title="Subjects covered" items={selected?.subjects || course.subjects} />
                <BulletList title="Key benefits" items={selected?.benefits || course.benefits} />
              </div>
            </div>

            <div className="grid gap-3 border-t border-line bg-pearl p-5 sm:grid-cols-2 sm:p-7">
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
              <p className="text-center text-xs font-bold leading-5 text-muted sm:col-span-2">
                {business.paymentNote} WhatsApp opens with this course already filled.
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
