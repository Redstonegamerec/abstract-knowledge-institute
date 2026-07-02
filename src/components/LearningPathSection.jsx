import { motion } from "framer-motion";
import { courses, learningJourney } from "../data/siteData";
import CTAButton from "./CTAButton";
import { useEnquiry } from "./EnquiryContext";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function LearningPathSection() {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="section-surface section-pad">
      <div className="site-container relative grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              eyebrow="Learning path"
              title="A guided academic path, not a random list of classes."
              text="Scroll through the way support builds from foundations to results, with a clear rhythm for parents and students."
            />
            <div className="mt-8 hidden gap-3 sm:flex">
              <CTAButton onClick={() => openEnquiry()} variant="secondary">
                Book Free Counselling
              </CTAButton>
            </div>
          </div>
        </Reveal>

        <div className="relative">
          <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-electric/10 via-electric/35 to-gold/20 sm:block" aria-hidden="true" />
          <div className="grid gap-6">
            {learningJourney.map((step, index) => {
              const course = courses.find((item) => item.id === step.courseId);
              return (
                <Reveal key={step.title} delay={index * 0.04}>
                  <motion.article
                    className="relative overflow-hidden rounded-lg border border-blue-100 bg-white p-5 shadow-soft sm:ml-12 sm:p-6"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="absolute left-5 top-6 hidden h-4 w-4 rounded-lg border-4 border-white bg-electric shadow-glow sm:-left-[55px] sm:block" aria-hidden="true" />
                    <div className="grid gap-5 lg:grid-cols-[0.7fr_1fr] lg:items-start">
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">{step.label}</p>
                        <h3 className="mt-3 text-3xl font-black leading-tight text-navy">{step.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-steel">{step.text}</p>
                      </div>
                      <div className="rounded-lg border border-blue-100 bg-pearl p-4">
                        <p className="text-xs font-black uppercase tracking-[0.18em] text-electric">What changes here</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {(course?.subjects || ["Practice", "Tracking", "Revision"]).slice(0, 5).map((subject) => (
                            <span key={subject} className="rounded-lg border border-blue-100 bg-white px-3 py-1.5 text-xs font-black text-navy shadow-soft">
                              {subject}
                            </span>
                          ))}
                        </div>
                        <p className="mt-4 text-sm font-semibold leading-7 text-graphite">
                          {course?.approach || "A focused plan keeps learning measurable and calm."}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
