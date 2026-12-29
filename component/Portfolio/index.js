import { PORTFOLIO } from "@/app/content";
import { Section } from "../Section";

const PLACEHOLDER_ITEMS = Array.from(
  { length: PORTFOLIO.placeholderCount },
  (_value, index) => index + 1,
);

// First tile is featured: navy, 2x2 on md and up.
const FEATURED_ITEM = 1;

const TILE_STYLE = {
  featured: {
    tile: "bg-navy text-cream md:col-span-2 md:row-span-2",
    media: "aspect-video md:aspect-auto md:flex-1 bg-cream/10",
    title: "text-2xl",
    note: "text-cream/80",
  },
  regular: {
    tile: "bg-sand",
    media: "aspect-video bg-cream/70",
    title: "text-lg",
    note: "text-navy/80",
  },
};

export const Portfolio = () => {
  return (
    <Section id={PORTFOLIO.id} heading={PORTFOLIO.heading} layout="stacked">
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
        {PLACEHOLDER_ITEMS.map((item) => {
          const style =
            item === FEATURED_ITEM ? TILE_STYLE.featured : TILE_STYLE.regular;

          return (
            <li
              key={item}
              className={`flex flex-col rounded-2xl p-4 ${style.tile}`}
            >
              <div aria-hidden="true" className={`rounded-xl ${style.media}`} />
              <h3 className={`mt-4 font-bold ${style.title}`}>
                {`${PORTFOLIO.placeholderTitle} ${item}`}
              </h3>
              <p className={`text-sm ${style.note}`}>
                {PORTFOLIO.placeholderText}
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
};
