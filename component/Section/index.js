export const CONTAINER_CLASS = "mx-auto w-full max-w-6xl px-6";

// Matches the navbar height (h-16) so anchor jumps land below the sticky navbar.
export const ANCHOR_OFFSET_CLASS = "scroll-mt-16";
export const SECTION_CLASS = `${ANCHOR_OFFSET_CLASS} py-16 md:py-24`;

export const headingIdFor = (id) => `${id}-heading`;

const TONE_CLASS = {
  canvas: "",
  surface: "bg-sand",
};

// "split" puts the heading in a narrow left column, the content to its right.
const LAYOUT_CLASS = {
  split: "grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16",
  stacked: "grid gap-10",
};

export const Section = ({
  id,
  heading,
  tone = "canvas",
  layout = "split",
  children,
}) => {
  const headingId = headingIdFor(id);

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`${SECTION_CLASS} ${TONE_CLASS[tone]}`}
    >
      <div className={`${CONTAINER_CLASS} ${LAYOUT_CLASS[layout]}`}>
        <h2 id={headingId} className="text-2xl font-bold">
          {heading}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  );
};
