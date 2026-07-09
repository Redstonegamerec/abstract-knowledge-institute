import { CheckCircle2, ClipboardCheck, HeartHandshake, TimerReset } from "lucide-react";
import CTASection from "../components/CTASection";
import CTAButton from "../components/CTAButton";
import { useEnquiry } from "../components/EnquiryContext";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import SEO from "../components/SEO";
import { business } from "../data/siteData";

const pillars = [
  {
    icon: HeartHandshake,
    title: "Personal attention",
    text: "Har student par personal attention so doubts are noticed early, not after marks drop.",
  },
  {
    icon: CheckCircle2,
    title: "Conceptual clarity",
    text: "Students understand the method, logic and common traps before moving to speed practice.",
  },
  {
    icon: ClipboardCheck,
    title: "Regular evaluation",
    text: "Weekly tests se regular performance tracking keeps preparation measurable and honest.",
  },
  {
    icon: TimerReset,
    title: "Timely syllabus completion",
    text: "A planned academic rhythm leaves space for revision, PYQs and exam confidence.",
  },
];

export default function About() {
  const { openEnquiry } = useEnquiry();

  return (
    <>
      <SEO
        title="About Abstract Knowledge Institute | Bhawna Arora, Geeta Colony"
        description="Learn about Abstract Knowledge Institute and Bhawna Arora's personal-attention based coaching approach for students in Geeta Colony."
        keywords={[
          "Abstract Knowledge Institute Geeta Colony",
          "Bhawna Arora teacher",
          "coaching institute in Geeta Colony",
          "Maths tuition in Geeta Colony",
        ]}
      />

      <PageHero
        eyebrow="About the institute"
        title="A future-ready coaching space built on trust and clarity."
        text="Abstract Knowledge Institute helps students build strong fundamentals, steady discipline and exam confidence through patient teaching and regular evaluation."
        image="/images/bhawna-arora-founder-cutout.png"
        alt="Bhawna Arora, founder and main teacher at Abstract Knowledge Institute"
      />

      <section className="section-pad">
        <div className="site-container grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <div className="overflow-hidden rounded-lg border border-blue-100 bg-white p-3 shadow-premium">
              <img
                src="/images/student-celebration-1.jpeg"
                alt="Students celebrating achievements outside Abstract Knowledge Institute"
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <SectionHeader
                eyebrow="Our story"
                title="Learning feels easier when students can ask without hesitation."
                text={`${business.name} is led by ${business.owner}, with a teaching culture centered on conceptual clarity, doubt support and result-focused preparation.`}
              />
              <div className="mt-6 grid gap-5 text-base leading-8 text-graphite">
                <p>
                  Many students do not struggle because they are weak. They struggle because small doubts keep piling up. The institute focuses on identifying those gaps early, explaining topics patiently and giving students enough practice to feel confident.
                </p>
                <p>
                  Parents can expect timely syllabus planning, regular performance checks, notes, PYQs and revision support. Students can expect a friendly environment where asking doubts is normal.
                </p>
              </div>
              <div className="mt-8">
                <CTAButton onClick={() => openEnquiry()}>Book Free Counselling</CTAButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-surface section-pad">
        <div className="site-container relative">
          <Reveal>
            <SectionHeader
              eyebrow="Teaching philosophy"
              title="Simple structure. Serious progress."
              text="The teaching approach combines care, practice and accountability so students keep improving through the session."
              align="center"
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={index * 0.05}>
                  <article className="h-full rounded-lg border border-blue-100 bg-white p-5 shadow-soft">
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-electric/20 bg-electric/10 text-electric">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-black text-navy">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-steel">{pillar.text}</p>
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
            <div className="grid gap-6 rounded-lg border border-blue-100 bg-white p-6 shadow-premium sm:p-8 lg:grid-cols-[1fr_0.7fr] lg:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-gold">For parents and students</p>
                <h2 className="mt-3 text-balance text-3xl font-black leading-tight text-navy sm:text-4xl">
                  Result-focused preparation without turning learning into pressure.
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-8 text-steel">
                  Weak students ke liye special doubt support, smart learning with experienced teachers and steady revision make the institute suitable for students who need both discipline and encouragement.
                </p>
              </div>
              <div className="grid gap-3">
                {["Notes aur PYQs included", "Small batches", "Regular parent-friendly updates", "Online fees payment accepted"].map((item) => (
                  <div key={item} className="rounded-lg border border-blue-100 bg-pearl px-4 py-3 text-sm font-black text-navy">
                    {item}
                  </div>
                ))}
              </div>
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
