import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, CheckCircle2, Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import ContactForm from "../components/ContactForm";
import CourseExplorer from "../components/CourseExplorer";
import CTAButton from "../components/CTAButton";
import DemoSeatSection from "../components/DemoSeatSection";
import { useEnquiry } from "../components/EnquiryContext";
import ResultGallery from "../components/ResultGallery";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import SEO from "../components/SEO";
import TestimonialStrip from "../components/TestimonialStrip";
import WhatsAppButton from "../components/WhatsAppButton";
import { business, courses, testimonials } from "../data/siteData";

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`;
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapQuery)}`;

const storyLines = [
  "Every student enters with a different doubt.",
  "Some need stronger basics.",
  "Some need board-focused discipline.",
  "Some need confidence before exams.",
  "At Abstract Knowledge Institute, the journey starts with clarity.",
];

const methodSteps = [
  {
    title: "Diagnose the gap",
    text: "We first understand the class, stream, weak topics and exam pressure before suggesting a path.",
  },
  {
    title: "Build the concept",
    text: "Topics are explained with patient clarity so students know why a method works, not only what to memorize.",
  },
  {
    title: "Practice with structure",
    text: "Students move into guided practice, notes, PYQs and regular written work.",
  },
  {
    title: "Revise for performance",
    text: "Weekly tests and revision loops turn preparation into exam confidence.",
  },
];

const mentorQualities = [
  {
    title: "Personal attention",
    text: "Students get noticed individually, so doubts do not stay hidden until exam time.",
  },
  {
    title: "Concept clarity",
    text: "Bhawna Arora keeps the focus on why a method works before moving students into speed.",
  },
  {
    title: "Doubt-focused learning",
    text: "Questions are treated as the starting point of progress, not an interruption.",
  },
  {
    title: "Regular practice",
    text: "Notes, PYQs, written work and weekly tests create a rhythm students can follow.",
  },
  {
    title: "Exam-ready discipline",
    text: "Revision and evaluation are built into the week so preparation becomes measurable.",
  },
];

const trustProofs = [
  {
    title: "5.0 Google Rating",
    text: "Reviews repeatedly mention supportive teaching, Maths clarity and student-friendly doubt solving.",
  },
  {
    title: "Geeta Colony location",
    text: "A local, accessible learning space for families who want reliable in-person academic support.",
  },
  {
    title: "Founder-led teaching",
    text: `${business.owner} is the visible guide behind the institute's academic discipline and care.`,
  },
  {
    title: "WhatsApp counselling",
    text: "Parents can enquire with the right course already selected, keeping admission guidance clear.",
  },
  {
    title: "Online fees accepted",
    text: business.paymentNote,
  },
];

const homeJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: business.name,
    founder: business.owner,
    description:
      "Coaching institute in Geeta Colony for Classes 1-10, 11-12 PCM, PCMB, Commerce, CUET and graduation courses.",
    telephone: business.tel,
    address: business.address,
    areaServed: "Geeta Colony, New Delhi",
    image: business.logo,
    sameAs: [business.instagram, business.youtube],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.googleRating,
      bestRating: "5",
      reviewCount: testimonials.length.toString(),
    },
    hasCourse: courses.map((course) => ({
      "@type": "Course",
      name: course.title,
      description: course.description,
      provider: {
        "@type": "EducationalOrganization",
        name: business.name,
      },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    telephone: business.tel,
    address: business.address,
    openingHours: "Mo-Sa 11:00-21:00",
    paymentAccepted: "Cash, UPI, Online payment",
    priceRange: "$$",
  },
];

export default function Home() {
  const { openEnquiry } = useEnquiry();
  const { scrollYProgress } = useScroll();
  const heroTextY = useTransform(scrollYProgress, [0, 0.16], [0, -42]);
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0.76]);
  const sealY = useTransform(scrollYProgress, [0, 0.35], [0, -34]);
  const paperY = useTransform(scrollYProgress, [0, 0.35], [0, 28]);

  return (
    <>
      <SEO
        title="Abstract Knowledge Institute | Coaching in Geeta Colony"
        description="Abstract Knowledge Institute in Geeta Colony, New Delhi offers coaching for Classes 1-10, 11-12 PCM/PCMB/Commerce, CUET, and graduation courses with focused academic guidance."
        keywords={[
          "Abstract Knowledge Institute",
          "coaching institute in Geeta Colony",
          "tuition in Geeta Colony",
          "classes 1 to 10 tuition",
          "11 12 PCM coaching",
          "PCMB coaching",
          "Commerce coaching",
          "CUET coaching",
          "graduation coaching",
          "Bhawna Arora",
        ]}
        image={business.logo}
        jsonLd={homeJsonLd}
      />

      <section className="relative overflow-hidden pt-24">
        <div className="absolute inset-0 hero-grid" aria-hidden="true" />
        <div className="site-container relative grid min-h-[calc(100vh-5rem)] gap-12 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-20">
          <motion.div style={{ y: heroTextY, opacity: heroTextOpacity }}>
            <motion.p
              className="eyebrow-line mb-7"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              Premium academic studio in Geeta Colony
            </motion.p>

            <h1 className="display-heading text-balance text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">
              {["Not just tuition.", "A sharper way to study."].map((line, index) => (
                <motion.span
                  key={line}
                  className="block"
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.12 + index * 0.14, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-muted sm:text-xl"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            >
              Abstract Knowledge Institute in Geeta Colony helps students build clarity, confidence, and exam-ready discipline across school, CUET, and graduation courses.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-x-4 gap-y-2 border-y border-line py-4 text-sm font-extrabold text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.62 }}
            >
              <span>5.0 Google Rating</span>
              <span className="text-gold">·</span>
              <span>Geeta Colony</span>
              <span className="text-gold">·</span>
              <span>Led by {business.owner}</span>
              <span className="text-gold">·</span>
              <span>{business.timings}</span>
            </motion.div>

            <motion.div
              className="mt-8 hidden flex-col gap-3 sm:flex sm:flex-row"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
            >
              <CTAButton onClick={() => openEnquiry()}>Book Free Counselling</CTAButton>
              <CTAButton href="#courses" variant="secondary">
                Explore Courses
              </CTAButton>
            </motion.div>
          </motion.div>

          <div className="relative min-h-[580px]">
            <motion.div style={{ y: sealY }} className="brand-seal absolute right-4 top-2 z-10 h-32 w-32 p-3 sm:right-10 sm:h-40 sm:w-40">
              <img src={business.logo} alt="Abstract Knowledge Institute compass seal" className="h-full w-full rounded-full object-cover" />
            </motion.div>

            <motion.div style={{ y: paperY }} className="absolute left-0 top-24 w-[78%] rounded-[28px] border border-line bg-surface p-5 shadow-premium">
              <div className="academic-paper rounded-[22px] border border-line p-5">
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold">Student clarity record</p>
                <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink">Clarity, practice, revision.</h2>
                <div className="mt-7 grid gap-3 text-sm font-bold text-muted">
                  {["Concept-first classes", "Weekly evaluation", "Doubt-focused guidance"].map((item) => (
                    <p key={item} className="flex items-center gap-3">
                      <span className="h-px w-8 bg-gold" />
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>

            <div className="absolute bottom-6 right-0 w-[70%] rounded-[28px] border border-line bg-cloud p-4 shadow-premium sm:w-[58%]">
              <img
                src="/images/result-board-proof-2026-01.jpeg"
                alt="Class 10 board result proof from Abstract Knowledge Institute"
                className="aspect-[16/9] rounded-[20px] bg-white object-contain p-2"
                loading="eager"
                decoding="async"
              />
              <p className="mt-4 text-sm font-extrabold text-ink">Real result proof, not decorative filler.</p>
            </div>

            <div className="absolute bottom-0 left-8 hidden items-center gap-3 rounded-full border border-line bg-cloud px-4 py-3 text-sm font-extrabold text-ink shadow-soft sm:flex">
              <ArrowDown className="h-4 w-4 text-gold" aria-hidden="true" />
              Scroll the learning story
            </div>
          </div>
        </div>
      </section>

      <section
        id="story-problem"
        data-story-section="problem"
        className="section-pad scroll-mt-24"
        aria-labelledby="story-heading"
      >
        <div className="site-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div data-sticky-panel className="lg:sticky lg:top-28">
              <p className="eyebrow-line">The problem</p>
              <h2 id="story-heading" className="display-heading mt-5 text-4xl leading-tight sm:text-5xl">
                Students do not just need more hours. They need a better path.
              </h2>
              <div className="mt-8 rounded-[28px] border border-line bg-surface p-5 shadow-soft">
                <div className="academic-paper min-h-64 rounded-[22px] border border-line p-6">
                  <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold">Abstract method</p>
                  <p className="mt-6 max-w-sm font-display text-3xl font-semibold leading-tight text-ink">
                    Doubt to clarity. Clarity to confidence.
                  </p>
                  <div className="mt-10 h-px w-full bg-line">
                    <motion.div
                      className="h-px origin-left bg-gold"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: "-30% 0px" }}
                      transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5 lg:pb-24">
            {storyLines.map((line, index) => (
              <Reveal key={line} delay={index * 0.05}>
                <motion.article
                  className="flex min-h-[34vh] items-center rounded-[26px] border border-line bg-cloud p-6 shadow-soft lg:min-h-[42vh]"
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  initial={{ opacity: 0.46, y: 26, scale: 0.98 }}
                  viewport={{ amount: 0.55, margin: "-12% 0px -18% 0px" }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold">
                      0{index + 1}
                    </p>
                    <p className="mt-4 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">{line}</p>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-5">
        <div className="site-container grid gap-4 text-sm font-extrabold text-muted sm:grid-cols-2 lg:grid-cols-6">
          {["5.0 Google Rating", "Coaching in Geeta Colony", "Classes 1-10", "11-12 PCM/PCMB/Commerce", "CUET & Graduation", "WhatsApp counselling"].map((item) => (
            <div key={item} className="border-l border-gold-soft pl-4">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden section-pad" aria-labelledby="place-heading">
        <motion.div
          className="absolute inset-x-0 top-1/2 h-px bg-gold-soft"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />
        <div className="site-container relative">
          <Reveal>
            <div className="mx-auto max-w-4xl rounded-[34px] border border-line bg-cloud/90 p-7 text-center shadow-premium sm:p-10">
              <p className="eyebrow-line justify-center">The place</p>
              <h2 id="place-heading" className="display-heading mt-5 text-4xl leading-tight sm:text-5xl">
                A focused learning space in Geeta Colony.
              </h2>
              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted">
                Abstract Knowledge Institute is built for students who need clarity, structure, and consistent academic support across school, senior secondary, CUET, and graduation courses.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="story-mentor"
        data-story-section="mentor"
        className="section-pad scroll-mt-24"
        aria-labelledby="mentor-heading"
      >
        <div className="site-container grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <Reveal>
            <div data-sticky-panel className="lg:sticky lg:top-28">
              <p className="eyebrow-line">The guide</p>
              <h2 id="mentor-heading" className="display-heading mt-5 text-4xl leading-tight sm:text-5xl">
                Guided by a teacher who understands how students actually learn.
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted">
                Under the guidance of {business.owner}, students are supported with concept clarity, regular practice, doubt-solving, and exam-ready discipline.
              </p>
              <motion.div
                className="mt-8 rounded-[32px] border border-line bg-surface p-4 shadow-premium"
                whileInView={{ y: [18, 0], rotate: [0.4, 0] }}
                viewport={{ amount: 0.6 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src="/images/bhawna-arora-founder-cutout.png"
                  alt="Bhawna Arora, founder and teacher at Abstract Knowledge Institute"
                  className="aspect-[4/5] w-full rounded-[24px] bg-gradient-to-br from-white via-pearl to-cloud object-contain object-bottom px-5 pt-5"
                  loading="lazy"
                  decoding="async"
                />
                <div className="mt-4 flex items-center justify-between gap-4 px-2">
                  <p className="font-display text-2xl font-semibold text-ink">Bhawna Arora</p>
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-gold">Founder mentor</p>
                </div>
              </motion.div>
            </div>
          </Reveal>

          <div className="grid gap-5 lg:pb-20">
            {mentorQualities.map((point, index) => (
              <Reveal key={point.title} delay={index * 0.04}>
                <motion.article
                  className="rounded-[28px] border border-line bg-cloud p-6 shadow-soft lg:min-h-[32vh]"
                  whileInView={{ opacity: 1, y: 0, borderColor: "rgba(184, 137, 69, 0.36)" }}
                  initial={{ opacity: 0.5, y: 24, borderColor: "rgba(17, 17, 17, 0.12)" }}
                  viewport={{ amount: 0.55 }}
                  transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-start gap-5">
                    <span className="font-display text-5xl font-semibold leading-none text-gold-soft">0{index + 1}</span>
                    <div>
                      <h3 className="font-display text-3xl font-semibold leading-tight text-ink">{point.title}</h3>
                      <p className="mt-4 max-w-2xl text-sm font-semibold leading-7 text-muted">{point.text}</p>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="courses" data-story-section="courses" className="section-surface section-pad">
        <div className="site-container relative">
          <CourseExplorer
            title="Courses as a learning journey."
            text="From school foundation to boards, CUET and graduation, each path is built around clarity, practice and exam confidence."
          />
        </div>
      </section>

      <section id="method" data-story-section="method" className="section-surface section-pad">
        <div className="site-container relative grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <div data-sticky-panel className="lg:sticky lg:top-28">
              <SectionHeader
                eyebrow="Teaching method"
                title="A method built around clarity, practice, and confidence."
                text="Every step is meant to make progress visible, not just keep students busy."
              />
              <div className="mt-8 rounded-[24px] border border-line bg-cloud p-5 shadow-soft">
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold">Method rhythm</p>
                <p className="mt-4 font-display text-3xl font-semibold leading-tight text-ink">
                  Diagnose. Build. Practice. Revise.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="relative grid gap-4">
            <div className="absolute left-6 top-8 hidden h-[calc(100%-4rem)] w-px bg-gold-soft sm:block" aria-hidden="true" />
            {methodSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.05}>
                <motion.article
                  className="relative rounded-[26px] border border-line bg-cloud p-6 shadow-soft sm:ml-14 lg:min-h-[30vh]"
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  initial={{ opacity: 0.56, y: 24, scale: 0.985 }}
                  viewport={{ amount: 0.55 }}
                  transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="absolute left-6 top-7 hidden h-4 w-4 rounded-full border-4 border-cloud bg-gold sm:-left-[63px] sm:block" />
                  <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold">0{index + 1}</p>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-ink">{step.title}</h3>
                  <p className="mt-3 max-w-2xl text-sm font-semibold leading-7 text-muted">{step.text}</p>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="story-trust" data-story-section="trust" className="section-pad scroll-mt-24">
        <div className="site-container grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <Reveal>
            <div data-sticky-panel className="lg:sticky lg:top-28">
              <SectionHeader
                eyebrow="Why parents trust us"
                title="Trust is built through clarity, not claims."
                text="This is the proof part of the story: visible reviews, local presence, founder-led guidance and simple counselling."
              />
              <div className="mt-8 grid gap-3 rounded-[28px] border border-line bg-cloud p-5 shadow-soft sm:grid-cols-2">
                <div>
                  <p className="font-display text-5xl font-semibold text-ink">{business.googleRating}</p>
                  <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.18em] text-gold">Google rating</p>
                </div>
                <div className="flex items-center gap-2 text-gold">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-5 w-5 fill-current" aria-hidden="true" />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
          <div className="grid gap-3">
            {trustProofs.map((proof, index) => (
              <Reveal key={proof.title} delay={index * 0.04}>
                <motion.article
                  className="grid gap-4 border-t border-line py-6 sm:grid-cols-[88px_1fr]"
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0.48, y: 22 }}
                  viewport={{ amount: 0.5 }}
                  transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-display text-4xl font-semibold text-gold-soft">0{index + 1}</p>
                  <div>
                    <div className="flex items-center gap-3">
                      {index === 3 ? (
                        <MessageCircle className="h-5 w-5 text-mint" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="h-5 w-5 text-gold" aria-hidden="true" />
                      )}
                      <h3 className="text-xl font-extrabold leading-8 text-ink">{proof.title}</h3>
                    </div>
                    <p className="mt-3 text-sm font-semibold leading-7 text-muted">{proof.text}</p>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="section-surface section-pad">
        <div className="site-container relative">
          <Reveal>
            <SectionHeader
              eyebrow="Proof and reviews"
              title="Real outcomes, calm proof, and parent-ready trust."
              text="The website uses real result and award photos, selected reviews, and clear location signals to build confidence."
              align="center"
            />
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <Reveal>
              <ResultGallery limit={6} />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-[28px] border border-line bg-cloud p-6 shadow-premium">
                <div className="flex items-center gap-2 text-gold">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-5 w-5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <h3 className="mt-5 font-display text-4xl font-semibold text-ink">5.0 Google rating</h3>
                <p className="mt-4 text-sm font-semibold leading-7 text-muted">
                  Student and parent reviews mention Maths clarity, supportive teaching, friendly doubt solving and consistent guidance.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-10">
            <Reveal>
              <TestimonialStrip />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-container grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow-line">Book counselling</p>
              <h2 className="display-heading mt-5 text-4xl leading-tight sm:text-5xl">
                Start with a counselling session, not confusion.
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted">
                Tell us the class, stream, or subject you need help with. We will guide you with the right course path.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <DemoSeatSection />

      <section id="location" className="section-pad pt-0">
        <div className="site-container grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal>
            <div className="h-full rounded-[28px] border border-line bg-cloud p-6 shadow-soft">
              <p className="eyebrow-line">Location</p>
              <h2 className="display-heading mt-5 text-4xl leading-tight">Abstract Knowledge Institute</h2>
              <div className="mt-6 grid gap-5 text-sm font-semibold leading-7 text-muted">
                <p className="flex gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <span>{business.address}</span>
                </p>
                <p className="flex gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    {business.timings}
                    <br />
                    {business.sunday}
                  </span>
                </p>
                <p className="flex gap-3">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <a href={`tel:${business.tel}`} className="font-extrabold text-ink transition hover:text-gold">
                    {business.phoneDisplay}
                  </a>
                </p>
              </div>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <CTAButton href={`tel:${business.tel}`} variant="secondary" icon={false} full>
                  Call
                </CTAButton>
                <WhatsAppButton full form={{ message: "I want directions and counselling details." }}>
                  WhatsApp
                </WhatsAppButton>
                <CTAButton href={directionsUrl} variant="gold" icon={false} full>
                  Directions
                </CTAButton>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="overflow-hidden rounded-[28px] border border-line bg-cloud p-2 shadow-premium">
              <iframe
                title="Map to Abstract Knowledge Institute, Geeta Colony"
                src={mapSrc}
                className="h-[420px] w-full rounded-[22px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
