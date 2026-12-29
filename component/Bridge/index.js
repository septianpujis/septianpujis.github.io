import { BRIDGE } from "@/app/content";
import { Section } from "../Section";

const LEAD_PARAGRAPH_INDEX = 0;

export const Bridge = () => {
  return (
    <Section id={BRIDGE.id} heading={BRIDGE.heading} tone="surface">
      <div className="max-w-2xl space-y-5">
        {BRIDGE.paragraphs.map((paragraph, index) => (
          <p
            key={paragraph}
            className={
              index === LEAD_PARAGRAPH_INDEX
                ? "text-2xl font-semibold leading-snug"
                : "leading-relaxed"
            }
          >
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
};
