import { BRIDGE } from "@/app/content";
import { Section } from "../Section";

export const Bridge = () => {
  return (
    <Section id={BRIDGE.id} heading={BRIDGE.heading} tone="surface">
      <div className="max-w-2xl space-y-4 leading-relaxed">
        {BRIDGE.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
};
