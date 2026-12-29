export const CONTAINER_CLASS = "mx-auto w-full max-w-4xl px-6";

export const Section = ({ id, heading, children }) => {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="py-16">
      <div className={CONTAINER_CLASS}>
        <h2 id={headingId} className="mb-8 text-3xl font-bold text-secondary">
          {heading}
        </h2>
        {children}
      </div>
    </section>
  );
};
