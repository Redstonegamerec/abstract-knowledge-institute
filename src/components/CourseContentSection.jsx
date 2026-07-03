import { CheckCircle2 } from "lucide-react";
import { courses } from "../data/siteData";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function CourseContentSection() {
  return (
    <section className="section-pad">
      <div className="site-container">
        <Reveal>
          <SectionHeader
            eyebrow="Readable course details"
            title="Everything important is written clearly on the page."
            text="Parents can read the course promise without opening a popup, while the popup keeps enquiry fast and convenient."
            align="center"
          />
        </Reveal>

        <div className="mt-10 grid gap-5">
          {courses.map((course, index) => (
            <Reveal key={course.id} delay={index * 0.03}>
              <article className="grid gap-5 rounded-lg border border-blue-100 bg-white p-5 shadow-soft lg:grid-cols-[0.8fr_1.2fr] lg:p-6">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">{course.eyebrow}</p>
                  <h2 className="mt-3 text-3xl font-black leading-tight text-navy">{course.title}</h2>
                  <p className="mt-3 text-sm font-semibold leading-7 text-steel">{course.description}</p>
                  <p className="mt-4 rounded-lg border border-gold/20 bg-gold/10 px-4 py-3 text-sm font-bold leading-6 text-navy">
                    {course.notes}
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-lg border border-blue-100 bg-pearl p-4">
                    <h3 className="text-sm font-black uppercase tracking-[0.16em] text-electric">Subjects covered</h3>
                    <ul className="mt-4 grid gap-2">
                      {course.subjects.map((subject) => (
                        <li key={subject} className="flex items-start gap-2 text-sm font-bold leading-6 text-graphite">
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                          {subject}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border border-blue-100 bg-pearl p-4">
                    <h3 className="text-sm font-black uppercase tracking-[0.16em] text-electric">Teaching method</h3>
                    <p className="mt-4 text-sm font-semibold leading-7 text-graphite">{course.approach}</p>
                    <p className="mt-3 text-sm font-semibold leading-7 text-steel">{course.bestFor}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
