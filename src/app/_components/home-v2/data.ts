/* Content for the new homepage (Trello FRefQ7Ze).
 *
 * Section order and wording follow Brandon's "RCD Homepage Direction" canvas
 * (Nov 20, 2026); the hero follows his Dec 1 direction: no location, laid out
 * like the Nexvato hero, in River City colors. Every link points at a URL the
 * live site already has (Brandon's Nov 25 rule: no page address changes).
 * Main-page rule from HOzUi2fG: no city names in headings or body copy. */

export const SERVICES = [
  {
    href: "/website-design",
    title: "Website design",
    // Same wording as the live Services menu.
    menu: "Custom websites that make contacting you easy.",
    desc: "Custom sites built from scratch. Fast, built to convert, and yours to own.",
    tags: ["Custom websites", "Online stores", "Redesigns", "Care plans"],
  },
  {
    href: "/local-seo-optimization",
    title: "Local SEO",
    // Brandon, Dec 7: carry over the new Local SEO wording (no ranking promises).
    menu: "Get found on Google, Maps and AI search.",
    desc: "Show up on Google and the Map Pack when local customers search for what you do.",
    tags: ["Google Business Profile", "Map Pack", "Reviews", "On-page SEO"],
  },
  {
    href: "/ai-search-visibility",
    title: "AI search visibility",
    menu: "Be the answer ChatGPT, Gemini and Perplexity give.",
    desc: "Get recommended by ChatGPT, Gemini, and Perplexity when customers ask AI who to call.",
    tags: ["ChatGPT", "Gemini", "Perplexity", "Schema"],
  },
  {
    href: "/digital-marketing",
    title: "Digital marketing",
    menu: "Google Ads, Meta, social and email — managed personally.",
    desc: "Ads with landing pages built to make the phone ring, and every lead tracked.",
    tags: ["Google Ads", "Facebook & Instagram", "Social posts", "Email"],
  },
] as const;

/* Full-page phone captures of each live site (390px wide, taken Nov 8, 2026,
 * from preview/portfolio-upgrade). `h` is the image height at 560px wide. */
export const BUILDS = [
  {
    id: "alwaysclean", name: "Always Clean", meta: "Commercial & residential cleaning",
    url: "https://www.alwaysclean.biz/", h: 11763,
    calls: ["A foggy-window hero you wipe clear like a squeegee", "Commercial and residential services, each explained", "A simple way to request a quote"],
  },
  {
    id: "sethanthony", name: "Seth Anthony", meta: "Fine jewelry",
    url: "https://sethanthony.com/", h: 4845,
    calls: ["A 3D ring viewer customers can spin", "A custom front end on Shopify", "A storefront built around the pieces"],
  },
  {
    id: "robinsons", name: "Robinson’s Contracting", meta: "Roofing & exteriors",
    url: "https://robinsonsbuilds.com/", h: 14663,
    calls: ["Real project photography, before and after", "Repairs and exterior work explained clearly", "Direct contact with the owner"],
  },
  {
    id: "upright", name: "Upright Appraisal", meta: "Real estate appraisal",
    url: "https://uprightappraisal.com/", h: 15999,
    calls: ["A two-state map of the counties covered", "A dedicated path for referring attorneys and CPAs", "A simple appraisal request"],
  },
  {
    id: "wellness", name: "The Wellness Collective", meta: "Wellness",
    url: "https://www.wellnesscollectivehub.com/", h: 15999,
    calls: ["A calm, animated welcome", "Classes, coaching, and events in one place", "A brand that feels like its founder"],
  },
] as const;

export const STEPS = [
  { n: "01", t: "Understand your business", d: "Your goals, your customers, what you do now, and what you want to change." },
  { n: "02", t: "Agree on a plan", d: "We recommend the services that fit, then agree on scope, priorities, and price in writing." },
  { n: "03", t: "Create and launch", d: "We design, build, write, and set it all up, with clear review points before anything goes live." },
  { n: "04", t: "Measure and improve", d: "We show you what is working, explain what we learn, and keep adjusting around your goals." },
] as const;

/* Excerpts from our Google reviews, word for word, as Brandon listed them on
 * the canvas. Reviewer names as they appear on Google. */
export const REVIEWS_A = [
  { q: "River City Digital designed our dream website for us. They’ve been nothing but helpful throughout the whole process and were flexible when we threw curve balls.", who: "Seth Thompson", biz: "Seth Anthony" },
  { q: "These guys took the reins from the start! Talked to me about everything. Not AT me but, TO me.", who: "Jay F", biz: "Jay’s Novelties" },
  { q: "They went above and beyond creating a beautiful website for us, and have been so responsive when we are needing updates and what not.", who: "Samantha Hoggard", biz: "The Peaceful Pet" },
  { q: "Great work and got it done super quick! Was exactly how I wanted it! Definitely recommend!!", who: "Payton Q", biz: "" },
] as const;

export const REVIEWS_B = [
  { q: "I felt heard and I felt the job to be done was well laid out, with no surprises. These guys are pro!", who: "Jennifer Morrow", biz: "Mend Health" },
  { q: "They aren’t just building me a website—they’re helping me build a brand.", who: "Angelita Pritchett", biz: "The Wellness Collective" },
  { q: "The site looks amazing and extremely fast when you look the site up they do great work.", who: "Elliot Whitman", biz: "Robinson’s Contracting" },
  { q: "I was referred to River City Digital by another small business and I am so happy I found a great company to help build an awesome website.", who: "Crystal B.", biz: "Main Street Bar & Grill" },
] as const;
