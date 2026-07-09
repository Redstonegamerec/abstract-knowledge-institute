import { Award, BarChart3, ImagePlus, Star, Trophy } from "lucide-react";
import CTAButton from "../components/CTAButton";
import CTASection from "../components/CTASection";
import { useEnquiry } from "../components/EnquiryContext";
import PageHero from "../components/PageHero";
import ResultGallery from "../components/ResultGallery";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import SEO from "../components/SEO";
import TestimonialStrip from "../components/TestimonialStrip";

const achievementTypes = [
  {
    icon: Trophy,
    title: "Student results",
    text: "Upload board marksheets, semester results and score highlights.",
  },
  {
    icon: Award,
    title: "Toppers",
    text: "Feature topper photos, rank stories and subject-wise achievements.",
  },
  {
    icon: ImagePlus,
    title: "Certificates",
    text: "Keep certificate and award photos organized in a premium gallery.",
  },
  {
    icon: BarChart3,
    title: "Progress stories",
    text: "Show improvements from weekly tests, revision and doubt support.",
  },
];

export default function ResultsAchievements() {
  const { openEnquiry } = useEnquiry();

  return (
    <>
      <SEO
        title="Results & Achievements | Abstract Knowledge Institute Geeta Colony"
        description="View student results, toppers, certificates, award ceremonies and achievement photos from Abstract Knowledge Institute in Geeta Colony."
        keywords={[
          "Abstract Knowledge Institute results",
          "student toppers Geeta Colony",
          "coaching institute in Geeta Colony",
          "Maths tuition in Geeta Colony",
        ]}
      />

      <PageHero
        eyebrow="Results & achievements"
        title="A gallery for marks, memories and hard-earned confidence."
        text="The page is ready for student results, toppers, award ceremonies, certificates and future achievement photos."
        image="/images/award-ceremony-2026-01.jpeg"
        alt="Students holding awards and certificates at Abstract Knowledge Institute"
      />

      <section className="section-pad">
        <div className="site-container">
          <Reveal>
            <SectionHeader
              eyebrow="Achievement gallery"
              title="Real photos now, result placeholders ready for later."
              text="Replace the clearly named placeholders with topper photos, certificates or marksheets whenever you have them."
            />
          </Reveal>
          <div className="mt-10">
            <Reveal>
              <ResultGallery />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-surface section-pad">
        <div className="site-container relative">
          <Reveal>
            <SectionHeader
              eyebrow="What to showcase"
              title="A premium structure for every kind of achievement."
              text="The layout supports result posts, topper announcements, award days and certificate updates without redesigning the page."
              align="center"
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {achievementTypes.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.05}>
                  <article className="h-full rounded-lg border border-blue-100 bg-white p-5 shadow-soft">
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-gold/20 bg-gold/10 text-gold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-black text-navy">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-steel">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-container">
          <Reveal>
            <SectionHeader
              eyebrow="Student voice"
              title="Reviews that highlight Maths clarity and supportive teachers."
              text="The testimonials are selected from the provided review list and polished for website presentation."
            />
          </Reveal>
          <div className="mt-10">
            <Reveal>
              <TestimonialStrip limit={8} />
            </Reveal>
          </div>
          <Reveal>
            <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-lg border border-blue-100 bg-white p-6 shadow-soft sm:flex-row sm:items-center">
              <div>
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <h2 className="mt-3 text-2xl font-black text-navy">Want the right plan for your child?</h2>
                <p className="mt-2 text-sm leading-6 text-steel">Book a free counselling call and discuss class, subjects and weak topics.</p>
              </div>
              <CTAButton onClick={() => openEnquiry()}>Book Free Counselling</CTAButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="site-container">
          <Reveal>
            <CTASection />
          </Reveal>
        </div>
      </section>
    </>
  );
}
