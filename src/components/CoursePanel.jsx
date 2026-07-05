import { ArrowUpRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export default function CoursePanel({ course, index, onOpen }) {
  const number = String(index + 1).padStart(2, "0");
  const whatsappUrl = buildWhatsAppUrl({
    course: course.title,
    subject: course.shortTitle || course.title,
    message: `Hi, I want to enquire about ${course.title} at Abstract Knowledge Institute.`,
  });

  return (
    <article className="group relative overflow-hidden border-t border-line bg-surface px-0 py-7 transition duration-300 hover:bg-cloud">
      <div className="grid gap-5 lg:grid-cols-[120px_0.85fr_1fr_auto] lg:items-start">
        <div className="font-display text-6xl font-semibold leading-none text-gold-soft transition duration-500 group-hover:text-gold">
          {number}
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold">{course.eyebrow}</p>
          <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">{course.title}</h3>
        </div>

        <div>
          <p className="max-w-2xl text-sm font-semibold leading-7 text-muted">{course.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {course.subjects.slice(0, 5).map((subject) => (
              <span key={subject} className="rounded-full border border-line bg-pearl px-3 py-1.5 text-xs font-extrabold text-ink">
                {subject}
              </span>
            ))}
          </div>
          <div className="mt-5 h-px w-full bg-line">
            <div className="h-px w-14 bg-gold transition-all duration-500 group-hover:w-full" />
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:w-44 lg:flex-col">
          <button
            type="button"
            onClick={() => onOpen?.(course)}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-4 text-sm font-extrabold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy"
          >
            View Details
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-cloud px-4 text-sm font-extrabold text-ink transition hover:-translate-y-0.5 hover:border-gold/60"
          >
            <MessageCircle className="h-4 w-4 text-mint" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
