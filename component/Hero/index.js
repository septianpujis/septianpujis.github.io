import Image from "next/image";

import { HERO, PROFILE } from "@/app/content";
import { ButtonLink } from "../ButtonLink";
import {
  ANCHOR_OFFSET_CLASS,
  CONTAINER_CLASS,
  headingIdFor,
} from "../Section";

const HEADING_ID = headingIdFor(HERO.id);

export const Hero = () => {
  return (
    <section
      id={HERO.id}
      aria-labelledby={HEADING_ID}
      className={`${ANCHOR_OFFSET_CLASS} relative overflow-hidden`}
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <div
        className={`${CONTAINER_CLASS} relative grid items-center gap-14 py-16 md:grid-cols-[3fr_2fr] md:py-24`}
      >
        <div>
          <h1
            id={HEADING_ID}
            className="text-4xl font-bold leading-tight sm:text-5xl"
          >
            {HERO.greeting}{" "}
            <span className="whitespace-nowrap rounded-xl bg-apricot px-2">
              {PROFILE.name}
            </span>
          </h1>
          <p className="mt-5 text-xl font-semibold">{PROFILE.role}</p>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-navy/80">
            {HERO.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href={HERO.primaryCta.href} hasArrow>
              {HERO.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={HERO.secondaryCta.href} variant="secondary">
              {HERO.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[18rem] md:max-w-xs">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-panel bg-apricot"
          />
          <Image
            src={PROFILE.photo.src}
            alt={PROFILE.photo.alt}
            width={PROFILE.photo.size}
            height={PROFILE.photo.size}
            preload
            className="relative aspect-square w-full rounded-panel border-4 border-navy object-cover"
          />
        </div>
      </div>
    </section>
  );
};
