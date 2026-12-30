import {
  siClaude,
  siDocker,
  siFramer,
  siGooglechrome,
  siJavascript,
  siModelcontextprotocol,
  siNextdotjs,
  siNodedotjs,
  siNpm,
  siPostgresql,
  siReact,
  siSharp,
  siStorybook,
  siStrapi,
  siTypescript,
} from "simple-icons";

import { getTranslations } from "next-intl/server";

import { TECH_STACK } from "@/app/content";
import { MOTION_CLASS } from "../ButtonLink";

const ICON_BY_NAME = {
  "Next.js": siNextdotjs,
  React: siReact,
  Strapi: siStrapi,
  "Node.js": siNodedotjs,
  PostgreSQL: siPostgresql,
  Docker: siDocker,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Claude: siClaude,
  MCP: siModelcontextprotocol,
  Storybook: siStorybook,
  npm: siNpm,
  Chrome: siGooglechrome,
  sharp: siSharp,
  "Framer Motion": siFramer,
};

// Monochrome on purpose: brand colours would break the palette and its red/green rule.
// fill-[currentColor]: the theme replaces Tailwind's colours, so fill-current does not exist.
export const TechIcon = ({ name, className, isDecorative = false }) => {
  const icon = ICON_BY_NAME[name];

  if (!icon) {
    return null;
  }

  return (
    <svg
      viewBox="0 0 24 24"
      role={isDecorative ? undefined : "img"}
      aria-label={isDecorative ? undefined : name}
      aria-hidden={isDecorative ? "true" : undefined}
      className={`fill-[currentColor] ${className}`}
    >
      {!isDecorative && <title>{name}</title>}
      <path d={icon.path} />
    </svg>
  );
};

// Name shows as a chip below the icon on hover; it stays in the DOM, so screen readers always read it.
const LABEL_CLASS =
  "pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-lime px-3 py-1 text-xs font-semibold text-wine opacity-0 transition-opacity duration-150 group-hover:opacity-100";

export const StackIcons = ({ names, label, className, iconClassName }) => {
  return (
    <ul
      aria-label={label}
      className={`flex flex-wrap items-center justify-center px-6 ${className}`}
    >
      {names.map((name) => (
        <li key={name}>
          <TechIcon name={name} className={iconClassName} />
        </li>
      ))}
    </ul>
  );
};

export const TechStack = async () => {
  const t = await getTranslations("common.techStack");

  return (
    <ul
      aria-label={t("label")}
      className="flex flex-wrap items-center gap-x-10 gap-y-6"
    >
      {TECH_STACK.map((name) => (
        <li key={name} className="group relative">
          <TechIcon
            name={name}
            isDecorative
            className={`h-9 w-9 text-paper md:h-10 md:w-10 ${MOTION_CLASS} motion-safe:group-hover:scale-110`}
          />
          <span className={LABEL_CLASS}>{name}</span>
        </li>
      ))}
    </ul>
  );
};
