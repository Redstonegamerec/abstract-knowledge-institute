import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { business, navLinks } from "../data/siteData";
import CTAButton from "./CTAButton";
import { useEnquiry } from "./EnquiryContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const { openEnquiry } = useEnquiry();
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.path.split("#")[1]).filter(Boolean);
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveHash(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-32% 0px -52% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-cloud/88 backdrop-blur-2xl">
      <nav className="site-container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={closeMenu} aria-label="Abstract Knowledge Institute home">
          <span className="brand-seal h-12 w-12 overflow-hidden p-1.5">
            <img src={business.logo} alt="Abstract Knowledge Institute compass logo" className="h-full w-full rounded-full object-cover" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold text-ink">Abstract Knowledge</span>
            <span className="block text-[11px] font-extrabold uppercase tracking-[0.26em] text-gold">Institute</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              className={[
                "gold-underline py-2 text-sm font-extrabold transition",
                activeHash === `#${link.path.split("#")[1]}` ? "text-ink" : "text-muted hover:text-ink",
              ].join(" ")}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <CTAButton onClick={() => openEnquiry()} className="h-11 px-5">
            Book Free Counselling
          </CTAButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-cloud text-ink shadow-soft lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="border-t border-line bg-cloud px-4 py-5 shadow-premium lg:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mx-auto grid max-w-7xl gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={closeMenu}
                  className={[
                    "rounded-xl border px-4 py-3 text-base font-extrabold",
                    activeHash === `#${link.path.split("#")[1]}`
                      ? "border-gold-soft bg-gold-soft/30 text-ink"
                      : "border-line bg-surface text-ink",
                  ].join(" ")}
                >
                  {link.label}
                </a>
              ))}
              <CTAButton
                onClick={() => {
                  closeMenu();
                  openEnquiry();
                }}
                full
                className="mt-2"
              >
                Book Free Counselling
              </CTAButton>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
