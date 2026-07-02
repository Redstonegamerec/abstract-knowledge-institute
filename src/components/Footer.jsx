import { Instagram, MapPin, Phone, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { business, navLinks } from "../data/siteData";
import CTAButton from "./CTAButton";
import { useEnquiry } from "./EnquiryContext";

export default function Footer() {
  const { openEnquiry } = useEnquiry();

  return (
    <footer className="border-t border-blue-100 bg-white">
      <div className="site-container grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-3" aria-label="Abstract Knowledge Institute home">
            <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-blue-100 bg-white shadow-soft">
              <img src="/images/abstract-knowledge-logo.png" alt="Abstract Knowledge Institute logo" className="h-full w-full object-cover" />
            </span>
            <span>
              <span className="block text-lg font-black text-navy">Abstract Knowledge Institute</span>
              <span className="text-xs font-black uppercase tracking-[0.18em] text-gold">Geeta Colony</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-steel">
            Smart learning with experienced teachers, personal attention and result-focused preparation.
          </p>
          <div className="mt-6">
            <CTAButton onClick={() => openEnquiry()} variant="gold">
              Book Free Counselling
            </CTAButton>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.18em] text-navy">Quick links</h2>
          <div className="mt-5 grid gap-3">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className="text-sm font-bold text-steel transition hover:text-electric">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.18em] text-navy">Connect</h2>
          <div className="mt-5 grid gap-3">
            <a href={`tel:${business.tel}`} className="flex items-center gap-3 text-sm font-bold text-steel transition hover:text-electric">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {business.phoneDisplay}
            </a>
            <a href={business.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm font-bold text-steel transition hover:text-electric">
              <Instagram className="h-4 w-4" aria-hidden="true" />
              {business.instagramHandle}
            </a>
            <a href={business.youtube} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm font-bold text-steel transition hover:text-electric">
              <Youtube className="h-4 w-4" aria-hidden="true" />
              YouTube
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.18em] text-navy">Visit</h2>
          <div className="mt-5 grid gap-4 text-sm leading-7 text-steel">
            <p className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{business.address}</span>
            </p>
            <p>
              Timings: <span className="font-black text-navy">{business.timings}</span>
              <br />
              <span>{business.sunday}</span>
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-blue-100 bg-pearl py-5">
        <div className="site-container flex flex-col gap-2 text-xs font-bold text-steel sm:flex-row sm:items-center sm:justify-between">
          <p>(c) 2026 Abstract Knowledge Institute. All rights reserved.</p>
          <p>Online fees payment accepted. Admission guidance is handled through counselling.</p>
        </div>
      </div>
    </footer>
  );
}
