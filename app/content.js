// All page copy lives here. Text in [brackets] is a placeholder to replace;
// a link set to null stays hidden until it has a real address.

export const PROFILE = {
  name: "Septian Puji",
  role: "Web Developer (Full Stack)",
  photo: {
    src: "/images/septi.jpeg",
    alt: "Portrait of Septian Puji",
    size: 800,
  },
  monogram: "SP",
};

export const NAV = {
  label: "Sections",
  links: [
    { label: "About", href: "#about" },
    { label: "Timeline", href: "#timeline" },
    { label: "Portfolio", href: "#portfolio" },
  ],
  cta: { label: "Let's chat", href: "#contact" },
};

export const HERO = {
  id: "hero",
  greeting: "Hi, I'm",
  summary: "[One line on what you build and who you build it for.]",
  primaryCta: { label: "View my work", href: "#portfolio" },
  secondaryCta: { label: "Get in touch", href: "#contact" },
};

export const BRIDGE = {
  id: "about",
  heading: "About me",
  paragraphs: [
    "[One or two sentences on who you are as a software developer.]",
    "[What you build, the stack you work with, and what you care about.]",
  ],
};

export const TIMELINE = {
  id: "timeline",
  heading: "Timeline",
  entries: [
    {
      period: "[Year – present]",
      title: "[Role]",
      organization: "[Company]",
      description: "[What you did there, in one sentence.]",
    },
    {
      period: "[Year – Year]",
      title: "[Role]",
      organization: "[Company]",
      description: "[What you did there, in one sentence.]",
    },
    {
      period: "[Year – Year]",
      title: "[Study or first role]",
      organization: "[School or company]",
      description: "[What you did there, in one sentence.]",
    },
  ],
};

export const PORTFOLIO = {
  id: "portfolio",
  heading: "Portfolio",
  placeholderCount: 6,
  placeholderTitle: "Project title",
  placeholderText: "Coming soon",
};

export const CTA = {
  id: "contact",
  heading: "Let's work together",
  text: "[A short line inviting people to get in touch.]",
  email: null,
  buttonLabel: "Send me an email",
};

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/septianpujis" },
  { label: "LinkedIn", href: null },
  { label: "Instagram", href: null },
];
