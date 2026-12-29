import { CONTACT, PROFILE, SOCIAL_LINKS } from "@/app/content";
import { ButtonLink } from "../ButtonLink";
import {
  ANCHOR_OFFSET_CLASS,
  CONTAINER_CLASS,
  headingIdFor,
} from "../Section";

const HEADING_ID = headingIdFor(CONTACT.id);
const CURRENT_YEAR = new Date().getFullYear();
const PUBLISHED_SOCIAL_LINKS = SOCIAL_LINKS.filter((link) => link.href);

// The page ends on a wine band; focus outlines turn paper here.
export const Footer = () => {
  return (
    <footer
      id={CONTACT.id}
      aria-labelledby={HEADING_ID}
      className={`${ANCHOR_OFFSET_CLASS} bg-wine text-paper [&_:focus-visible]:outline-paper`}
    >
      <div className={`${CONTAINER_CLASS} pb-10 pt-16 md:pt-24`}>
        <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
          <h2 id={HEADING_ID} className="text-2xl font-bold">
            {CONTACT.heading}
          </h2>
          <div>
            <p className="max-w-xl text-2xl font-semibold leading-snug">
              {CONTACT.text}
            </p>
            {CONTACT.email && (
              <div className="mt-8">
                <ButtonLink href={`mailto:${CONTACT.email}`} variant="light">
                  {CONTACT.buttonLabel}
                </ButtonLink>
              </div>
            )}
            <nav aria-label="Social media" className="mt-10">
              <ul className="flex flex-wrap gap-x-8 gap-y-3">
                {PUBLISHED_SOCIAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline decoration-lime decoration-2 underline-offset-4 hover:text-lime"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <p className="mt-16 border-t border-paper/20 pt-6 text-sm text-paper/70">
          {`© ${CURRENT_YEAR} ${PROFILE.name}`}
        </p>
      </div>
    </footer>
  );
};
