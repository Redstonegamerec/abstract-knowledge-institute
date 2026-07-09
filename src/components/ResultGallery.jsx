import { Award, ImagePlus } from "lucide-react";
import { resultGallery } from "../data/siteData";

function spanClass(index) {
  if (index === 0) return "sm:col-span-2 lg:col-span-2";
  if (index === 3 || index === 6) return "lg:row-span-2";
  return "";
}

function aspectClass(index) {
  if (index === 0 || index === 1) return "aspect-[16/9]";
  if (index === 3 || index === 6) return "aspect-[4/5] lg:h-full lg:aspect-auto";
  return "aspect-[4/3]";
}

export default function ResultGallery({ limit }) {
  const items = limit ? resultGallery.slice(0, limit) : resultGallery;

  return (
    <div className="grid auto-rows-[minmax(220px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <article
          key={item.title}
          className={`group overflow-hidden rounded-[26px] border border-line bg-cloud shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-premium ${spanClass(index)}`}
        >
          <div className={`relative overflow-hidden bg-pearl ${aspectClass(index)}`}>
            {item.image ? (
              <img
                src={item.image}
                alt={item.alt}
                className={[
                  "h-full w-full transition duration-500 group-hover:scale-105",
                  item.tag.toLowerCase().includes("result") ? "object-contain p-3" : "object-cover",
                ].join(" ")}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4 bg-precision-grid bg-[length:34px_34px] p-6 text-center">
                <ImagePlus className="h-10 w-10 text-gold" aria-hidden="true" />
                <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-ink">{item.title}</p>
                <p className="text-xs font-bold leading-5 text-muted">Result photo placeholder - replace with actual student result image.</p>
              </div>
            )}
            <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-line bg-cloud/88 px-3 py-2 text-xs font-extrabold text-ink shadow-soft backdrop-blur">
              <Award className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {item.tag}
            </div>
          </div>
          <div className="p-4">
            <h3 className="font-display text-xl font-semibold text-ink">{item.title}</h3>
          </div>
        </article>
      ))}
    </div>
  );
}
