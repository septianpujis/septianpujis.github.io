// Folder name llms.txt gives the export its file name; format per https://llmstxt.org.
import { toAbsoluteUrl } from "@/app/absolute-url";
import {
  CV,
  LLMS_TXT,
  PORTFOLIO,
  PROFILE,
  SITE_META,
  SITE_PAGES,
  TIMELINE,
} from "@/app/content";

// output: "export" refuses the route without force-static.
export const dynamic = "force-static";

const toMarkdownLink = ({ label, href }) => `[${label}](${href})`;

const formatPage = (page) =>
  `- ${toMarkdownLink({ label: page.label, href: toAbsoluteUrl(page.path) })}: ${page.note}`;

const formatProject = (project) => {
  const liveSites = project.links.length
    ? ` ${PORTFOLIO.linksLabel}: ${project.links.map(toMarkdownLink).join(", ")}.`
    : "";
  return `- ${project.title}: ${project.text}${liveSites}`;
};

const formatTimelineEntry = (entry) => {
  const description = entry.description ? ` ${entry.description}` : "";
  return `- ${entry.period}, ${entry.title}, ${entry.organization}.${description}`;
};

const formatSkillGroup = (group) =>
  `- ${group.label}: ${group.items.join(", ")}`;

const formatContact = (item) =>
  `- ${item.label}: ${toMarkdownLink({ label: item.value, href: item.href })}`;

const formatList = (items, formatItem) => items.map(formatItem).join("\n");

const buildLlmsText = () => {
  const sections = [
    `# ${PROFILE.name}`,
    `> ${SITE_META.description}`,
    CV.profile.text,
    `## ${LLMS_TXT.pagesHeading}`,
    formatList(SITE_PAGES, formatPage),
    `## ${PORTFOLIO.heading}`,
    formatList(PORTFOLIO.items, formatProject),
    `## ${TIMELINE.heading}`,
    formatList(TIMELINE.entries, formatTimelineEntry),
    `## ${CV.skills.heading}`,
    formatList(CV.skills.groups, formatSkillGroup),
    `## ${CV.contact.heading}`,
    formatList(
      CV.contact.items.filter((item) => item.value),
      formatContact,
    ),
  ];
  return `${sections.join("\n\n")}\n`;
};

export async function GET() {
  return new Response(buildLlmsText(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
