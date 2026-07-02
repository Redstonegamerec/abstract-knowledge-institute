import { useState } from "react";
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
  const [selectedCourse, setSelectedCourse] = useState(null);
  const shownCourses = limit ? courses.slice(0, limit) : courses;

  return (
    <>
      <div>
        <Reveal>
          <SectionHeader eyebrow="Course explorer" title={title} text={text} align="center" />
        </Reveal>
        <div className={`mt-10 grid gap-4 ${featured ? "lg:grid-cols-[1.1fr_0.9fr_1fr]" : "md:grid-cols-2 xl:grid-cols-3"}`}>
          {shownCourses.map((course, index) => (
            <Reveal key={course.id} delay={index * 0.04}>
              <CoursePanel course={course} index={index} onOpen={setSelectedCourse} />
            </Reveal>
          ))}
        </div>
      </div>
      <CourseDetailModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
    </>
  );
}
