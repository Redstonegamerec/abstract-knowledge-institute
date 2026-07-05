import { Star } from "lucide-react";
import { testimonials } from "../data/siteData";

export default function TestimonialStrip({ limit = 4 }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {testimonials.slice(0, limit).map((review) => (
        <article key={review.name} className="rounded-[24px] border border-line bg-cloud p-5 shadow-soft">
          <div className="flex gap-1 text-gold" aria-label="Five star review">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
            ))}
          </div>
          <p className="mt-4 text-sm font-semibold leading-7 text-muted">"{review.quote}"</p>
          <div className="mt-5 border-t border-line pt-4">
            <p className="font-extrabold text-ink">{review.name}</p>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-muted">{review.detail}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
