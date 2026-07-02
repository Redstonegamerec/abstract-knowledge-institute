import { Clock, Instagram, MapPin, Phone, Youtube } from "lucide-react";
import ContactForm from "../components/ContactForm";
import CTAButton from "../components/CTAButton";
import { useEnquiry } from "../components/EnquiryContext";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import SEO from "../components/SEO";
import WhatsAppButton from "../components/WhatsAppButton";
import { business } from "../data/siteData";

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`;

const contactCards = [
  {
    icon: MapPin,
    title: "Address",
    text: business.address,
    color: "text-electric",
  },
  {
    icon: Clock,
    title: "Timings",
    text: `${business.timings}, ${business.sunday}`,
    color: "text-gold",
  },
];

export default function Contact() {
  const { openEnquiry } = useEnquiry();

  return (
    <>
      <SEO
        title="Contact Abstract Knowledge Institute | Geeta Colony Coaching"
        description="Contact Abstract Knowledge Institute at 9654393965 for free counselling, WhatsApp enquiry, timings, address, Instagram, YouTube and Google Map directions in Geeta Colony."
        keywords={[
          "Abstract Knowledge Institute contact",
          "coaching institute in Geeta Colony",
          "Maths tuition in Geeta Colony",
          "home tuition in Geeta Colony",
        ]}
      />

      <PageHero
        eyebrow="Contact"
        title="Book free counselling or visit the institute in Geeta Colony."
        text="Use WhatsApp, call directly or send the enquiry form. The form opens WhatsApp with your details ready to send."
        image="/images/student-celebration-2.jpeg"
        alt="Students outside Abstract Knowledge Institute in Geeta Colony"
      />

      <section className="section-pad">
        <div className="site-container grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="grid gap-4">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className="rounded-lg border border-blue-100 bg-white p-5 shadow-soft">
                    <Icon className={`h-7 w-7 ${card.color}`} aria-hidden="true" />
                    <h2 className="mt-4 text-xl font-black text-navy">{card.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-steel">{card.text}</p>
                  </div>
                );
              })}

              <div className="rounded-lg border border-blue-100 bg-white p-5 shadow-premium">
                <Phone className="h-7 w-7 text-mint" aria-hidden="true" />
                <h2 className="mt-4 text-xl font-black text-navy">Phone / WhatsApp</h2>
                <a href={`tel:${business.tel}`} className="mt-3 block text-lg font-black text-navy transition hover:text-electric">
                  {business.phoneDisplay}
                </a>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <CTAButton href={`tel:${business.tel}`} variant="secondary" full>
                    Call Now
                  </CTAButton>
                  <WhatsAppButton full form={{ message: "I want to book free counselling." }}>
                    WhatsApp Now
                  </WhatsAppButton>
                </div>
              </div>

              <div className="rounded-lg border border-blue-100 bg-white p-5 shadow-soft">
                <h2 className="text-xl font-black text-navy">Social links</h2>
                <div className="mt-4 grid gap-3">
                  <a href={business.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm font-bold text-steel transition hover:text-electric">
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    {business.instagramHandle}
                  </a>
                  <a href={business.youtube} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm font-bold text-steel transition hover:text-electric">
                    <Youtube className="h-4 w-4" aria-hidden="true" />
                    YouTube channel
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <SectionHeader
                eyebrow="Enquiry form"
                title="Send your details directly to WhatsApp."
                text="No backend or login. The form prepares a WhatsApp message, and online fees payment is accepted after counselling."
              />
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-surface section-pad">
        <div className="site-container relative">
          <Reveal>
            <SectionHeader
              eyebrow="Map"
              title="Find Abstract Knowledge Institute in Geeta Colony."
              text="Use the map for directions to the Ground Floor, Block 2 location."
              align="center"
            />
          </Reveal>
          <Reveal>
            <div className="mt-10 overflow-hidden rounded-lg border border-blue-100 bg-white p-2 shadow-premium">
              <iframe
                title="Google Map for Abstract Knowledge Institute"
                src={mapSrc}
                className="h-[430px] w-full rounded-lg border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
          <Reveal>
            <div className="mt-8 text-center">
              <CTAButton onClick={() => openEnquiry()}>Book Free Counselling</CTAButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
