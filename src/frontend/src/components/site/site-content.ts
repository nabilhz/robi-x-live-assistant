export type NavItem = {
  label: string;
  path: string;
};

/** Primary navigation — one source shared by the nav bar and footer. */
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "Use Cases", path: "/use-cases" },
  { label: "How It Works", path: "/how-it-works" },
  { label: "Why Robi-X", path: "/why-robi-x" },
  { label: "Platform", path: "/platform" },
  { label: "Privacy", path: "/privacy" },
];

export type FooterLink = {
  label: string;
  href: string;
};

/** TMU ecosystem links shown in the footer. */
export const FOOTER_LINKS: FooterLink[] = [
  { label: "www.robi.care", href: "https://www.robi.care" },
  { label: "www.tmu.ai", href: "https://www.tmu.ai" },
  { label: "dao.tmu.ai", href: "https://dao.tmu.ai" },
];

export const CONTACT_EMAIL = "hello@tmu.ai";

export const GET_STARTED_URL = "https://app.telemeetup.com";

export const FOOTER_CREDIT = "Powered by TMU · TeleMeetUp Enablement Platform";
