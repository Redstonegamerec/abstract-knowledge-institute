import { motion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { courses } from "../data/siteData";
import CourseDetailModal from "./CourseDetailModal";
import CoursePanel from "./CoursePanel";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function CourseExplorer({
  title = "Choose your learning path",
  text = "Tap a course to open its premium brochure-style details.",
  limit,
  featured = false,
}) {
  const journeyRef = useRef(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const shownCourses = limit ? courses.slice(0, limit) : courses;
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start 70%", "end 35%"],
  });
  const pathScale = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <>
      <div ref={journeyRef} className="grid gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:items-start">
        <Reveal>
          <div data-sticky-panel className="lg:sticky lg:top-28">
            <SectionHeader eyebrow="The learning path" title={title} text={text} />
            <div className="mt-8 rounded-[24px] border border-line bg-cloud/85 p-5 shadow-soft">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold">Scroll path</p>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-gold-soft/45">
                <motion.div className="h-full origin-left rounded-full bg-gold" style={{ scaleX: pathScale }} />
              </div>
              <p className="mt-4 text-sm font-semibold leading-7 text-muted">
                Each stage opens with details, subjects, benefits, and a course-specific WhatsApp enquiry.
              </p>
            </div>
          </div>
        </Reveal>
        <div className="relative overflow-hidden border-b border-line">
          <div className="absolute left-0 top-0 hidden h-full w-px bg-gold-soft lg:block" aria-hidden="true" />
          <motion.div
            className="absolute left-0 top-0 hidden h-full w-px origin-top bg-gold lg:block"
            style={{ scaleY: pathScale }}
            aria-hidden="true"
          />
          {shownCourses.map((course, index) => (
            <Reveal key={course.id} delay={index * 0.04}>
              <div className="lg:pl-10">
                <CoursePanel course={course} index={index} onOpen={setSelectedCourse} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <CourseDetailModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
    </>
  );
}
