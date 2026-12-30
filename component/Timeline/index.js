import { getTranslations } from "next-intl/server";

import { TIMELINE } from "@/app/content";
import { Section } from "../Section";

export const Timeline = async () => {
  const t = await getTranslations("home.timeline");
  const tJobs = await getTranslations("common.jobs");

  return (
    <Section id={TIMELINE.id} heading={t("heading")} layout="offset">
      <ol className="space-y-12 md:space-y-16">
        {TIMELINE.entries.map((entry) => (
          <li
            key={entry.key}
            className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:gap-8"
          >
            <p className="font-semibold text-wine/80">{entry.period}</p>
            <div>
              <h3 className="text-xl font-bold">
                {tJobs(`${entry.key}.title`)}
              </h3>
              <p className="font-medium text-wine/80">
                <a
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-crimson decoration-2 underline-offset-4"
                >
                  {entry.organization}
                </a>
              </p>
              <p className="mt-2 max-w-xl leading-relaxed">
                {tJobs(`${entry.key}.summary`)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
};
