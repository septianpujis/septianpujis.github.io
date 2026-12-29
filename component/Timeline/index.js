import { TIMELINE } from "@/app/content";
import { Section } from "../Section";

export const Timeline = () => {
  return (
    <Section id={TIMELINE.id} heading={TIMELINE.heading}>
      <ol className="space-y-10 border-l-2 border-primary">
        {TIMELINE.entries.map((entry, index) => (
          <li key={`${entry.period}-${index}`} className="relative pl-8">
            <span
              aria-hidden="true"
              className="absolute -left-px top-1.5 h-4 w-4 -translate-x-1/2 rounded-full bg-primary"
            />
            <p className="text-sm text-primary">{entry.period}</p>
            <h3 className="mt-1 text-xl font-bold text-secondary">
              {entry.title}
            </h3>
            <p className="text-neutral/70">{entry.organization}</p>
            <p className="mt-2">{entry.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
};
