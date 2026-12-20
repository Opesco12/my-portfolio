// Page titles, descriptions and preview images, in one place.
// Read by the build (vite.config.ts writes them into each page's HTML so
// Google and link previews see them without running JavaScript) and by
// the app (usePageMeta keeps them right while navigating).

// Extensions are explicit so scripts/generate-og-images.mjs can load this
// file with plain Node.
import { myProjects } from "./projects.ts";
import type { Project } from "./types/project";

export const SITE_URL = "https://emmanuel.swifty.ng";
export const SITE_NAME = "Emmanuel Oyeleke";

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  noindex?: boolean;
};

export const homeMeta: PageMeta = {
  path: "/",
  title: "Emmanuel Oyeleke | Software Developer, Web and Mobile",
  description:
    "Emmanuel Oyeleke is a software developer in Lagos, Nigeria, building web and mobile apps with React, React Native and TypeScript.",
  image: "/og/home.png",
  imageAlt: "Emmanuel Oyeleke, software developer building web and mobile apps",
};

export const projectsMeta: PageMeta = {
  path: "/projects",
  title: "Projects | Emmanuel Oyeleke",
  description:
    "Web and mobile apps built by Emmanuel Oyeleke, from investor portals and investment dashboards to e-commerce and campus apps.",
  image: "/og/home.png",
  imageAlt: homeMeta.imageAlt,
};

export const notFoundMeta: PageMeta = {
  path: "/404",
  title: "Page not found | Emmanuel Oyeleke",
  description: homeMeta.description,
  image: homeMeta.image,
  imageAlt: homeMeta.imageAlt,
  noindex: true,
};

export const projectMeta = (project: Project): PageMeta => ({
  path: `/projects/${project.slug}`,
  title: `${project.title} | Emmanuel Oyeleke`,
  description: `${project.subtitle} Built by Emmanuel Oyeleke.`,
  image: `/og/${project.slug}.png`,
  imageAlt: `${project.title}, a project by Emmanuel Oyeleke`,
});

// Every page that should be indexed, for the sitemap and prerendered HTML.
export const indexablePages: PageMeta[] = [
  homeMeta,
  projectsMeta,
  ...myProjects.map(projectMeta),
];

export const absoluteUrl = (path: string) =>
  path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
