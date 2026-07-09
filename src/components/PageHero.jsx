import { motion } from "framer-motion";
import CTAButton from "./CTAButton";
import { business } from "../data/siteData";
import { useEnquiry } from "./EnquiryContext";

export default function PageHero({ eyebrow, title, text, image, alt, children }) {
  const { openEnquiry } = useEnquiry();
  const isPortraitCutout = image?.includes("cutout");

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="absolute inset-0 hero-grid" aria-hidden="true" />
      <div className="site-container relative grid gap-10 pb-16 pt-10 lg:grid-cols-[1.03fr_0.97fr] lg:items-center lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-gold">{eyebrow}</p>
          <h1 className="text-balance text-4xl font-black leading-[1.02] text-navy sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-steel sm:text-xl">{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTAButton onClick={() => openEnquiry()}>Book Free Counselling</CTAButton>
            <CTAButton href={`tel:${business.tel}`} variant="secondary">
              Call Now
            </CTAButton>
          </div>
          {children ? <div className="mt-8">{children}</div> : null}
        </motion.div>

        <motion.div
          className="rounded-lg border border-white/80 bg-white/70 p-3 shadow-premium backdrop-blur"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className={[
              "relative aspect-[4/3] overflow-hidden rounded-lg",
              isPortraitCutout ? "bg-gradient-to-br from-white via-pearl to-cloud" : "bg-cloud",
            ].join(" ")}
          >
            {image ? (
              <img
                src={image}
                alt={alt}
                className={[
                  "h-full w-full",
                  isPortraitCutout ? "object-contain object-bottom px-5 pt-5" : "object-cover",
                ].join(" ")}
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-precision-grid bg-[length:36px_36px] text-center text-sm font-black uppercase tracking-[0.22em] text-steel">
                Replace with page photo
              </div>
            )}
            <div className="absolute inset-x-4 bottom-4 rounded-lg border border-white/70 bg-white/82 p-4 shadow-soft backdrop-blur">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-electric">Smart learning</p>
              <p className="mt-1 text-lg font-black text-navy">Personal attention. Stronger results.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
