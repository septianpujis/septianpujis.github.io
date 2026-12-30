// Folder name llms.txt gives the export its file name; format per https://llmstxt.org.
import { getTranslations } from "next-intl/server";

import { localizedUrl } from "@/app/absolute-url";
import { CV, PORTFOLIO, PROFILE, SITE_PAGES, TIMELINE } from "@/app/content";
import { routing } from "@/i18n/routing";

// output: "export" refuses the route without force-static.
export const dynamic = "force-static";

// The summary is in the default language; the page list names every language version.
const LOCALE = routing.defaultLocale;

const toMarkdownLink = ({ label, href }) => `[${label}](${href})`;

const formatList = (items, formatItem) => items.map(formatItem).join("\n");

const buildPageLines = async () => {
  const lines = await Promise.all(
    routing.locales.map(async (locale) => {
      const t = await getTranslations({ locale, namespace: "common" });
      return SITE_PAGES.map((page) => {
        const link = toMarkdownLink({
          label: `${t(`sitePages.${page.key}.label`)} (${t(`languageSwitcher.names.${locale}`)})`,
          href: localizedUrl(page.href, locale),
        });
        return `- ${link}: ${t(`sitePages.${page.key}.note`)}`;
      });
    }),
  );
  return lines.flat().join("\n");
};

const buildLlmsText = async () => {
  const t = await getTranslations({ locale: LOCALE });
  const projectLine = (project) => {
    const base = `- ${t(`home.portfolio.items.${project.key}.title`)}: ${t(`home.portfolio.items.${project.key}.text`)}`;
    return project.links.length
      ? `${base} ${t("home.portfolio.linksLabel")}: ${project.links.map(toMarkdownLink).join(", ")}.`
      : base;
  };
  const timelineLine = (entry) =>
    `- ${entry.period}, ${t(`common.jobs.${entry.key}.title`)}, ${toMarkdownLink({ label: entry.organization, href: entry.url })}. ${t(`common.jobs.${entry.key}.summary`)}`;
  const skillLine = (group) =>
    `- ${t(`cv.skills.groups.${group.key}`)}: ${group.items.join(", ")}`;
  const contactLine = (item) =>
    `- ${t(`cv.contact.labels.${item.key}`)}: ${toMarkdownLink({ label: item.value, href: item.href })}`;

  const sections = [
    `# ${PROFILE.name}`,
    `> ${t("common.metadata.description")}`,
    t("cv.profile.text"),
    `## ${t("common.sitePages.heading")}`,
    await buildPageLines(),
    `## ${t("home.portfolio.heading")}`,
    formatList(PORTFOLIO.items, projectLine),
    `## ${t("home.timeline.heading")}`,
    formatList(TIMELINE.entries, timelineLine),
    `## ${t("cv.skills.heading")}`,
    formatList(CV.skillGroups, skillLine),
    `## ${t("cv.contact.heading")}`,
    formatList(
      CV.contactItems.filter((item) => item.value),
      contactLine,
    ),
  ];
  return `${sections.join("\n\n")}\n`;
};

export async function GET() {
  return new Response(await buildLlmsText(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
