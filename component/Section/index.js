export const CONTAINER_CLASS = "mx-auto w-full max-w-6xl px-6";

const SECTION_CLASS = "py-16 md:py-24";

export const headingIdFor = (id) => `${id}-heading`;

const TONE_CLASS = {
  canvas: "",
  surface: "bg-lime",
};

// "offset": heading on its own row, content below in a right-hand column.
const LAYOUT_CLASS = {
  offset: {
    grid: "grid gap-10 md:grid-cols-[1fr_2fr] md:gap-x-16",
    heading: "md:col-span-2",
    content: "md:col-start-2",
  },
  stacked: { grid: "grid gap-10", heading: "", content: "" },
};

export const Section = ({
  id,
  heading,
  tone = "canvas",
  layout = "stacked",
  isHeadingVisible = true,
  children,
}) => {
  const headingId = headingIdFor(id);

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`${SECTION_CLASS} ${TONE_CLASS[tone]}`}
    >
      <div className={`${CONTAINER_CLASS} ${LAYOUT_CLASS[layout].grid}`}>
        <h2
          id={headingId}
          className={
            isHeadingVisible
              ? `text-2xl font-bold ${LAYOUT_CLASS[layout].heading}`
              : "sr-only"
          }
        >
          {heading}
        </h2>
        <div className={LAYOUT_CLASS[layout].content}>{children}</div>
      </div>
    </section>
  );
};
