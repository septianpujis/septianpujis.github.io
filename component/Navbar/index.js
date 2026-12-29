import { NAV, PROFILE } from "@/app/content";
import { ButtonLink } from "../ButtonLink";
import { CONTAINER_CLASS } from "../Section";

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-10 border-b border-lime bg-paper/90 backdrop-blur">
      <div className={`${CONTAINER_CLASS} flex h-16 items-center gap-8`}>
        <a href="#hero" className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded-lg bg-wine text-sm font-bold text-paper"
          >
            {PROFILE.monogram}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-bold">{PROFILE.name}</span>
            <span className="hidden text-xs text-wine/80 sm:block">
              {PROFILE.role}
            </span>
          </span>
        </a>
        <nav aria-label={NAV.label} className="ml-auto hidden md:block">
          <ul className="flex gap-8 text-sm font-medium">
            {NAV.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto md:ml-0">
          <ButtonLink href={NAV.cta.href} size="sm">
            {NAV.cta.label}
          </ButtonLink>
        </div>
      </div>
    </header>
  );
};
