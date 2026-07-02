import {
  BookOpenCheck,
  CalendarCheck,
  ClipboardCheck,
  Home,
  MessagesSquare,
  Presentation,
  Snowflake,
  UsersRound,
} from "lucide-react";

const iconMap = {
  Presentation,
  Snowflake,
  ClipboardCheck,
  BookOpenCheck,
  CalendarCheck,
  MessagesSquare,
  UsersRound,
  Home,
};

export default function FacilityCard({ facility }) {
  const Icon = iconMap[facility.icon] || Presentation;

  return (
    <article className="group h-full rounded-lg border border-blue-100 bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-premium">
      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-gold/20 bg-gold/10 text-gold transition group-hover:scale-105">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-black text-navy">{facility.title}</h3>
      <p className="mt-3 text-sm leading-7 text-steel">{facility.text}</p>
    </article>
  );
}
