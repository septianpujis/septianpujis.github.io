import { PORTFOLIO } from "@/app/content";
import { Section } from "../Section";

const PLACEHOLDER_ITEMS = Array.from(
  { length: PORTFOLIO.placeholderCount },
  (_value, index) => index + 1,
);

export const Portfolio = () => {
  return (
    <Section id={PORTFOLIO.id} heading={PORTFOLIO.heading}>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PLACEHOLDER_ITEMS.map((item) => (
          <li
            key={item}
            className="overflow-hidden rounded-lg border border-dashed border-neutral/30"
          >
            <div aria-hidden="true" className="aspect-video bg-neutral/5" />
            <div className="p-4">
              <h3 className="font-bold text-secondary">
                {`${PORTFOLIO.placeholderTitle} ${item}`}
              </h3>
              <p className="text-sm text-neutral/60">
                {PORTFOLIO.placeholderText}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
