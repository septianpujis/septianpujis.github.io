import Image from "next/image";
import { Fragment } from "react";

import { getLocale, getTranslations } from "next-intl/server";

import { HERO, PROFILE } from "@/app/content";
import { localizedPath } from "@/i18n/routing";
import { ButtonLink } from "../ButtonLink";
import { CONTAINER_CLASS, headingIdFor } from "../Section";
import { TechStack } from "../TechStack";

const HEADING_ID = headingIdFor(HERO.id);
const NAME_LINES = PROFILE.name.split(" ");
const UNDERLINE_CLASS =
  "underline decoration-crimson decoration-4 underline-offset-4 md:decoration-8 md:underline-offset-8";

const renderNameLine = (line) => {
  if (!HERO.underlinedPart || !line.startsWith(HERO.underlinedPart)) {
    return line;
  }

  return (
    <>
      <span className={UNDERLINE_CLASS}>{HERO.underlinedPart}</span>
      {line.slice(HERO.underlinedPart.length)}
    </>
  );
};

export const Hero = async () => {
  const t = await getTranslations("home.hero");
  const tProfile = await getTranslations("common.profile");
  const primaryCtaHref = localizedPath(HERO.primaryCtaHref, await getLocale());

  return (
    <section
      id={HERO.id}
      aria-labelledby={HEADING_ID}
      className="relative overflow-hidden"
    >
      <div
        className={`${CONTAINER_CLASS} grid items-end gap-16 pt-14 md:grid-cols-[1fr_auto] md:pt-24`}
      >
        <div className="md:pb-28">
          <h1
            id={HEADING_ID}
            className="text-display font-extrabold md:whitespace-nowrap"
          >
            {NAME_LINES.map((line, index) => (
              <Fragment key={line}>
                {index > 0 && " "}
                <span className="block md:inline">{renderNameLine(line)}</span>
              </Fragment>
            ))}
          </h1>
          <p className="mt-8 text-xl font-semibold">{tProfile("role")}</p>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-wine/80">
            {t("summary")}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href={primaryCtaHref}>{t("primaryCta")}</ButtonLink>
            <ButtonLink href={HERO.secondaryCtaHref} variant="secondary">
              {t("secondaryCta")}
            </ButtonLink>
          </div>
        </div>

        {/* The card hangs over the wine band; its paper frame shows there. */}
        <div className="relative z-20 mx-auto -mb-16 w-60 rounded-3xl bg-paper p-2 md:-mb-20 md:w-80 shadow-card">
          <Image
            src={PROFILE.photos.hero.src}
            alt={tProfile("photoAlt")}
            width={PROFILE.photos.hero.width}
            height={PROFILE.photos.hero.height}
            preload
            className="aspect-[3/4] w-full rounded-2xl object-cover"
          />
        </div>
      </div>
      {/* Mobile: top padding clears the card's overlap. Desktop: right padding keeps the row beside it. */}
      <div className="relative z-10 bg-wine pb-8 pt-24 md:h-28 md:py-0">
        <div className={`${CONTAINER_CLASS} flex h-full items-center md:pr-96`}>
          <TechStack />
        </div>
      </div>
    </section>
  );
};
