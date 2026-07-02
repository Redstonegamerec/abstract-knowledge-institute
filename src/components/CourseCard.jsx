import { BookOpen, CheckCircle2, ChevronRight } from "lucide-react";

export default function CourseCard({ course, onOpen, featured = false }) {
  return (
    <button
      type="button"
      onClick={() => onOpen?.(course)}
      className={[
        "group flex h-full w-full flex-col rounded-lg border border-blue-100 bg-white p-5 text-left shadow-soft transition duration-300 hover:-translate-y-1 hover:border-electric/40 hover:shadow-glow",
        featured ? "min-h-[320px] p-6" : "",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-electric/20 bg-electric/10 text-electric">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="rounded-lg border border-gold/20 bg-gold/10 px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-gold">
          Details
        </span>
      </div>

      <p className="mt-5 text-xs font-black uppercase tracking-[0.18em] text-electric">{course.eyebrow}</p>
      <h3 className="mt-2 text-xl font-black leading-tight text-navy">{course.shortTitle || course.title}</h3>
      <p className="mt-3 text-sm leading-7 text-steel">{course.description}</p>

      <ul className="mt-5 grid gap-3">
        {course.benefits.slice(0, featured ? 5 : 3).map((benefit) => (
          <li key={benefit} className="flex items-start gap-3 text-sm font-bold text-graphite">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm font-black text-electric">
        <span>Course Details</span>
        <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
      </div>
    </button>
  );
}
