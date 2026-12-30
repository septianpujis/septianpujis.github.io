import { getTranslations } from "next-intl/server";

import { PORTFOLIO } from "@/app/content";
import { MOTION_CLASS } from "../ButtonLink";
import { ProjectDialog } from "../ProjectDialog";
import { Section } from "../Section";
import { StackIcons } from "../TechStack";

// Tiles grow less than buttons: they are large, so a small scale already reads.
const TILE_FEEDBACK_CLASS = `${MOTION_CLASS} motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98] active:brightness-90`;

// First tile is featured: wine, 2x2 on md and up.
const FEATURED_INDEX = 0;

const TILE_STYLE = {
  featured: {
    tile: "bg-wine text-paper md:col-span-2 md:row-span-2",
    media: "aspect-video md:aspect-auto md:flex-1 bg-paper/10",
    icons: "text-lime gap-10",
    icon: "h-16 w-16 md:h-24 md:w-24",
    title: "text-2xl",
    note: "text-paper/80",
  },
  regular: {
    tile: "bg-lime",
    media: "aspect-video bg-teal",
    icons: "text-wine gap-5",
    icon: "h-12 w-12",
    title: "text-lg",
    note: "text-wine/80",
  },
};

export const Portfolio = async () => {
  const t = await getTranslations("home.portfolio");
  const projects = PORTFOLIO.items.map((item) => ({
    ...item,
    title: t(`items.${item.key}.title`),
    text: t(`items.${item.key}.text`),
    details: t.raw(`items.${item.key}.details`),
  }));

  return (
    <Section id={PORTFOLIO.id} heading={t("heading")}>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
        {projects.map((item, index) => {
          const style =
            index === FEATURED_INDEX ? TILE_STYLE.featured : TILE_STYLE.regular;

          return (
            <li
              key={item.key}
              className={`relative flex cursor-pointer flex-col rounded-2xl p-4 ${TILE_FEEDBACK_CLASS} ${style.tile}`}
            >
              <div
                className={`relative grid place-items-center rounded-xl ${style.media}`}
              >
                <StackIcons
                  names={item.stack}
                  label={t("stackLabel")}
                  className={style.icons}
                  iconClassName={style.icon}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-paper text-wine"
                >
                  {/* An SVG plus centres exactly; the font's "+" glyph sits low. */}
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
                    <path
                      d="M8 2v12M2 8h12"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </div>
              <ProjectDialog
                project={item}
                closeLabel={t("closeLabel")}
                linksLabel={t("linksLabel")}
                stackLabel={t("stackLabel")}
                titleClassName={`mt-4 font-bold ${style.title}`}
              />
              <p className={`text-sm ${style.note}`}>{item.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
};
