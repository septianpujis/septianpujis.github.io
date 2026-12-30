// All page copy. [brackets] = placeholder; empty links or null href = hidden; **x** = bold in About.

const EMAIL = "septianpujipuji@gmail.com";
const GITHUB_URL = "https://github.com/septianpujis/";
const LINKEDIN_URL = "https://www.linkedin.com/in/septianpujis/";
export const SITE_URL = "https://septianpujis.github.io/";
export const HOME_PATH = "/";
// Trailing slash matches trailingSlash: true in next.config.js.
export const CV_PATH = "/print-cv/";
export const SITEMAP_PATH = "/sitemap.xml";

const COMMSULT_JOB = {
  period: "2022 – 2026",
  title: "Software Developer, Web",
  organization: "commsult",
};
const EVOTECH_JOB = {
  period: "2021 – 2022",
  title: "Full Stack Developer, Web & Android",
  organization: "PT Evotech Distribusi",
  description:
    "Built web and Android apps end to end, from the database to the screen.",
};
export const BACHELOR = {
  period: "2016 – 2021",
  title: "Bachelor of Informatics Engineering",
  organization: "UIN Syarif Hidayatullah Jakarta",
};

export const PROFILE = {
  name: "Septian Puji",
  role: "Full Stack Developer",
  photo: {
    src: "/images/septi.jpeg",
    alt: "Portrait of Septian Puji",
    size: 800,
  },
  monogram: "SP",
};

const TAGLINE = "Fast websites, custom CMS and the tools behind them.";

// Page title, search snippet and the link preview on LinkedIn, X and chat apps.
export const SITE_META = {
  title: PROFILE.name,
  description: `${PROFILE.name}, full stack developer. ${TAGLINE}`,
  socialTitle: `${PROFILE.name}, ${PROFILE.role}`,
  socialTagline: TAGLINE,
};

// Generated at build time by app/og-image.png/route.js; 1200x630 is the size LinkedIn and X crop to.
export const SOCIAL_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: SITE_META.socialTitle,
};

export const NAV = {
  label: "Main",
  links: [
    { label: "About", href: "#about" },
    { label: "Timeline", href: "#timeline" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "CV", href: CV_PATH },
  ],
  cta: { label: "Let's chat", href: "#contact" },
};

export const HERO = {
  id: "hero",
  // The one highlight in the hero: this start of the name gets the crimson underline.
  underlinedPart: "Septi",
  summary:
    "I build fast websites and the tools behind them, from the page people see to the CMS that feeds it.",
  primaryCta: { label: "View my work", href: "#portfolio" },
  secondaryCta: { label: "Get in touch", href: `mailto:${EMAIL}` },
};

// Each name needs a matching icon in component/TechStack.
export const TECH_STACK = {
  label: "Tech stack",
  items: ["Next.js", "React", "Strapi", "Node.js"],
};

export const BRIDGE = {
  id: "about",
  heading: "About me",
  paragraphs: [
    "I'm a full stack developer with **five years of shipping for the web**. My split is about **65% frontend, 35% backend**: I care most about what people see and touch, and I build the backend that keeps it running.",
    "Day to day that means **Next.js and React** up front, **Strapi and Node.js** behind them. And if I do something twice, **I automate it**: browser extensions, one-command scripts, and AI agent tools that take the busywork off the team.",
  ],
};

export const TIMELINE = {
  id: "timeline",
  heading: "Timeline",
  entries: [
    {
      ...COMMSULT_JOB,
      description:
        "Built and ran 10 live company and product websites for Europe and Asia. Built the CMS that let the team publish without a developer, and the AI tools that let Claude work with that content directly.",
    },
    EVOTECH_JOB,
    {
      ...BACHELOR,
      description:
        "Where I learned to code, and found out I like building things people actually use.",
    },
  ],
};

