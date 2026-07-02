import { ChevronRight } from "lucide-react";

export default function CoursePanel({ course, index, onOpen }) {
  const accent = index % 3 === 1 ? "text-gold" : index % 3 === 2 ? "text-mint" : "text-electric";
  const bg = index % 2 === 0 ? "bg-white" : "bg-pearl";

  return (
    <button
      type="button"
      onClick={() => onOpen?.(course)}
      className={`group relative min-h-[310px] overflow-hidden rounded-lg border border-blue-100 ${bg} p-6 text-left shadow-soft transition duration-300 hover:-translate-y-1 hover:border-electric/40 hover:shadow-premium`}
    >
      <div className="absolute right-5 top-5 text-6xl font-black leading-none text-blue-100/70" aria-hidden="true">
        0{index + 1}
      </div>
      <div className="relative flex h-full flex-col">
        <p className={`text-xs font-black uppercase tracking-[0.22em] ${accent}`}>{course.eyebrow}</p>
        <h3 className="mt-5 max-w-sm text-3xl font-black leading-tight text-navy">{course.shortTitle || course.title}</h3>
        <p className="mt-4 max-w-md text-sm leading-7 text-steel">{course.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {course.subjects.slice(0, 5).map((subject) => (
            <span key={subject} className="rounded-lg border border-blue-100 bg-white px-3 py-1.5 text-xs font-black text-navy shadow-soft">
              {subject}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 pt-8">
          <span className="text-sm font-black text-electric">Course Details</span>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-electric text-white shadow-glow transition group-hover:translate-x-1">
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </button>
  );
}
