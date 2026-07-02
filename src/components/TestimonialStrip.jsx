import { Star } from "lucide-react";
import { testimonials } from "../data/siteData";

export default function TestimonialStrip({ limit = 4 }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {testimonials.slice(0, limit).map((review) => (
        <article key={review.name} className="rounded-lg border border-blue-100 bg-white p-5 shadow-soft">
          <div className="flex gap-1 text-gold" aria-label="Five star review">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
            ))}
          </div>
          <p className="mt-4 text-sm leading-7 text-graphite">"{review.quote}"</p>
          <div className="mt-5 border-t border-blue-100 pt-4">
            <p className="font-black text-navy">{review.name}</p>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-steel">{review.detail}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
