import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    viewTransition: true,
  },
  /* Blog drafts arrive with /blog/ slugs; the posts live under /notes. */
  async redirects() {
    return [
      { source: "/blog", destination: "/notes", permanent: true },
      { source: "/blog/:slug", destination: "/notes/:slug", permanent: true },
      /* The Chesterfield SEO page became the Chesterfield marketing agency
         page (Trello SAGnZeN8). The card asks for a 301 specifically;
         `permanent: true` would send a 308. */
      { source: "/seo-chesterfield-mo", destination: "/marketing-agency-chesterfield-mo", statusCode: 301 },
      /* One hub per city (Brandon, Dec 30 2026): the separate website design
         and SEO pages fold into the St. Charles and Chesterfield hubs. */
      { source: "/website-design-chesterfield-mo", destination: "/marketing-agency-chesterfield-mo", statusCode: 301 },
      { source: "/seo-st-charles-mo", destination: "/marketing-agency-st-charles-mo", statusCode: 301 },
      { source: "/website-design-st-charles-mo", destination: "/marketing-agency-st-charles-mo", statusCode: 301 },
    ];
  },
};

export default nextConfig;
