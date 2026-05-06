/* Nav links — DESIGN_SPEC.md §4 (Nav). Order is intentional. */

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "WORK", href: "#work" },
  { label: "STACK", href: "#stack" },
  { label: "WRITING", href: "#writing" },
  { label: "CONTACT", href: "#contact" },
];

/* X/Twitter and YouTube use the github handle as a sensible default until
   real handles land. Update these two when you have them. */
export const socials = {
  github: "https://github.com/sourabhh2807",
  linkedin: "https://linkedin.com/in/sourabh-singh-967714303",
  twitter: "https://x.com/sourabhh2807",
  youtube: "https://youtube.com/@sourabhh2807",
  email: "hello@sourabh.dev",
};

export const marqueeItems = [
  "Currently building NUCLEUS",
  "Available June 2026",
  "Based in Delhi NCR",
  "Open to remote (US/EU)",
  "Last shipped: 2h ago",
  "DevOps · MLOps · AI Engineering",
];
