import { Instagram, MapPin, Phone, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { business, courses, navLinks } from "../data/siteData";
import CTAButton from "./CTAButton";
import { useEnquiry } from "./EnquiryContext";

export default function Footer() {
  const { openEnquiry } = useEnquiry();

  return (
    <footer className="border-t border-line bg-ink text-white">
      <div className="site-container grid gap-10 py-14 lg:grid-cols-[1.15fr_0.85fr_0.85fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-3" aria-label="Abstract Knowledge Institute home">
            <span className="brand-seal h-12 w-12 overflow-hidden p-1.5">
              <img src={business.logo} alt="Abstract Knowledge Institute compass logo" className="h-full w-full rounded-full object-cover" />
            </span>
            <span>
              <span className="block font-display text-xl font-semibold">Abstract Knowledge</span>
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold-soft">Institute</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/68">
            A premium academic studio and trusted local coaching institute in Geeta Colony for school, CUET and graduation students.
          </p>
          <div className="mt-6">
            <CTAButton onClick={() => openEnquiry()} variant="gold">
              Book Free Counselling
            </CTAButton>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.18em] text-gold-soft">Story</h2>
          <div className="mt-5 grid gap-3">
            {navLinks.map((link) => (
              <a key={link.path} href={link.path} className="text-sm font-bold text-white/68 transition hover:text-gold-soft">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.18em] text-gold-soft">Courses</h2>
          <div className="mt-5 grid gap-3">
            {courses.map((course) => (
              <a key={course.id} href="/#courses" className="text-sm font-bold text-white/68 transition hover:text-gold-soft">
                {course.shortTitle || course.title}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.18em] text-gold-soft">Contact</h2>
          <div className="mt-5 grid gap-4 text-sm leading-7 text-white/68">
            <a href={`tel:${business.tel}`} className="flex items-center gap-3 font-bold transition hover:text-gold-soft">
              <Phone className="h-4 w-4 text-gold-soft" aria-hidden="true" />
              {business.phoneDisplay}
            </a>
            <a href={business.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3 font-bold transition hover:text-gold-soft">
              <Instagram className="h-4 w-4 text-gold-soft" aria-hidden="true" />
              {business.instagramHandle}
            </a>
            <a href={business.youtube} target="_blank" rel="noreferrer" className="flex items-center gap-3 font-bold transition hover:text-gold-soft">
              <Youtube className="h-4 w-4 text-gold-soft" aria-hidden="true" />
              YouTube
            </a>
            <p className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-soft" aria-hidden="true" />
              <span>{business.address}</span>
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="site-container flex flex-col gap-2 text-xs font-bold text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>(c) 2026 Abstract Knowledge Institute. All rights reserved.</p>
          <p>{business.paymentNote}</p>
        </div>
      </div>
    </footer>
  );
}
