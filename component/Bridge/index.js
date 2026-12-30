import { getTranslations } from "next-intl/server";

import { BRIDGE } from "@/app/content";
import { Section } from "../Section";

const LEAD_PARAGRAPH_INDEX = 0;
const EMPHASIS_PATTERN = /\*\*(.+?)\*\*/;

const PARAGRAPH_CLASS = {
  lead: "text-2xl font-medium leading-snug md:text-3xl",
  body: "text-lg leading-relaxed text-wine/80",
};

// split() with a capture group puts the **marked** phrases at odd indexes.
const renderEmphasis = (paragraph) =>
  paragraph.split(EMPHASIS_PATTERN).map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-extrabold text-wine">
        {part}
      </strong>
    ) : (
      part
    ),
  );

export const Bridge = async () => {
  const t = await getTranslations("home.bridge");
  const paragraphs = t.raw("paragraphs");

  return (
    <Section
      id={BRIDGE.id}
      heading={t("heading")}
      tone="surface"
      layout="offset"
      isHeadingVisible={false}
    >
      <div className="max-w-3xl space-y-6">
        {paragraphs.map((paragraph, index) => (
          <p
            key={paragraph}
            className={
              index === LEAD_PARAGRAPH_INDEX
                ? PARAGRAPH_CLASS.lead
                : PARAGRAPH_CLASS.body
            }
          >
            {renderEmphasis(paragraph)}
          </p>
        ))}
      </div>
    </Section>
  );
};
