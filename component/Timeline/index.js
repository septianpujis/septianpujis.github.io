import { TIMELINE } from "@/app/content";
import { Section } from "../Section";

export const Timeline = () => {
  return (
    <Section id={TIMELINE.id} heading={TIMELINE.heading}>
      <ol className="space-y-12 border-l-2 border-navy">
        {TIMELINE.entries.map((entry, index) => (
          <li key={`${entry.period}-${index}`} className="relative pl-8">
            <span
              aria-hidden="true"
              className="absolute -left-px top-1 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-navy bg-apricot"
            />
            <p className="inline-block rounded-full border border-navy px-3 py-0.5 text-sm font-medium">
              {entry.period}
            </p>
            <h3 className="mt-3 text-xl font-bold">{entry.title}</h3>
            <p className="font-medium text-navy/80">{entry.organization}</p>
            <p className="mt-2 max-w-2xl leading-relaxed">
              {entry.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
};