export const PORTFOLIO = {
  id: "portfolio",
  heading: "Portfolio",
  closeLabel: "Close",
  stackLabel: "Built with",
  linksLabel: "Live sites",
  // First item is featured; stack names need an icon in component/TechStack; links are { label, href }.
  items: [
    {
      title: "10 company websites",
      stack: ["Next.js", "React", "Framer Motion", "Docker"],
      text: "Ten live company and product sites on Next.js and React, in German, English and Indonesian. I made over half of all their commits.",
      details: [
        "Ten company and product sites across Europe and Asia, each with its own content, languages and release cycle.",
        "I built and maintained them on Next.js and React, with next-intl for German, English and Indonesian, content from the CMS, the shared component library, Playwright tests, and Docker deploys through Bitbucket pipelines.",
        "Over half of all commits across the ten sites are mine: about 4,500 of 7,900.",
      ],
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
      title: "Custom CMS for 10 websites",
      stack: ["Strapi", "PostgreSQL", "Node.js", "Docker"],
      text: "A headless Strapi CMS behind every page, blog post, event and product listing. Editors publish on their own; developers stay out of the way.",
      details: [
        "Content for ten websites was spread across an internal system and the code itself, so most edits waited on a developer.",
        "I was the main developer of a headless CMS on Strapi 5 and PostgreSQL: 11 content types for pages, blog posts, events, speakers and a product catalog, single sign-on for staff, cloud image storage and API docs. Then I moved the existing content over, site by site.",
        "Editors publish pages, posts and events themselves. Staging shows drafts, production shows only what is published.",
      ],
      links: [],
    },
    {
      title: "MCP servers for Claude",
      stack: ["Claude", "MCP", "TypeScript", "Node.js"],
      text: "Let Claude draft blog posts, update events and run website checks straight in the CMS, with a person approving every change.",
      details: [
        "Marketing and design wanted to change content and pages themselves, but every change went through developers.",
        "I built Website Studio, an MCP server that lets non-developers ask Claude for a website change and see it on a preview with a screenshot, with undo and one pull request per site for developers to review. I also added CMS tools that let Claude read and edit blog posts block by block, and contributed to a server that checks sites for SEO, accessibility and performance issues.",
        "Guardrails come first: every change is checked against the site's rules, saved as a step, and reviewed by a developer in a pull request before it goes live.",
      ],
      links: [],
    },
    {
      title: "Shared UI library",
      stack: ["React", "TypeScript", "Storybook", "npm"],
      text: "One React component package used across all the sites. Fix it once, every site gets it.",
      details: [
        "Ten sites need the same navbar, footer, cookie consent and contact form, and copies drift apart.",
        "I built a React component package with 39 components, from buttons and modals to the navbar, footer, cookie consent, contact form and language switcher. It is published to a private npm registry and supports React 18 and 19.",
        "A dozen site projects install it, so a fix or a new component reaches all of them with a version bump.",
      ],
      links: [],
    },
    {
      title: "Commpare",
      stack: ["Chrome", "JavaScript"],
      text: "Chrome extension that lays a design image over the live page, so pixel gaps are easy to spot.",
      details: [
        "Checking a build against the design meant flipping between the design file and the browser.",
        "A Chrome extension: upload or paste a design image, then drag, resize, rotate and fade it over the live page. Overlays stay in place across reloads.",
        "Spacing and alignment gaps show up at a glance, on the real page.",
      ],
      links: [],
    },
    {
      title: "Image compressor",
      stack: ["Node.js", "sharp"],
      text: "A command-line tool that shrinks a whole folder of images in one go and converts them to WebP or AVIF, with quality and size you set.",
      details: [
        "Web pages need small images, and compressing them one by one is slow.",
        "A Node.js command-line tool built on sharp. Point it at a folder and it compresses every image in parallel, converts to WebP, AVIF, PNG or JPEG, and scales by percentage.",
        "One command turns a folder of photos into web-ready files.",
      ],
      links: [],
    },
  ],
};

const BACK_TO_PORTFOLIO_LINK = { label: "Back to portfolio", href: HOME_PATH };

// GitHub Pages serves out/404.html for any unknown address.
export const NOT_FOUND = {
  title: "Page not found",
  text: "There is nothing at this address. Everything lives on the portfolio page.",
  backLink: BACK_TO_PORTFOLIO_LINK,
};

