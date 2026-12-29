import { PROFILE, SOCIAL_LINKS } from "@/app/content";
import { CONTAINER_CLASS } from "../Section";

const CURRENT_YEAR = new Date().getFullYear();
const PUBLISHED_SOCIAL_LINKS = SOCIAL_LINKS.filter((link) => link.href);

export const Footer = () => {
  return (
    <footer className="border-t border-neutral/20 py-8">
      <div
        className={`${CONTAINER_CLASS} flex flex-col items-center justify-between gap-4 sm:flex-row`}
      >
        <p className="text-sm">{`© ${CURRENT_YEAR} ${PROFILE.name}`}</p>
        <nav aria-label="Social media">
          <ul className="flex gap-6">
            {PUBLISHED_SOCIAL_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-secondary hover:text-primary hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
};
