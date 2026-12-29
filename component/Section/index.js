export const CONTAINER_CLASS = "mx-auto w-full max-w-5xl px-6";

// Matches the navbar height (h-16) so anchor jumps land below the sticky navbar.
export const ANCHOR_OFFSET_CLASS = "scroll-mt-16";
export const SECTION_CLASS = `${ANCHOR_OFFSET_CLASS} py-20`;

export const headingIdFor = (id) => `${id}-heading`;

const TONE_CLASS = {
  canvas: "",
  surface: "bg-sand",
};

export const Section = ({ id, heading, tone = "canvas", children }) => {
  const headingId = headingIdFor(id);

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`${SECTION_CLASS} ${TONE_CLASS[tone]}`}
    >
      <div className={CONTAINER_CLASS}>
        <h2 id={headingId} className="mb-10 text-2xl font-bold">
          {heading}
        </h2>
        {children}
      </div>
    </section>
  );
};
