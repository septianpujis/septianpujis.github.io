import { CTA } from "@/app/content";
import { Section } from "../Section";

export const Cta = () => {
  return (
    <Section id={CTA.id} heading={CTA.heading}>
      <p className="mb-6 text-lg">{CTA.text}</p>
      {CTA.email && (
        <a
          href={`mailto:${CTA.email}`}
          className="inline-block rounded-lg bg-primary px-6 py-3 font-bold text-background hover:bg-secondary"
        >
          {CTA.buttonLabel}
        </a>
      )}
    </Section>
  );
};
