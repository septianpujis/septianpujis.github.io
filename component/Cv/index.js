import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";

import { CV, CV_HREF, PROFILE } from "@/app/content";
import { localizedPath } from "@/i18n/routing";
import { LanguageSwitcher } from "../LanguageSwitcher";
import { PrintButton } from "./PrintButton";

const URL_PREFIX_PATTERN = /^(https?:\/\/)?(www\.)?/;
const TRAILING_SLASH_PATTERN = /\/$/;
const PHOTO_SIZE_CLASS = "h-[46mm] w-[46mm]";
// Header and sheet share one column split, so the name lines up with the main column.
const SHEET_COLUMNS_CLASS = "grid-cols-[70mm_1fr]";
const TEXT_LINK_CLASS = "underline-offset-2 hover:underline";

// Recruiters read "linkedin.com/in/…", ATS parsers keep it as plain text.
const displayUrl = (url) =>
  url.replace(URL_PREFIX_PATTERN, "").replace(TRAILING_SLASH_PATTERN, "");

const SidebarSection = ({ heading, children }) => (
  <section className="mt-[7mm] first:mt-0">
    <h2 className="border-b-2 border-wine pb-[1.5mm] text-[10.5pt] font-extrabold uppercase tracking-[0.18em]">
      {heading}
    </h2>
    <div className="mt-[3mm]">{children}</div>
  </section>
);

const MainSection = ({ heading, children }) => (
  <section className="relative mt-[6mm] border-l-2 border-wine/25 pl-[6mm] first:mt-0">
    <span
      aria-hidden="true"
      className="absolute -left-[2.1mm] top-[0.6mm] h-[3.6mm] w-[3.6mm] rounded-full bg-wine"
    />
    <h2 className="border-b-2 border-wine pb-[1.5mm] text-[11pt] font-extrabold uppercase tracking-[0.18em]">
      {heading}
    </h2>
    <div className="mt-[3mm] space-y-[3.5mm]">{children}</div>
  </section>
);

const EntryHeader = ({ title, entry }) => (
  <div className="relative">
    <span
      aria-hidden="true"
      className="absolute -left-[7.6mm] top-[1.4mm] h-[2.4mm] w-[2.4mm] rounded-full border-2 border-wine bg-paper"
    />
    <div className="flex items-baseline justify-between gap-4">
      <h3 className="text-[10.5pt] font-bold">
        <a href={entry.url} className={TEXT_LINK_CLASS}>
          {entry.organization}
        </a>
      </h3>
      <p className="shrink-0 text-[9pt] font-semibold">{entry.period}</p>
    </div>
    <p className="text-[9.5pt] font-medium text-wine/80">{title}</p>
  </div>
);

