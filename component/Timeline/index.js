import { TIMELINE } from "@/app/content";
import { Section } from "../Section";

export const Timeline = () => {
  return (
    <Section id={TIMELINE.id} heading={TIMELINE.heading}>
      <ol className="space-y-10">
        {TIMELINE.entries.map((entry, index) => (
          <li
            key={`${entry.period}-${index}`}
            className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:gap-8"
          >
            <p className="flex items-center gap-3 font-semibold text-wine/80 sm:items-start">
              {entry.period}
              {entry.isCurrent && (
                <span
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 rounded-full bg-crimson sm:mt-1.5"
                />
              )}
            </p>
            <div>
              <h3 className="text-xl font-bold">{entry.title}</h3>
              <p className="font-medium text-wine/80">{entry.organization}</p>
              <p className="mt-2 max-w-xl leading-relaxed">
                {entry.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
};
