import { useEffect } from "react";

import { SITE_URL, absoluteUrl, type PageMeta } from "@/seo";

const setMeta = (selector: string, value: string) => {
  document.head
    .querySelector<HTMLMetaElement>(selector)
    ?.setAttribute("content", value);
};

// Keeps the title, description, canonical URL and preview tags in step
// with the page while navigating inside the app. The build writes the
// same values into each page's HTML for first loads and crawlers.
export const usePageMeta = (page: PageMeta) => {
  useEffect(() => {
    const url = absoluteUrl(page.path);
    const image = `${SITE_URL}${page.image}`;

    document.title = page.title;
    setMeta('meta[name="description"]', page.description);
    setMeta(
      'meta[name="robots"]',
      page.noindex
        ? "noindex, follow"
        : "index, follow, max-image-preview:large",
    );
    document.head
      .querySelector<HTMLLinkElement>('link[rel="canonical"]')
      ?.setAttribute("href", url);

    setMeta('meta[property="og:title"]', page.title);
    setMeta('meta[property="og:description"]', page.description);
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[property="og:image"]', image);
    setMeta('meta[property="og:image:secure_url"]', image);
    setMeta('meta[property="og:image:alt"]', page.imageAlt);
    setMeta('meta[name="twitter:title"]', page.title);
    setMeta('meta[name="twitter:description"]', page.description);
    setMeta('meta[name="twitter:image"]', image);
    setMeta('meta[name="twitter:image:alt"]', page.imageAlt);
  }, [page]);
};
