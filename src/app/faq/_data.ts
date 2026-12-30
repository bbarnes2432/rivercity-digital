import type { FaqItem } from "../_components/Faq";

/* Every FAQ answer on /faq (Trello bnHS8I26). /website-design and
 * /local-seo-optimization reuse some of these word for word, so they live
 * here once. "Current answer" items are the homepage text as of 2026-12-14. */

export const DIFFERENT: FaqItem = {
  q: "What makes River City Digital different from other marketing agencies?",
  a: "We're a family-owned marketing agency. You work directly with our team from the first conversation to launch. We learn about your business, explain your options and agree on the scope and price before building your website. For local businesses, we can also meet in person.",
};

export const WHO: FaqItem = {
  q: "Who will I be working with on my project?",
  a: "You'll work directly with our family-owned team, with one consistent point of contact throughout your project. We keep you involved in the decisions and explain your options in plain language. We bring in trusted specialists when a project benefits from deeper expertise, while your River City contact stays involved.",
};

export const CONTRACT: FaqItem = {
  q: "Do you require a contract?",
  a: "No. There are no contracts. You stay because the work is paying off.",
};

export const REACH_OUT: FaqItem = {
  q: "What happens when I reach out?",
  a: "We reply the same day, set up a quick call about your goals, then lay out your options with honest recommendations and no pressure.",
};

export const OUTSIDE: FaqItem = {
  q: "Do you work with businesses outside the St. Louis area?",
  a: "Yes. We're a family-owned team in the St. Louis area and work with businesses in 5+ states over video calls and screen shares. Local clients can meet with us in person.",
};

export const AREAS: FaqItem = {
  q: "What areas do you serve?",
  a: "We work with businesses wherever they are. For the areas we focus on locally, see our Service Areas page.",
  link: { href: "/service-areas", label: "Service Areas" },
};

export const BUILD_WITH: FaqItem = {
  q: "What do you build websites with?",
  a: "Our custom websites are built in Next.js, hand-coded by our team and hosted on Amazon Web Services. No page builders, no templates and no stack of plugins to keep patched, so your site loads fast and has far fewer weak spots.",
};

export const HOW_LONG_SITE: FaqItem = {
  q: "How long does it take to build a custom website?",
  a: "Most websites launch in two to three weeks from project kickoff, depending on complexity, content readiness, and revision rounds. Larger projects with custom functionality, e-commerce, or extensive content can take longer. We give you a realistic timeline upfront and update you at every step — no surprises.",
};

export const BACK_END: FaqItem = {
  q: "Can you build a custom back end, like booking, contracts or payments?",
  a: "Yes. When your business needs more than pages, we build the back end too: booking calendars, inventory by date, contracts signed at checkout, payments and your own admin dashboard. It's built for how you run your business, and it's yours to own instead of another monthly subscription.",
};

export const INTERACTIVE: FaqItem = {
  q: "Can you build interactive features like 3D or animation?",
  a: "Yes. For a St. Charles jewelry brand, we built a custom storefront with a live 3D ring viewer that lets shoppers turn and inspect each design before they buy.",
  link: { href: "/work/seth-anthony", label: "custom storefront" },
};

export const SUPPORT: FaqItem = {
  q: "Do you offer support after launch?",
  a: "Yes. We offer hosting and a care plan that covers updates, security and ongoing improvements to your site. We also offer SEO, Google and Meta ads, and AI and automation for when you're ready to grow. Your proposal spells out exactly what's included and what's ongoing.",
};

export const HURTING: FaqItem = {
  q: "How do I know if my current website is hurting my business?",
  a: "The most common signs: low Google rankings, high bounce rates, slow loading speeds, unprofessional design, no leads coming through the contact form, and zero presence in AI search results. Send us a message and we'll show you where it stands.",
};

export const AI_VISIBILITY: FaqItem = {
  q: "What is AI search visibility, and why does my business need it?",
  a: "AI Search Visibility is the practice of optimizing your business so AI tools like ChatGPT, Google Gemini, Perplexity, and Claude recommend you when potential customers ask for local services. Increasingly, people skip Google entirely and ask AI directly: \"Who's the best contractor near me?\" If your business isn't structured for AI to find and recommend, you're invisible to a fast-growing slice of search traffic. We make sure AI tools know who you are and put your name first.",
};

