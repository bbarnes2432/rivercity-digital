import type { Metadata } from "next";

type Image = { url: string; width: number; height: number; alt: string };

/* Title, description, canonical and share tags for one page. The share title
 * and description always match the page's own (Brandon, Dec 30 2026 build
 * document). `twitter` has to be set too: without it a page inherits the
 * layout's site-wide text. */
export function pageMeta({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: Image;
}): Metadata {
  const images = image ? { images: [image] } : {};
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", siteName: "River City Digital Co.", locale: "en_US", ...images },
    twitter: { card: "summary_large_image", title, description, ...images },
  };
}
