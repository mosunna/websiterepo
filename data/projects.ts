import type { Project } from "@/types";

/**
 * Adding a project = add one object to this array and drop its images
 * under public/projects/<slug>/. Nothing else needs to change.
 *
 * Order here is the order shown on /projects — newest or best first.
 * (Deliberately hand-ordered rather than sorted, so you keep editorial
 * control over what a reader sees first.)
 *
 * TODO: replace both placeholders with real projects.
 */
export const projects: Project[] = [
  {
    slug: "example-one",
    title: "Example One",
    category: "Web App",
    year: 2026,
    summary:
      "A one-line hook that makes someone want to click. Keep it under about 140 characters.",
    description: [
      "The problem, or why this exists — who it was for, the constraints, how long you had.",
      "The approach, and one genuinely interesting technical decision. This is the part a reader cannot get from your repo.",
      "The outcome — what shipped, what you would do differently, what you learned.",
    ],
    tech: ["TypeScript", "Next.js", "Postgres"],
    links: {
      code: "https://github.com/yourhandle/example-one",
      demo: "https://youtu.be/placeholder",
    },
    cover: {
      src: "/projects/example-one/01-cover.png",
      alt: "Example One dashboard showing the project list view",
      width: 1600,
      height: 1000,
    },
    gallery: [
      {
        src: "/projects/example-one/02-shot.png",
        alt: "Second view of Example One",
        width: 1600,
        height: 1000,
      },
      {
        src: "/projects/example-one/03-shot.png",
        alt: "Third view of Example One",
        width: 1600,
        height: 1000,
      },
      {
        src: "/projects/example-one/04-shot.png",
        alt: "Fourth view of Example One",
        width: 1600,
        height: 1000,
      },
    ],
  },
  {
    slug: "example-two",
    title: "Example Two",
    category: "Tooling",
    year: 2025,
    summary: "A second entry, so the layout gets tested with real variety.",
    description: [
      "Note that this one has no demo link and no gallery images — the components handle that.",
    ],
    tech: ["Python", "Docker"],
    links: {
      code: "https://github.com/yourhandle/example-two",
    },
    cover: {
      src: "/projects/example-two/01-cover.png",
      alt: "Example Two command-line output",
      width: 1600,
      height: 1000,
    },
    gallery: [],
  },
];

export const allProjects = (): Project[] => projects;

export const getProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);
