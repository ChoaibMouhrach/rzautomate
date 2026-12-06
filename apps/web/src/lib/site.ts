export const site = {
  name: "RZ Automate",
  alternateNames: ["RZAutomate", "rzautomate"] as readonly string[],
  description:
    "RZ Automate builds AI agents and n8n workflows that take lead follow-up, data entry, support replies and reporting off your team. Free 30-min call.",
  url: import.meta.env.PUBLIC_SITE_URL ?? "https://rzautomate.com",
  email: "choaib@rzautomate.com",
  bookingUrl: "https://cal.com/rzautomate/30min",
};

export const company = {
  legalName: "Rizon LLC",
  description:
    "RZ Automate is an AI automation agency that builds AI agents and n8n workflows that take repetitive work off small and mid-sized businesses.",
  foundingDate: "2026-05",
  email: "choaib@rzautomate.com",
  logo: "/logo.png",
  sameAs: [
    "https://www.linkedin.com/company/rzautomate",
    "https://www.instagram.com/rz_automate",
  ] as readonly string[],
  areaServed: "Worldwide",
  address: {
    streetAddress: "30 N Gould St Ste N",
    addressLocality: "Sheridan",
    addressRegion: "WY",
    postalCode: "82801",
    addressCountry: "US",
  },
} as const;

export const founder = {
  name: "Choaib Mouhrach",
  jobTitle: "Founder and AI Automation Engineer",
  sameAs: [
    "https://www.linkedin.com/in/choaib-mouhrach",
    "https://github.com/ChoaibMouhrach",
  ],
  knowsAbout: ["AI Automation", "Full-Stack Development"],
} as const;

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const legalNav = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms and Services" },
] as const;

export const entitySentence =
  "RZ Automate (also written RZAutomate) is an AI automation agency that builds AI agents and automated workflows so businesses can scale without hiring for every repetitive task.";
