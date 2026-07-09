import { GraduationCap } from "lucide-react";

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

export default function FacultyCard({ teacher }) {
  const isPortraitCutout = teacher.image?.includes("cutout");

  return (
    <article className="group h-full overflow-hidden rounded-lg border border-blue-100 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-electric/35 hover:shadow-premium">
      <div className="aspect-[4/3] overflow-hidden bg-cloud">
        {teacher.image ? (
          <img
            src={teacher.image}
            alt={`${teacher.name}, ${teacher.role} at Abstract Knowledge Institute`}
            className={[
              "h-full w-full transition duration-500 group-hover:scale-105",
              isPortraitCutout ? "object-contain object-bottom p-3" : "object-cover",
            ].join(" ")}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-precision-grid bg-[length:34px_34px] text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-electric/20 bg-white text-2xl font-black text-electric shadow-soft">
              {teacher.name.startsWith("Faculty Placeholder") ? <GraduationCap className="h-8 w-8" /> : initials(teacher.name)}
            </div>
            <p className="px-6 text-xs font-black uppercase tracking-[0.2em] text-steel">Replace with faculty photo</p>
          </div>
        )}
      </div>
      <div className="p-5">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">{teacher.role}</p>
        <h3 className="mt-2 text-xl font-black text-navy">{teacher.name}</h3>
        <p className="mt-2 text-xs font-black text-electric">{teacher.experience}</p>
        <p className="mt-4 text-sm leading-7 text-steel">{teacher.text}</p>
      </div>
    </article>
  );
}
