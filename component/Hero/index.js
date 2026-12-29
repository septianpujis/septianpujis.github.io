import Image from "next/image";

import { HERO, PROFILE } from "@/app/content";
import { ButtonLink } from "../ButtonLink";
import {
  ANCHOR_OFFSET_CLASS,
  CONTAINER_CLASS,
  headingIdFor,
} from "../Section";

const HEADING_ID = headingIdFor(HERO.id);
const NAME_LINES = PROFILE.name.split(" ");
// The one highlight in the hero: a crimson underline on the last name line.
const UNDERLINED_LINE_INDEX = NAME_LINES.length - 1;
const UNDERLINE_CLASS =
  "underline decoration-crimson decoration-4 underline-offset-8 md:decoration-8";

export const Hero = () => {
  return (
    <section
      id={HERO.id}
      aria-labelledby={HEADING_ID}
      className={`${ANCHOR_OFFSET_CLASS} relative overflow-hidden`}
    >
      <div
        className={`${CONTAINER_CLASS} grid items-end gap-12 pt-14 md:grid-cols-[1fr_auto] md:pt-24`}
      >
        <div className="md:pb-16">
          <h1 id={HEADING_ID} className="text-display font-extrabold">
            {NAME_LINES.map((line, index) => (
              <span
                key={line}
                className={`block ${index === UNDERLINED_LINE_INDEX ? UNDERLINE_CLASS : ""}`}
              >
                {index > 0 && " "}
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-8 text-xl font-semibold">{PROFILE.role}</p>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-wine/80">
            {HERO.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href={HERO.primaryCta.href}>
              {HERO.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={HERO.secondaryCta.href} variant="secondary">
              {HERO.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>

        {/* The card hangs over the wine band; its paper frame shows there. */}
        <div className="relative z-20 mx-auto -mb-16 w-56 rounded-3xl bg-paper p-2 md:-mb-20 md:w-72">
          <Image
            src={PROFILE.photo.src}
            alt={PROFILE.photo.alt}
            width={PROFILE.photo.size}
            height={PROFILE.photo.size}
            preload
            className="aspect-[9/16] w-full rounded-2xl object-cover"
          />
        </div>
      </div>
      <div aria-hidden="true" className="relative z-10 h-24 bg-wine md:h-28" />
    </section>
  );
};
