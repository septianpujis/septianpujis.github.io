import { CTA } from "@/app/content";
import { ButtonLink } from "../ButtonLink";
import { CONTAINER_CLASS, SECTION_CLASS, headingIdFor } from "../Section";

const HEADING_ID = headingIdFor(CTA.id);

export const Cta = () => {
  return (
    <section id={CTA.id} aria-labelledby={HEADING_ID} className={SECTION_CLASS}>
      <div className={CONTAINER_CLASS}>
        <div className="rounded-panel bg-navy px-8 py-14 text-cream sm:px-14 [&_:focus-visible]:outline-cream">
          <h2 id={HEADING_ID} className="text-2xl font-bold sm:text-3xl">
            {CTA.heading}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-cream/80">
            {CTA.text}
          </p>
          {CTA.email && (
            <div className="mt-8">
              <ButtonLink href={`mailto:${CTA.email}`} hasArrow>
                {CTA.buttonLabel}
              </ButtonLink>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