const ContactList = async () => {
  const t = await getTranslations("cv.contact.labels");
  const items = CV.contactItems.filter((item) => item.value);

  return (
    <dl className="space-y-[2mm] text-[8.5pt]">
      {items.map((item) => (
        <div key={item.key}>
          <dt className="font-bold">{t(item.key)}</dt>
          <dd className="break-words">
            {item.href ? (
              <a href={item.href} className={TEXT_LINK_CLASS}>
                {displayUrl(item.value)}
              </a>
            ) : (
              item.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
};

const SkillGroups = async () => {
  const t = await getTranslations("cv.skills.groups");

  return (
    <div className="space-y-[3mm] text-[8.5pt]">
      {CV.skillGroups.map((group) => (
        <div key={group.key}>
          <h3 className="font-bold">{t(group.key)}</h3>
          <p className="leading-snug">{group.items.join(", ")}</p>
        </div>
      ))}
    </div>
  );
};

const ReferenceList = async () => {
  const t = await getTranslations("cv.contact.labels");

  return (
    <div className="space-y-[3mm] text-[8.5pt]">
      {CV.references.map((reference) => (
        <div key={reference.email}>
          <h3 className="font-bold">{reference.name}</h3>
          <p className="leading-snug">
            {reference.organization} / {reference.role}
          </p>
          <p className="break-words">
            <span className="font-bold">{t("email")}:</span>{" "}
            <a href={`mailto:${reference.email}`} className={TEXT_LINK_CLASS}>
              {reference.email}
            </a>
          </p>
        </div>
      ))}
    </div>
  );
};

const Sidebar = async () => {
  const t = await getTranslations("cv");

  return (
    <aside className="bg-lime px-[8mm] pb-[10mm] pt-[30mm]">
      <SidebarSection heading={t("contact.heading")}>
        <ContactList />
      </SidebarSection>
      <SidebarSection heading={t("skills.heading")}>
        <SkillGroups />
      </SidebarSection>
      {CV.languages.length > 0 && (
        <SidebarSection heading={t("languages.heading")}>
          <ul className="space-y-[1mm] text-[8.5pt]">
            {CV.languages.map((language) => (
              <li key={language}>{language}</li>
            ))}
          </ul>
        </SidebarSection>
      )}
      {CV.references.length > 0 && (
        <SidebarSection heading={t("references.heading")}>
          <ReferenceList />
        </SidebarSection>
      )}
    </aside>
  );
};

const MainColumn = async () => {
  const t = await getTranslations("cv");
  const tJobs = await getTranslations("common.jobs");
  const bulletsFor = (key) =>
    t.has(`experience.bullets.${key}`)
      ? t.raw(`experience.bullets.${key}`)
      : [tJobs(`${key}.summary`)];

  return (
    <div className="px-[9mm] pb-[10mm] pt-[9mm]">
      <MainSection heading={t("profile.heading")}>
        <p className="text-[9pt] leading-relaxed">{t("profile.text")}</p>
      </MainSection>

      <MainSection heading={t("experience.heading")}>
        {CV.experience.map((entry) => (
          <article key={entry.key}>
            <EntryHeader entry={entry} title={tJobs(`${entry.key}.title`)} />
            <ul className="mt-[1.5mm] list-disc space-y-[0.8mm] pl-[4.5mm] text-[8.8pt] leading-snug">
              {bulletsFor(entry.key).map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </MainSection>

      <MainSection heading={t("education.heading")}>
        {CV.education.map((entry) => (
          <article key={entry.key}>
            <EntryHeader entry={entry} title={tJobs(`${entry.key}.title`)} />
          </article>
        ))}
      </MainSection>
    </div>
  );
};

const Toolbar = async () => {
  const t = await getTranslations("cv");
  const homeHref = localizedPath("/", await getLocale());

  return (
    <div className="mx-auto mb-6 flex w-[210mm] max-w-full flex-wrap items-center justify-between gap-4 print:hidden">
      <Link
        href={homeHref}
        className="font-semibold underline underline-offset-4"
      >
        {t("backLabel")}
      </Link>
      <div className="flex items-center gap-4">
        <LanguageSwitcher href={CV_HREF} />
        <p className="text-sm text-wine/80">{t("printHint")}</p>
        <PrintButton label={t("printLabel")} />
      </div>
    </div>
  );
};

// One A4 sheet; the DOM order (header, sidebar, main) is the order ATS parsers read.
export const CvSheet = async () => {
  const tProfile = await getTranslations("common.profile");

  return (
    <div className="min-h-screen bg-wine/10 px-4 py-10 print:bg-paper print:p-0">
      <Toolbar />
      <article
        className={`mx-auto grid min-h-[297mm] w-[210mm] grid-rows-[auto_1fr] overflow-hidden bg-paper shadow-2xl print:shadow-none ${SHEET_COLUMNS_CLASS}`}
      >
        <header
          className={`relative col-span-2 grid h-[42mm] bg-wine text-paper ${SHEET_COLUMNS_CLASS}`}
        >
          <Image
            src={PROFILE.photos.square.src}
            alt={tProfile("photoAlt")}
            width={PROFILE.photos.square.width}
            height={PROFILE.photos.square.height}
            preload
            className={`absolute left-[12mm] top-[12mm] z-10 rounded-full border-[1.5mm] border-paper object-cover ${PHOTO_SIZE_CLASS}`}
          />
          <div className="col-start-2 flex flex-col justify-center px-[9mm]">
            <h1 className="text-[30pt] font-extrabold uppercase leading-none tracking-wide">
              {PROFILE.name}
            </h1>
            <p className="mt-[3mm] text-[13pt] font-medium uppercase tracking-[0.12em] text-lime">
              {tProfile("role")}
            </p>
          </div>
        </header>
        <Sidebar />
        <MainColumn />
      </article>
    </div>
  );
};
