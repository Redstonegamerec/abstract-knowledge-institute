import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import CourseExplorer from "../components/CourseExplorer";
import CTAButton from "../components/CTAButton";
import CTASection from "../components/CTASection";
import DemoSeatSection from "../components/DemoSeatSection";
import { useEnquiry } from "../components/EnquiryContext";
import FacultyCard from "../components/FacultyCard";
import LearningPathSection from "../components/LearningPathSection";
import ResultGallery from "../components/ResultGallery";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import SEO from "../components/SEO";
import TestimonialStrip from "../components/TestimonialStrip";
import TrustSection from "../components/TrustSection";
import {
  business,
  courses,
  facilities,
  faculty,
  homeStats,
  testimonials,
  whyTrust,
} from "../data/siteData";

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`;
const heroCourses = ["Classes 1-10", "11-12 PCM", "11-12 PCMB", "Commerce", "CUET", "Graduation"];
const homeJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: business.name,
    founder: business.owner,
    description:
      "Coaching institute in Geeta Colony for classes 1-10, 11-12 PCM, PCMB, Commerce, CUET and graduation courses.",
    telephone: business.tel,
    address: business.address,
    areaServed: "Geeta Colony, New Delhi",
    image: "/images/abstract-knowledge-logo.png",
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

  return (
    <>
      <SEO
        title="Abstract Knowledge Institute Geeta Colony | Classes 1-10, PCM, PCMB, Commerce, CUET"
        description="Abstract Knowledge Institute is a coaching institute in Geeta Colony for classes 1-10, 11-12 PCM/PCMB/Commerce, CUET and graduation courses with personal attention."
        keywords={[
          "Abstract Knowledge Institute Geeta Colony",
          "coaching institute in Geeta Colony",
          "classes 1 to 10 coaching Geeta Colony",
          "11th 12th PCM PCMB Commerce coaching",
          "CUET coaching Geeta Colony",
          "BCA BBA BCom tuition",
        ]}
        image="/images/achievement-ceremony.jpeg"
        jsonLd={homeJsonLd}
      />

      <section className="relative overflow-hidden pt-28">
        <div className="absolute inset-0 hero-grid" aria-hidden="true" />
        <div className="site-container relative grid gap-10 pb-14 pt-8 sm:gap-12 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-[0.94fr_1.06fr] lg:items-center lg:pb-20 lg:pt-16">
          <motion.div
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="eyebrow-line mb-6">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {business.name}
            </div>
            <h1 className="text-balance text-4xl font-black leading-[1.02] text-navy sm:text-6xl sm:leading-[0.98] lg:text-7xl">
              Abstract Knowledge Institute coaching in Geeta Colony.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-steel sm:text-xl">
              Premium coaching for classes 1-10, 11-12 PCM, PCMB, Commerce, CUET and graduation courses, led with personal attention by Bhawna Arora.
            </p>
            <div className="mt-7 flex max-w-2xl flex-wrap gap-2" aria-label="Courses offered">
              {heroCourses.map((chip) => (
                <span
                  key={chip}
                  className="rounded-lg border border-blue-100 bg-white px-3 py-2 text-xs font-black text-navy shadow-soft"
                >
                  {chip}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton onClick={() => openEnquiry()}>Book Free Counselling</CTAButton>
              <CTAButton
                href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent("Hello Abstract Knowledge Institute, I want coaching details for classes/courses.")}`}
                variant="gold"
                className="hidden sm:inline-flex"
              >
                WhatsApp
              </CTAButton>
              <CTAButton href={`tel:${business.tel}`} variant="secondary" className="hidden sm:inline-flex">
                Call Now
              </CTAButton>
            </div>
            <div className="mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
              {homeStats.map((stat) => (
                <div key={stat.label} className="border-l border-blue-100 pl-4">
                  <p className="text-2xl font-black text-navy">{stat.value}</p>
                  <p className="mt-1 text-xs font-black uppercase tracking-[0.14em] text-steel">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative min-h-[540px] sm:min-h-[620px] lg:min-h-[560px]"
            initial={{ opacity: 1, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute left-0 top-8 w-[82%] overflow-hidden rounded-lg border border-blue-100 bg-white p-3 shadow-premium sm:w-[76%]">
              <img
                src="/images/achievement-ceremony.jpeg"
                alt="Abstract Knowledge Institute students with certificates and trophies"
                className="aspect-[4/3] w-full rounded-lg object-cover"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="absolute right-0 top-[260px] w-[58%] overflow-hidden rounded-lg border border-blue-100 bg-white p-3 shadow-premium sm:top-[275px] sm:w-[46%]">
              <img
                src="/images/bhawna-arora-founder.jpeg"
                alt="Bhawna Arora, main teacher at Abstract Knowledge Institute"
                className="aspect-[4/5] w-full rounded-lg object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute right-8 top-0 flex w-32 items-center justify-center rounded-lg border border-blue-100 bg-white p-3 shadow-premium">
              <img src="/images/abstract-knowledge-logo.png" alt="Abstract Knowledge Institute logo" className="rounded-lg" width="128" height="128" />
            </div>
            <div className="absolute bottom-6 left-0 max-w-xs rounded-lg border border-gold/20 bg-white p-5 shadow-premium sm:bottom-24 sm:left-8 lg:bottom-0">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Proof point</p>
              <p className="mt-2 text-2xl font-black text-navy">Weekly tests se regular performance tracking</p>
            </div>
          </motion.div>
        </div>
      </section>

      <TrustSection />

      <LearningPathSection />

      <section className="section-pad">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <Reveal>
              <div>
                <p className="eyebrow-line">Parent trust</p>
                <h2 className="mt-4 text-balance text-4xl font-black leading-tight text-navy sm:text-5xl">
                  Parents do not need noise. They need visible progress.
                </h2>
                <p className="mt-5 text-lg leading-8 text-steel">
                  The trust system is built around attention, testing, revision and support for students who need a slower, calmer explanation.
                </p>
              </div>
            </Reveal>
            <div className="grid gap-3">
              {whyTrust.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.04}>
                  <div className="grid gap-4 rounded-lg border border-blue-100 bg-white p-5 shadow-soft sm:grid-cols-[96px_1fr] sm:items-start">
                    <div className="text-4xl font-black text-blue-100">0{index + 1}</div>
                    <div>
                      <h3 className="text-xl font-black text-navy">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-steel">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-surface section-pad">
        <div className="site-container relative">
          <CourseExplorer
            limit={6}
            featured
            title="Course cards with complete counselling details."
            text="Open any course for subjects, best-fit guidance, teaching method, benefits and a WhatsApp enquiry already filled with that course."
          />
        </div>
      </section>

      <DemoSeatSection />

      <section className="section-pad">
        <div className="site-container grid gap-10 lg:grid-cols-[0.76fr_1.24fr] lg:items-center">
          <Reveal>
            <div>
              <SectionHeader
                eyebrow="Results preview"
                title="A result wall designed for real photos later."
                text="Student results, toppers, certificates and award moments have a polished structure ready for actual result images."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-blue-100 bg-white p-5 shadow-soft">
                  <Trophy className="h-7 w-7 text-gold" aria-hidden="true" />
                  <p className="mt-4 text-3xl font-black text-navy">Focused</p>
                  <p className="mt-2 text-sm leading-7 text-steel">Preparation with tests, revision and doubt support.</p>
                </div>
                <div className="rounded-lg border border-blue-100 bg-white p-5 shadow-soft">
                  <Target className="h-7 w-7 text-electric" aria-hidden="true" />
                  <p className="mt-4 text-3xl font-black text-navy">Tracked</p>
                  <p className="mt-2 text-sm leading-7 text-steel">Weekly evaluation keeps progress visible.</p>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <ResultGallery limit={6} />
          </Reveal>
        </div>
      </section>

      <section className="section-surface section-pad">
        <div className="site-container relative">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <Reveal>
              <div className="overflow-hidden rounded-lg border border-blue-100 bg-white shadow-premium">
                <img
                  src="/images/bhawna-arora-founder.jpeg"
                  alt="Bhawna Arora, main teacher at Abstract Knowledge Institute"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div>
                <p className="eyebrow-line">Faculty spotlight</p>
                <h2 className="mt-4 text-balance text-4xl font-black leading-tight text-navy sm:text-5xl">
                  Bhawna Arora - Main Teacher / Maths
                </h2>
                <p className="mt-5 text-lg leading-8 text-steel">
                  Known for calm explanations, conceptual clarity and doubt support that makes students comfortable enough to ask.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {faculty.slice(1, 3).map((teacher) => (
                    <FacultyCard key={teacher.name} teacher={teacher} />
                  ))}
                </div>
                <Link className="mt-7 inline-flex items-center gap-2 text-sm font-black text-electric" to="/faculty">
                  View all faculty <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-container">
          <Reveal>
            <SectionHeader
              eyebrow="Facilities"
              title="A learning environment built around focus."
              text="Facilities are shown as an operating system for learning, not another set of identical cards."
            />
          </Reveal>
          <div className="mt-10 divide-y divide-blue-100 overflow-hidden rounded-lg border border-blue-100 bg-white shadow-soft">
            {facilities.map((facility, index) => (
              <Reveal key={facility.title} delay={index * 0.025}>
                <div className="grid gap-4 p-5 transition hover:bg-cloud/70 sm:grid-cols-[72px_0.7fr_1fr] sm:items-center">
                  <div className="text-2xl font-black text-blue-100">0{index + 1}</div>
                  <h3 className="text-xl font-black text-navy">{facility.title}</h3>
                  <p className="text-sm leading-7 text-steel">{facility.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-surface section-pad">
        <div className="site-container relative">
          <Reveal>
            <SectionHeader
              eyebrow="Reviews"
              title="Real student and parent sentiment, presented quietly."
              text={`${testimonials.length}+ selected reviews highlight Maths clarity, supportive teachers and a friendly doubt-solving culture.`}
              align="center"
            />
          </Reveal>
          <div className="mt-10">
            <Reveal>
              <TestimonialStrip />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-container">
          <Reveal>
            <CTASection title="Not sure which course is right for your child?" />
          </Reveal>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="site-container grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal>
            <div className="h-full rounded-lg border border-blue-100 bg-white p-6 shadow-soft">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-gold">Visit us</p>
              <h2 className="mt-3 text-3xl font-black text-navy">Ground Floor, Geeta Colony</h2>
              <div className="mt-6 grid gap-5 text-sm leading-7 text-steel">
                <p className="flex gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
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
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-mint" aria-hidden="true" />
                  <a href={`tel:${business.tel}`} className="font-black text-navy transition hover:text-electric">
                    {business.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="overflow-hidden rounded-lg border border-blue-100 bg-white p-2 shadow-premium">
              <iframe
                title="Map to Abstract Knowledge Institute, Geeta Colony"
                src={mapSrc}
                className="h-[360px] w-full rounded-lg border-0"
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
