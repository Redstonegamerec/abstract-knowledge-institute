import { Brain, MessageSquareText, NotebookTabs } from "lucide-react";
import CTAButton from "../components/CTAButton";
import CTASection from "../components/CTASection";
import { useEnquiry } from "../components/EnquiryContext";
import FacultyCard from "../components/FacultyCard";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import SEO from "../components/SEO";
import { faculty } from "../data/siteData";

export default function Faculty() {
  const { openEnquiry } = useEnquiry();

  return (
    <>
      <SEO
        title="Faculty | Bhawna Arora, Commerce and Maths Teachers in Geeta Colony"
        description="Meet the faculty at Abstract Knowledge Institute including Bhawna Arora for Maths, Karan Chawla for Commerce, Ankit Chawla for CA and Commerce support, and placeholder teacher profiles."
        keywords={[
          "Bhawna Arora Maths teacher",
          "Commerce teacher Geeta Colony",
          "Maths tuition in Geeta Colony",
          "Abstract Knowledge Institute faculty",
        ]}
      />

      <PageHero
        eyebrow="Faculty"
        title="Teachers who explain clearly and make doubts easy to ask."
        text="The faculty section is ready for real teacher photos and experience details, with Bhawna Arora featured as the main teacher for Maths."
        image="/images/bhawna-arora-founder-cutout.png"
        alt="Bhawna Arora from Abstract Knowledge Institute"
      />

      <section className="section-pad">
        <div className="site-container">
          <Reveal>
            <SectionHeader
              eyebrow="Meet the teachers"
              title="Professional faculty cards ready for complete profiles."
              text="Replace placeholder teacher cards with real photos, subjects, bios and experience whenever you want."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {faculty.map((teacher, index) => (
              <Reveal key={teacher.name} delay={index * 0.04}>
                <FacultyCard teacher={teacher} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-surface section-pad">
        <div className="site-container relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHeader
              eyebrow="Teaching method"
              title="The faculty promise is simple: clarity, revision and calm doubt support."
              text="Students are encouraged to ask, revise and practice until topics feel manageable."
            />
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Brain,
                title: "Concept clarity",
                text: "Every topic starts from fundamentals before exam-style questions.",
              },
              {
                icon: MessageSquareText,
                title: "Doubt comfort",
                text: "Students can ask small doubts without feeling judged.",
              },
              {
                icon: NotebookTabs,
                title: "Revision rhythm",
                text: "Notes, PYQs and weekly tests keep revision active.",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.05}>
                  <article className="h-full rounded-lg border border-blue-100 bg-white p-5 shadow-soft">
                    <Icon className="h-7 w-7 text-electric" aria-hidden="true" />
                    <h3 className="mt-4 text-lg font-black text-navy">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-steel">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
        <div className="site-container relative mt-10">
          <Reveal>
            <div className="rounded-lg border border-blue-100 bg-white p-6 text-center shadow-soft">
              <h2 className="text-2xl font-black text-navy">Need help choosing the right teacher or course?</h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-steel">
                Share the student's class, subject and current challenge. The institute will guide you through counselling.
              </p>
              <div className="mt-6">
                <CTAButton onClick={() => openEnquiry()}>Book Free Counselling</CTAButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-container">
          <Reveal>
            <CTASection />
          </Reveal>
        </div>
      </section>
    </>
  );
}
