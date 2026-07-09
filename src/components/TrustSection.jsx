import { Instagram, MapPin, Star, UserRoundCheck, Youtube } from "lucide-react";
import { business } from "../data/siteData";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const trustCards = [
  {
    icon: Star,
    label: "Google reviews",
    value: "5.0",
    text: "Student and parent reviews mention Maths clarity, supportive teaching and doubt solving.",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Geeta Colony",
    text: business.address,
  },
  {
    icon: UserRoundCheck,
    label: "Founder / Teacher",
    value: business.owner,
    text: "Known for calm explanation, personal attention and helping students ask doubts comfortably.",
  },
];

export default function TrustSection() {
  return (
    <section className="section-pad">
      <div className="site-container">
        <Reveal>
          <SectionHeader
            eyebrow="Trust signals"
            title="Real location. Real teacher. Real parent confidence."
            text="Abstract Knowledge Institute is a Geeta Colony coaching institute led by Bhawna Arora, with visible reviews, social channels and a walk-in address."
            align="center"
          />
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {trustCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.label} delay={index * 0.04}>
                <article className="h-full rounded-lg border border-blue-100 bg-white p-5 shadow-soft">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-electric/10 text-electric">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">{card.label}</p>
                  </div>
                  <h3 className="mt-5 text-3xl font-black text-navy">{card.value}</h3>
                  <p className="mt-3 text-sm font-semibold leading-7 text-steel">{card.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-4 grid gap-4 rounded-lg border border-blue-100 bg-pearl p-4 shadow-soft md:grid-cols-[180px_1fr] md:items-center">
            <img
              src="/images/bhawna-arora-founder-cutout.png"
              alt="Bhawna Arora, founder and teacher at Abstract Knowledge Institute"
              className="aspect-[4/5] w-full rounded-lg bg-white object-contain object-bottom p-2 md:h-56"
              loading="lazy"
              decoding="async"
            />
            <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Social proof</p>
                <h3 className="mt-2 text-3xl font-black text-navy">Follow Abstract Knowledge Institute</h3>
                <p className="mt-3 max-w-2xl text-sm font-semibold leading-7 text-steel">
                  See institute updates, student moments and learning content from {business.owner}.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:min-w-[360px]">
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-blue-100 bg-white px-4 text-sm font-black text-navy shadow-soft transition hover:border-electric/50 hover:text-electric"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  {business.instagramHandle}
                </a>
                <a
                  href={business.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-navy px-4 text-sm font-black text-white shadow-soft transition hover:bg-electric"
                >
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
