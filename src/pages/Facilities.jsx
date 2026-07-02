import CTAButton from "../components/CTAButton";
import CTASection from "../components/CTASection";
import { useEnquiry } from "../components/EnquiryContext";
import FacilityCard from "../components/FacilityCard";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import SEO from "../components/SEO";
import { business, facilities } from "../data/siteData";

export default function Facilities() {
  const { openEnquiry } = useEnquiry();

  return (
    <>
      <SEO
        title="Facilities | Smartboard, AC Classroom and Weekly Tests in Geeta Colony"
        description="Explore Abstract Knowledge Institute facilities including smartboard classes, AC classroom, weekly evaluation tests, notes, PYQs, doubt support and home tuition."
        keywords={[
          "smartboard classes Geeta Colony",
          "AC classroom coaching",
          "weekly tests coaching institute",
          "home tuition in Geeta Colony",
        ]}
      />

      <PageHero
        eyebrow="Facilities"
        title="A focused classroom environment with the tools students actually need."
        text="Smartboard classes, AC classrooms, notes, PYQs, weekly tests and personal attention make learning more structured."
        image="/images/achievement-ceremony.jpeg"
        alt="Abstract Knowledge Institute classroom award ceremony"
      />

      <section className="section-pad">
        <div className="site-container">
          <Reveal>
            <SectionHeader
              eyebrow="Learning setup"
              title="Every facility supports clarity, discipline or confidence."
              text="The institute avoids clutter and keeps the learning experience practical: focused teaching, regular testing and doubt support."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {facilities.map((facility, index) => (
              <Reveal key={facility.title} delay={index * 0.035}>
                <FacilityCard facility={facility} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-surface section-pad">
        <div className="site-container relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="overflow-hidden rounded-lg border border-blue-100 bg-white p-3 shadow-premium">
              <img
                src="/images/student-celebration-1.jpeg"
                alt="Students outside Abstract Knowledge Institute after achievements"
                className="aspect-[16/10] w-full rounded-lg object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <SectionHeader
                eyebrow="Student support"
                title="Weak students ke liye special doubt support."
                text="Students who need extra time get patient explanation, repeated practice and focused revision. The goal is to turn confusion into steady confidence."
              />
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Small batches", "Individual attention", "Timely completion", "Revision batches"].map((item) => (
                  <div key={item} className="rounded-lg border border-blue-100 bg-white px-4 py-3 text-sm font-black text-navy shadow-soft">
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CTAButton onClick={() => openEnquiry()}>Book Free Counselling</CTAButton>
                <CTAButton href={`tel:${business.tel}`} variant="secondary">
                  Call Now
                </CTAButton>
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
