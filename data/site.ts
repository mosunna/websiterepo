import type { SiteConfig } from "@/types";

/**
 * Everything personal about the site lives here.
 * No component hardcodes any of it.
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
    github: "https://github.com/mosunna",
    linkedin: "https://www.linkedin.com/in/mosunna-landais/",
    email: "mosunnal@gmail.com",
    resume: "/resume.pdf", // add the PDF at public/resume.pdf
  },
};
