// All site copy lives here so a new venture only edits one file.

export const site = {
  name: "__PROJECT_NAME__",
  legalName: "__COMPANY_NAME__",
  tagline: "One line that says what you do and for whom.",
  description:
    "Two sentences for search engines and link previews. Say what the business does, where, and why it matters.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  contact: {
    email: "hello@example.com",
    phone: "+234 000 000 0000",
    address: "Lagos, Nigeria",
  },
  social: {
    linkedin: "",
    x: "",
    instagram: "",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/#services" },
    { label: "Contact", href: "/contact" },
  ],
  hero: {
    title: "A clear promise to your customer",
    subtitle:
      "Back the promise with a short sentence about how you deliver it.",
    primaryCta: { label: "Get in touch", href: "/contact" },
    secondaryCta: { label: "Learn more", href: "/about" },
  },
  services: [
    {
      title: "Service one",
      body: "What it is, who it helps and the result they get.",
    },
    {
      title: "Service two",
      body: "What it is, who it helps and the result they get.",
    },
    {
      title: "Service three",
      body: "What it is, who it helps and the result they get.",
    },
  ],
  stats: [
    { value: "10+", label: "Years of experience" },
    { value: "500+", label: "Customers served" },
    { value: "3", label: "States covered" },
  ],
  about: {
    mission: "Why the business exists, in one sentence.",
    story:
      "Two or three short paragraphs on how the business started, what it believes and where it is going.",
  },
} as const;

export type Site = typeof site;