export const CONTACT = {
  id: "contact",
  text: "Open to frontend and full stack roles. If your team needs someone who ships, let's talk.",
  email: EMAIL,
  buttonLabel: "Email me",
  // The navbar links hide on phones, so the CV is linked here too.
  cvLink: { label: "Or read my CV", href: CV_PATH },
};

export const SOCIAL_LINKS = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "Instagram", href: null },
];

const CV_SIDE_PROJECT_TITLES = ["Commpare", "Image compressor"];

// Printable CV at /print-cv. A null contact value or an empty list stays hidden.
export const CV = {
  documentTitle: `${PROFILE.name} – CV`,
  printLabel: "Print or save as PDF",
  printHint: "Choose A4, no margins, and turn on background graphics.",
  backLink: BACK_TO_PORTFOLIO_LINK,
  profile: {
    heading: "Profile",
    text: "Full stack developer with five years of building for the web, about 65% frontend and 35% backend. I build fast, multilingual websites with Next.js and React, the Strapi CMS behind them, and tools that automate routine work, including MCP servers that let Claude work safely with live content. I use Claude Code as a pair programmer, not an autopilot: I plan the change, review every diff, and let the tests and linter decide.",
  },
  contact: {
    heading: "Contact",
    items: [
      { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
      { label: "Phone", value: null, href: null },
      { label: "Location", value: null, href: null },
      { label: "Portfolio", value: SITE_URL, href: SITE_URL },
      { label: "LinkedIn", value: LINKEDIN_URL, href: LINKEDIN_URL },
      { label: "GitHub", value: GITHUB_URL, href: GITHUB_URL },
    ],
  },
  skills: {
    heading: "Skills",
    groups: [
      {
        label: "Frontend",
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
        label: "Backend & CMS",
        items: ["Node.js", "Express", "Strapi", "PostgreSQL", "REST APIs"],
      },
      {
        label: "Testing & delivery",
        items: [
          "Playwright",
          "Vitest",
          "Jest",
          "ESLint",
          "Git",
          "Docker",
          "Bitbucket Pipelines",
        ],
      },
      {
        label: "AI tooling",
        items: ["Claude Code", "MCP servers"],
      },
    ],
  },
  languages: {
    heading: "Languages",
    items: [],
  },
  experience: {
    heading: "Work experience",
    entries: [
      {
        ...COMMSULT_JOB,
        bullets: [
          "Built and maintained 10 live company and product websites for Europe and Asia with Next.js, React and next-intl.",
          "Main developer of a headless CMS on Strapi 5 and PostgreSQL with 11 content types and staff single sign-on; moved each site's content into it so editors publish without a developer.",
          "Built a shared React UI library of 39 components, published to a private npm registry and installed by a dozen site projects.",
          "Built MCP servers that let Claude edit CMS content and propose website changes, with previews, undo and developer review before anything goes live.",
          "Automated routine work with one-command tools for translation sync, safe production hotfixes and cross-site Playwright test runs.",
        ],
      },
      {
        ...EVOTECH_JOB,
        bullets: [EVOTECH_JOB.description],
      },
    ],
  },
  projects: {
    heading: "Side projects",
    items: PORTFOLIO.items.filter((item) =>
      CV_SIDE_PROJECT_TITLES.includes(item.title),
    ),
  },
  education: {
    heading: "Education",
    entries: [BACHELOR],
  },
};

// Every public page; sitemap.xml and llms.txt both list these.
export const SITE_PAGES = [
  {
    label: "Portfolio",
    path: HOME_PATH,
    note: "One-page portfolio: about, timeline, projects and contact.",
  },
  {
    label: "CV",
    path: CV_PATH,
    note: "Printable CV with skills, work experience and education.",
  },
];

// /llms.txt, the plain-text summary for AI crawlers; the rest of it is built from the copy above.
export const LLMS_TXT = {
  pagesHeading: "Pages",
};
