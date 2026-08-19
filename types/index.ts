/**
 * Every shape the site is built against.
 *
 * Rule of thumb: if a human would ever want to edit it, it belongs in
 * `src/data/` and it needs a type here. Components should never contain
 * user-facing content.
 */

export interface ProjectImage {
  /** Path under /public, e.g. "/projects/tks-revenge/01-cover.png" */
  src: string;
  /** Required, not optional — every image needs alt text. */
  alt: string;
  /** Required so next/image can reserve space and avoid layout shift. */
  width: number;
  height: number;
  /** Optional line shown under the image in a project gallery. */
  caption?: string;
}

/** The link row on a project detail page. Only include links that exist. */
export interface ProjectLinks {
  code?: string;
  demo?: string;
  devpost?: string;
  play?: string;
  writeup?: string;
}

export interface Project {
  /** Unique, kebab-case. Becomes the URL: /projects/<slug> */
  slug: string;
  title: string;
  /** Shown uppercase in the meta row, e.g. "Roblox Game" */
  category: string;
  year: number;
  /** Used on the card and as the detail-page lede. Under ~140 chars. */
  summary: string;
  /** Detail-page body copy. One string per paragraph. */
  description: string[];
  tech: string[];
  links: ProjectLinks;
  /** Card thumbnail, and the first image in the detail gallery. */
  cover: ProjectImage;
  /** Additional detail-page screenshots. May be empty. */
  gallery: ProjectImage[];
}

export interface SkillGroup {
  /**
   * Group heading, e.g. "Programming Languages".
   * Free string rather than a fixed union so you can add, rename, or
   * reorder groups in data/skills.ts without touching this file.
   */
  title: string;
  items: string[];
}

export interface SiteConfig {
  /** Full name, used in metadata and the footer. */
  name: string;
  /** Shown in the header mark as "<handle>.dev" */
  handle: string;
  /** Short role, used in the browser tab title. */
  role: string;
  /** Meta description for search results and link previews. */
  description: string;
  /** Typed out on the homepage, one character at a time. Keep it short. */
  heroText: string;
  /**
   * Optional one-liner under the typed name. Leave undefined for the
   * sparse version approved in the mockup; set it later if the hero
   * feels too empty.
   */
  intro?: string;
  links: {
    github: string;
    linkedin: string;
    /** Plain address — the mailto: prefix is added at render time. */
    email: string;
    /** Path to the PDF in /public. */
    resume: string;
  };
}
