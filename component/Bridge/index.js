import { BRIDGE } from "@/app/content";
import { Section } from "../Section";

export const Bridge = () => {
  return (
    <Section id={BRIDGE.id} heading={BRIDGE.heading}>
      <div className="space-y-4 text-lg leading-relaxed">
        {BRIDGE.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
};
