// Language-independent data; text is in messages/{locale}/*.json; a null href or empty list stays hidden.

const EMAIL = "septianpujipuji@gmail.com";
const PHONE = "+62 815 1367 1960";
const GITHUB_URL = "https://github.com/septianpujis/";
const LINKEDIN_URL = "https://www.linkedin.com/in/septianpujis/";
export const SITE_URL = "https://septianpujis.github.io/";
export const HOME_HREF = "/";
// Locale-neutral; localizedPath adds the locale prefix and the trailing slash of trailingSlash: true.
export const CV_HREF = "/print-cv";
export const SITEMAP_PATH = "/sitemap.xml";

// Each job's title and summary are in messages common.jobs.{key}.
const COMMSULT_JOB = {
  key: "commsult",
  period: "2022 – 2027",
  organization: "commsult Indonesia",
  url: "https://commsult.id",
};
const EVOTECH_JOB = {
  key: "evotech",
  period: "2021 – 2022",
  organization: "PT Evotech Distribusi",
  url: "https://evotech.co.id/",
};
export const BACHELOR = {
  key: "bachelor",
  period: "2016 – 2021",
  organization: "UIN Syarif Hidayatullah Jakarta",
  url: "https://uinjkt.ac.id",
};

export const PROFILE = {
  name: "Septian Puji",
  // Square for the round CV frame and schema.org; a 3:4 transparent cut-out for the hero; 9:16 for the social image.
  // The social image is JPEG because next/og draws no WebP.
  photos: {
    square: {
      src: "/images/main-photo-profile-1x1.webp",
      width: 923,
      height: 923,
    },
    hero: {
      src: "/images/main-photo-profile-4x3-transparent.webp",
      width: 1330,
      height: 1773,
    },
    social: {
      src: "/images/main-photo-profile-9x16.jpg",
      mimeType: "image/jpeg",
      width: 1040,
      height: 1849,
    },
  },
  monogram: "SP",
};

// Generated at build time by app/og-image.png/route.js; 1200x630 is the size LinkedIn and X crop to; text in common.metadata.
export const SOCIAL_IMAGE = { url: "/og-image.png", width: 1200, height: 630 };

// Labels are in messages common.nav.{key}; isPage links get the current locale's prefix.
export const NAV = {
  links: [
    { key: "about", href: "#about" },
    { key: "timeline", href: "#timeline" },
    { key: "portfolio", href: "#portfolio" },
    { key: "cv", href: CV_HREF, isPage: true },
  ],
  ctaHref: "#contact",
};

export const HERO = {
  id: "hero",
  // The one highlight in the hero: this start of the name gets the crimson underline.
  underlinedPart: "Septi",
  // Hiring managers more often want the CV than the portfolio scroll.
  primaryCtaHref: CV_HREF,
  secondaryCtaHref: `mailto:${EMAIL}`,
};

// Each name needs a matching icon in component/TechStack.
export const TECH_STACK = ["Next.js", "React", "Strapi", "Node.js"];

export const BRIDGE = { id: "about" };

export const TIMELINE = {
  id: "timeline",
  entries: [COMMSULT_JOB, EVOTECH_JOB, BACHELOR],
};

// First item is featured; text in home.portfolio.items.{key}; stack names need a TechStack icon.
export const PORTFOLIO = {
  id: "portfolio",
  items: [
    {
      key: "websites",
      stack: ["Next.js", "React", "Framer Motion", "Docker"],
      links: [
        { label: "ontego.de", href: "https://ontego.de" },
        { label: "ontego.com", href: "https://ontego.com" },
        { label: "blog.ontego.de", href: "https://blog.ontego.de" },
        { label: "ontego-gl.de", href: "https://ontego-gl.de" },
        { label: "ontego-traces.de", href: "https://ontego-traces.de" },
        { label: "ontego.one", href: "https://ontego.one" },
        { label: "commsult.de", href: "https://commsult.de" },
        { label: "commsult.id", href: "https://commsult.id" },
        { label: "commsult.sg", href: "https://commsult.sg" },
        {
          label: "mobilehardwarefinden.de",
          href: "https://mobilehardwarefinden.de",
        },
      ],
    },
    {
      key: "cms",
      stack: ["Strapi", "PostgreSQL", "Node.js", "Docker"],
      links: [],
    },
    {
      key: "mcp",
      stack: ["Claude", "MCP", "TypeScript", "Node.js"],
      links: [],
    },
    {
      key: "uiLibrary",
      stack: ["React", "TypeScript", "Storybook", "npm"],
      links: [],
    },
    { key: "commpare", stack: ["Chrome", "JavaScript"], links: [] },
    { key: "imageCompressor", stack: ["Node.js", "sharp"], links: [] },
  ],
};

// The navbar links hide on phones, so the CV is linked from the footer too.
export const CONTACT = { id: "contact", email: EMAIL, cvHref: CV_HREF };

export const SOCIAL_LINKS = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "Instagram", href: null },
];

// Printable CV at /print-cv. Headings and labels are in messages cv.*.
export const CV = {
  contactItems: [
    { key: "email", value: EMAIL, href: `mailto:${EMAIL}` },
    { key: "phone", value: PHONE, href: `tel:${PHONE.replaceAll(" ", "")}` },
    { key: "location", value: null, href: null },
    { key: "portfolio", value: SITE_URL, href: SITE_URL },
    { key: "linkedin", value: LINKEDIN_URL, href: LINKEDIN_URL },
    { key: "github", value: GITHUB_URL, href: GITHUB_URL },
  ],
  skillGroups: [
    {
      key: "frontend",
      items: [
        "Next.js",
        "React",
        "JavaScript",
        "TypeScript",
        "Tailwind CSS",
        "Sass",
        "Framer Motion",
        "next-intl",
      ],
    },
    {
      key: "backend",
      items: ["Node.js", "Express", "Strapi", "PostgreSQL", "REST APIs"],
    },
    {
      key: "delivery",
      items: ["Playwright", "ESLint", "Git", "Docker", "Bitbucket Pipelines"],
    },
    { key: "ai", items: ["Claude Code", "MCP servers"] },
  ],
  languages: [],
  experience: [COMMSULT_JOB, EVOTECH_JOB],
  // Bullets per job are in messages cv.experience.bullets.{key}; a job without them uses its summary.
  education: [BACHELOR],
  references: [
    {
      name: "Yanfa Putra",
      organization: "commsult APAC",
      role: "Head of Tech & AI",
      email: "yanfa.putra@commsult.id",
    },
  ],
};

// Every public page per locale; sitemap.xml and llms.txt list these; labels in common.sitePages.{key}.
export const SITE_PAGES = [
  { key: "portfolio", href: HOME_HREF },
  { key: "cv", href: CV_HREF },
];
