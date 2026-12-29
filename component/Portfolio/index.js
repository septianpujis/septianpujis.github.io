import { PORTFOLIO } from "@/app/content";
import { Section } from "../Section";

const PLACEHOLDER_ITEMS = Array.from(
  { length: PORTFOLIO.placeholderCount },
  (_value, index) => index + 1,
);

// The first card is the featured one: navy keeps the page's colour balance.
const FEATURED_ITEM = 1;

const CARD_TONE = {
  featured: {
    card: "bg-navy text-cream",
    media: "bg-cream/10",
    badge: "bg-apricot text-navy",
  },
  regular: {
    card: "bg-sand",
    media: "bg-cream/70",
    badge: "border border-navy",
  },
};

export const Portfolio = () => {
  return (
    <Section id={PORTFOLIO.id} heading={PORTFOLIO.heading}>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PLACEHOLDER_ITEMS.map((item) => {
          const tone = item === FEATURED_ITEM ? CARD_TONE.featured : CARD_TONE.regular;

          return (
            <li key={item} className={`rounded-2xl p-4 ${tone.card}`}>
              <div
                aria-hidden="true"
                className={`aspect-video rounded-xl ${tone.media}`}
              />
              <h3 className="mt-4 text-lg font-bold">
                {`${PORTFOLIO.placeholderTitle} ${item}`}
              </h3>
              <p
                className={`mt-3 inline-block rounded-full px-3 py-0.5 text-sm font-medium ${tone.badge}`}
              >
                {PORTFOLIO.placeholderText}
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
};