export const AI_VS_SEO: FaqItem = {
  q: "How is AI search different from regular local SEO?",
  a: "Local SEO covers everything that helps you rank in Google's local results — the Map Pack, organic search rankings below the map, Google Business Profile optimization, local directory citations, review management, and on-page SEO targeting local keywords. It's the full system that puts your business in front of customers searching on Google. AI Search Visibility goes further by structuring your content, schema, citations, and authority signals so AI models like ChatGPT, Gemini, and Perplexity cite your business when generating answers. Both work together: Local SEO captures Google traffic across the entire search results page, AI Visibility captures the new generation of search happening inside AI tools. We do both. See how our local SEO works.",
  link: { href: "/local-seo-optimization", label: "how our local SEO works" },
};

export const SEO_HOW_LONG: FaqItem = {
  q: "How long does SEO take to show results?",
  a: "SEO builds over several months of steady work. How fast you see movement depends on where your site starts and how competitive your market is. You'll see the work and early progress in your dashboard, and no one can honestly promise a specific ranking by a specific date.",
};

export const SEO_COST: FaqItem = {
  q: "How much do your SEO services cost?",
  a: "It depends on your website, your competition, how many areas you want to show up in and how much work your site needs. We agree on the scope and the price before any work starts, so there are no surprises.",
};

export const SEO_VS_ADS: FaqItem = {
  q: "What's the difference between SEO and paid ads?",
  a: "Ads put you at the top while you're paying for clicks. SEO builds your unpaid visibility on Google and AI search, and you don't pay for each visit it brings in. Many businesses use both, and we can run both.",
};

export const SEO_SMALL: FaqItem = {
  q: "Can SEO work for a small local business?",
  a: "Yes. Local SEO helps people nearby find you when they search for what you do. We focus first on the services and areas that bring in the most customers for your budget.",
};

export const SEO_MEASURE: FaqItem = {
  q: "How do you measure SEO results?",
  a: "We track your search visibility, visits from search, and calls, forms and sales where tracking is set up. Rankings are one part of the picture, not the whole report, and you see all of it in your dashboard.",
};

export const SEO_KEEP: FaqItem = {
  q: "Do I need to keep doing SEO once I rank?",
  a: "Yes. Competitors keep working, Google keeps changing and sites pick up new issues. Ongoing work keeps your content accurate, fixes problems early and protects the positions you've earned.",
};

export const FAQ_GROUPS: { id: string; title: string; items: FaqItem[] }[] = [
  { id: "general", title: "General", items: [DIFFERENT, WHO, CONTRACT, REACH_OUT, OUTSIDE, AREAS] },
  { id: "websites", title: "Websites", items: [BUILD_WITH, HOW_LONG_SITE, BACK_END, INTERACTIVE, SUPPORT, HURTING] },
  { id: "seo-ai", title: "SEO and AI search", items: [AI_VISIBILITY, AI_VS_SEO, SEO_HOW_LONG, SEO_COST, SEO_VS_ADS, SEO_SMALL, SEO_MEASURE, SEO_KEEP] },
];

/* Homepage: its own seven (Brandon's Dec 30 2026 build document). The full
   list above stays on /faq. */
export const HOME_FAQS: FaqItem[] = [
  {
    q: "Do you only build websites?",
    a: "No. We’re a full-service marketing agency. We do SEO, AI search, Google and Meta ads, websites and AI automation. Some clients start with one, and some have us handle everything.",
  },
  {
    q: "Do I need a new website to work with you?",
    a: "Not always. If yours is in good shape, we’ll build on it. If it’s holding you back, we’ll show you why.",
  },
  {
    q: "What is AI search, and does it matter for my business?",
    a: "It’s when people ask ChatGPT, Claude or Google’s AI who to hire instead of searching the old way. Those tools name a few businesses. We make it easier for them to find you, understand what you do and recommend you.",
  },
  {
    q: "Should I start with SEO or ads?",
    a: "If you need calls soon, start with ads. If you want customers finding you without paying for every click, start with SEO. A lot of businesses do both, so ads bring in calls while SEO builds.",
  },
  {
    q: "How long does SEO take?",
    a: "Usually several months. It depends on where you’re starting and who you’re up against. You’ll see the work and the progress in your dashboard the whole way.",
  },
  { q: "Do you require a contract?", a: "No. We earn your business every month." },
  {
    q: "Where are you based?",
    a: "We’re a family-owned agency based in St. Louis. We work with businesses across the St. Louis area and in 5+ states.",
  },
];

/* /website-design adds these four to its own six. */
export const WEBSITE_DESIGN_EXTRA: FaqItem[] = [BUILD_WITH, BACK_END, SUPPORT, OUTSIDE];

/* /local-seo-optimization (it had no FAQ). */
export const LOCAL_SEO_FAQS: FaqItem[] = [SEO_HOW_LONG, SEO_COST, SEO_VS_ADS, SEO_SMALL, SEO_MEASURE, SEO_KEEP];
