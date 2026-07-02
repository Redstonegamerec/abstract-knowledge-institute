import { ArrowDownRight, CheckCircle2, Compass, Layers, MessageSquareText } from "lucide-react";
import CourseExplorer from "../components/CourseExplorer";
import CTAButton from "../components/CTAButton";
import CTASection from "../components/CTASection";
import { useEnquiry } from "../components/EnquiryContext";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import SEO from "../components/SEO";
import { business } from "../data/siteData";

const pathCards = [
  {
    icon: Compass,
    title: "Choose by class",
    text: "Start with school class, senior secondary stream or graduation course.",
  },
  {
    icon: Layers,
    title: "Explore details",
    text: "Open every card like a brochure: subjects, best-fit guidance, benefits and method.",
  },
  {
    icon: MessageSquareText,
    title: "Book counselling",
    text: "Send details to WhatsApp only. Online fees payment is accepted after counselling.",
  },
];

export default function Courses() {
  const { openEnquiry } = useEnquiry();

  return (
    <>
      <SEO
        title="Courses | Classes 1st to 12th, PCM, PCMB, Commerce, BCA, BBA, B.Com"
        description="Interactive course explorer for Abstract Knowledge Institute: foundation classes, 11th and 12th PCM/PCMB/Commerce, graduation, home tuition, weak student support and revision batches."
        keywords={[
          "classes 1st to 12th coaching",
          "Maths tuition in Geeta Colony",
          "PCM PCMB Commerce coaching",
          "BCA BBA B.Com tuition",
          "home tuition in Geeta Colony",
        ]}
      />

      <PageHero
        eyebrow="Courses"
        title="Choose your learning path with confidence."
        text="Tap into each course to see subjects, who it is best for, teaching approach, tests, notes and PYQ support."
        image="/images/student-celebration-2.jpeg"
        alt="Abstract Knowledge Institute students after result celebration"
      />

      <section className="section-pad">
        <div className="site-container">
          <Reveal>
            <SectionHeader
              eyebrow="Choose your learning path"
              title="A course page that behaves like a guided counselling desk."
              text="Parents can scan quickly, students can explore details, and every course opens a mobile-friendly premium popup."
              align="center"
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {pathCards.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.05}>
                  <article className="h-full rounded-lg border border-blue-100 bg-white p-5 shadow-soft">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-electric/10 text-electric">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 text-xl font-black text-navy">{item.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-steel">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-surface section-pad">
        <div className="site-container relative">
          <CourseExplorer
            featured
            title="Open any course card for complete details."
            text="11th/12th includes PCM, PCMB and Commerce tabs. Graduation includes BCA, BBA, B.Com, B.Com Pass and B.Com Hons."
          />
        </div>
      </section>

      <section className="section-pad">
        <div className="site-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div>
              <SectionHeader
                eyebrow="Counselling-first process"
                title="Simple, parent-friendly and WhatsApp-only."
                text="The first step is understanding the student's class, weak topics, stream and exam goals."
              />
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CTAButton onClick={() => openEnquiry()}>Book Free Counselling</CTAButton>
                <CTAButton href={`tel:${business.tel}`} variant="secondary">
                  Call Now
                </CTAButton>
              </div>
            </div>
          </Reveal>
          <div className="grid gap-4">
            {[
              "Share class, course and weak subjects",
              "Discuss current performance and school or college goals",
              "Choose institute classes, special support or home tuition",
              "Start with regular tests, notes, PYQs and revision",
            ].map((step, index) => (
              <Reveal key={step} delay={index * 0.05}>
                <div className="flex items-start gap-4 rounded-lg border border-blue-100 bg-white p-5 shadow-soft">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold/20 bg-gold/10 text-sm font-black text-gold">
                    0{index + 1}
                  </div>
                  <div>
                    <h3 className="font-black text-navy">{step}</h3>
                    <p className="mt-2 text-sm leading-6 text-steel">
                      <CheckCircle2 className="mr-2 inline h-4 w-4 text-mint" aria-hidden="true" />
                      WhatsApp-only enquiry. Online fees payment is accepted separately after confirmation.
                    </p>
                  </div>
                  <ArrowDownRight className="ml-auto hidden h-5 w-5 text-electric sm:block" aria-hidden="true" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="site-container">
          <Reveal>
            <CTASection
              title="Want help choosing between these courses?"
              text={`Call ${business.phoneDisplay} or send a WhatsApp enquiry. The institute will guide you based on class, stream, subject and current performance.`}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
