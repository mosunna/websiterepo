import type { SiteConfig } from "@/types";

/**
 * Everything personal about the site lives here.
 * No component hardcodes any of it.
 *
 * TODO: three placeholder links below — search for "TODO" and fill them in.
 */
export const site: SiteConfig = {
  name: "Mosunna Landais",
  handle: "mosunna",
  role: "Software Engineer",
  description:
    "Portfolio of Mosunna Landais — projects, write-ups, and the tools I build with.",

  // Typed out one character at a time on the homepage.
  // Lowercase reads better at display size.
  heroText: "hi, i'm mosunna",

  // Left undefined on purpose: the approved hero is name + links only.
  // Uncomment to add a one-liner underneath.
  // intro: "cs student building games and tools.",

  links: {
    github: "https://github.com/TODO", // TODO: your GitHub profile URL
    linkedin: "https://linkedin.com/in/TODO", // TODO: your LinkedIn URL
    email: "TODO@example.com", // TODO: your email address
    resume: "/resume.pdf", // add the PDF at public/resume.pdf
  },
};
