import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { business, navLinks } from "../data/siteData";
import CTAButton from "./CTAButton";
import { useEnquiry } from "./EnquiryContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { openEnquiry } = useEnquiry();
  const location = useLocation();

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-blue-100/80 bg-white/82 shadow-soft backdrop-blur-2xl">
      <nav className="site-container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={closeMenu} aria-label="Abstract Knowledge Institute home">
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg border border-blue-100 bg-white shadow-soft">
            <img
              src="/images/abstract-knowledge-logo.png"
              alt="Abstract Knowledge Institute logo"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-black text-navy sm:text-base">Abstract Knowledge</span>
            <span className="block text-[11px] font-black uppercase tracking-[0.18em] text-gold">Institute</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                [
                  "rounded-lg px-3 py-2 text-sm font-black transition",
                  isActive ? "bg-electric text-white shadow-glow" : "text-steel hover:bg-cloud hover:text-navy",
                ].join(" ")
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${business.tel}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-blue-100 bg-white text-navy shadow-soft transition hover:border-electric/50 hover:text-electric"
            aria-label={`Call ${business.name}`}
            title="Call Now"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <CTAButton onClick={() => openEnquiry()} className="h-11 px-4">
            Book Free Counselling
          </CTAButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-blue-100 bg-white text-navy shadow-soft lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            key={location.pathname}
            className="border-t border-blue-100 bg-white/96 px-4 py-4 shadow-premium backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
          >
            <div className="mx-auto grid max-w-7xl gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    [
                      "rounded-lg px-4 py-3 text-base font-black transition",
                      isActive ? "bg-electric text-white" : "text-steel hover:bg-cloud hover:text-navy",
                    ].join(" ")
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <CTAButton
                  onClick={() => {
                    closeMenu();
                    openEnquiry();
                  }}
                  full
                >
                  Book Free Counselling
                </CTAButton>
                <CTAButton href={`tel:${business.tel}`} variant="secondary" full>
                  Call Now
                </CTAButton>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
