import Image from "next/image";
import Link from "next/link";

import { CV, PROFILE } from "@/app/content";
import { PrintButton } from "./PrintButton";

const URL_PREFIX_PATTERN = /^(https?:\/\/)?(www\.)?/;
const TRAILING_SLASH_PATTERN = /\/$/;
const PHOTO_SIZE_CLASS = "h-[46mm] w-[46mm]";
// Header and sheet share one column split, so the name lines up with the main column.
const SHEET_COLUMNS_CLASS = "grid-cols-[70mm_1fr]";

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

const EntryHeader = ({ title, organization, period }) => (
  <div className="relative">
    <span
      aria-hidden="true"
      className="absolute -left-[7.6mm] top-[1.4mm] h-[2.4mm] w-[2.4mm] rounded-full border-2 border-wine bg-paper"
    />
    <div className="flex items-baseline justify-between gap-4">
      <h3 className="text-[10.5pt] font-bold">{organization}</h3>
      <p className="shrink-0 text-[9pt] font-semibold">{period}</p>
    </div>
    <p className="text-[9.5pt] font-medium text-wine/80">{title}</p>
  </div>
);

const ContactList = () => {
  const items = CV.contact.items.filter((item) => item.value);

  return (
    <dl className="space-y-[2mm] text-[8.5pt]">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="font-bold">{item.label}</dt>
          <dd className="break-words">
            {item.href ? (
              <a
                href={item.href}
                className="underline-offset-2 hover:underline"
              >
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

const SkillGroups = () => (
  <div className="space-y-[3mm] text-[8.5pt]">
    {CV.skills.groups.map((group) => (
      <div key={group.label}>
        <h3 className="font-bold">{group.label}</h3>
        <p className="leading-snug">{group.items.join(", ")}</p>
      </div>
    ))}
  </div>
);

const Sidebar = () => (
  <aside className="bg-lime px-[8mm] pb-[10mm] pt-[30mm]">
    <SidebarSection heading={CV.contact.heading}>
      <ContactList />
    </SidebarSection>
    <SidebarSection heading={CV.skills.heading}>
      <SkillGroups />
    </SidebarSection>
    {CV.languages.items.length > 0 && (
      <SidebarSection heading={CV.languages.heading}>
        <ul className="space-y-[1mm] text-[8.5pt]">
          {CV.languages.items.map((language) => (
            <li key={language}>{language}</li>
          ))}
        </ul>
      </SidebarSection>
    )}
  </aside>
);

const MainColumn = () => (
  <div className="px-[9mm] pb-[10mm] pt-[9mm]">
    <MainSection heading={CV.profile.heading}>
      <p className="text-[9pt] leading-relaxed">{CV.profile.text}</p>
    </MainSection>

    <MainSection heading={CV.experience.heading}>
      {CV.experience.entries.map((entry) => (
        <article key={entry.organization}>
          <EntryHeader {...entry} />
          <ul className="mt-[1.5mm] list-disc space-y-[0.8mm] pl-[4.5mm] text-[8.8pt] leading-snug">
            {entry.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </article>
      ))}
    </MainSection>

    <MainSection heading={CV.projects.heading}>
      {CV.projects.items.map((project) => (
        <article key={project.title} className="text-[8.8pt] leading-snug">
          <h3 className="text-[10pt] font-bold">{project.title}</h3>
          <p>{project.text}</p>
        </article>
      ))}
    </MainSection>

    <MainSection heading={CV.education.heading}>
      {CV.education.entries.map((entry) => (
        <article key={entry.title}>
          <EntryHeader {...entry} />
        </article>
      ))}
    </MainSection>
  </div>
);

const Toolbar = () => (
  <div className="mx-auto mb-6 flex w-[210mm] max-w-full flex-wrap items-center justify-between gap-4 print:hidden">
    <Link
      href={CV.backLink.href}
      className="font-semibold underline underline-offset-4"
    >
      {CV.backLink.label}
    </Link>
    <div className="flex items-center gap-4">
      <p className="text-sm text-wine/80">{CV.printHint}</p>
      <PrintButton label={CV.printLabel} />
    </div>
  </div>
);

// One A4 sheet; the DOM order (header, sidebar, main) is the order ATS parsers read.
export const CvSheet = () => (
  <div className="min-h-screen bg-wine/10 px-4 py-10 print:bg-paper print:p-0">
    <Toolbar />
    <article
      className={`mx-auto grid min-h-[297mm] w-[210mm] grid-rows-[auto_1fr] overflow-hidden bg-paper shadow-2xl print:shadow-none ${SHEET_COLUMNS_CLASS}`}
    >
      <header
        className={`relative col-span-2 grid h-[42mm] bg-wine text-paper ${SHEET_COLUMNS_CLASS}`}
      >
        <Image
          src={PROFILE.photo.src}
          alt={PROFILE.photo.alt}
          width={PROFILE.photo.size}
          height={PROFILE.photo.size}
          preload
          className={`absolute left-[12mm] top-[12mm] z-10 rounded-full border-[1.5mm] border-paper object-cover ${PHOTO_SIZE_CLASS}`}
        />
        <div className="col-start-2 flex flex-col justify-center px-[9mm]">
          <h1 className="text-[30pt] font-extrabold uppercase leading-none tracking-wide">
            {PROFILE.name}
          </h1>
          <p className="mt-[3mm] text-[13pt] font-medium uppercase tracking-[0.12em] text-lime">
            {PROFILE.role}
          </p>
        </div>
      </header>
      <Sidebar />
      <MainColumn />
    </article>
  </div>
);
