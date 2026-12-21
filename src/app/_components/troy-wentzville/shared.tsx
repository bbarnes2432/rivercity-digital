import Link from "next/link";
import type { ReactNode } from "react";
import { Bot, CalendarCheck, FileText, Handshake, KeyRound, LayoutDashboard, PencilRuler, Smartphone } from "lucide-react";
import type { IconItem } from "../city/City";
import { PHONE } from "../contact-info";
import { PROVIDER_REF, SITE_URL } from "../st-charles/towns";
import type { Town } from "../chesterfield/towns";
import type { ChfFaqItem, ClientShot, LeadItem, Point, WorkCard } from "../chesterfield/Chesterfield";
import { PROJECTS } from "../../work/_data";

/* Shared pieces for /web-design-seo-troy-mo and /web-design-seo-wentzville-mo
 * (Trello WX9ln707, 4eVRvs4V). Both pages use the Chesterfield SEO page layout
 * and components; this file only holds what the two of them share.
 *
 * Town lines, "In search" notes and example searches are Brandon's text from
 * the cards. The searches are examples of how people search, not measured
 * data, and the cards label them that way. */

/* ---------- Towns ---------- */

export const WENTZVILLE_TOWNS: Town[] = [
  {
    id: "wentzville",
    name: "Wentzville",
    blurb: "Where I‑70 meets Highway 61, home to the GM assembly plant and new neighborhoods going up every year.",
    seo: "New residents search for everything at once. The businesses with full profiles and fresh reviews get the first calls.",
    searches: ["hvac wentzville mo", "daycare wentzville", "landscaping wentzville mo"],
  },
  {
    id: "lake-saint-louis",
    name: "Lake Saint Louis",
    blurb: "A lake community with a regional hospital and shopping near I‑64 and I‑70.",
    seo: "Customers search “Lake Saint Louis” and “Lake St. Louis” both ways. Your pages and listings should use both.",
    searches: ["dentist lake saint louis", "boat repair lake st louis", "med spa lake saint louis mo"],
  },
  {
    id: "ofallon",
    name: "O’Fallon",
    blurb: "St. Charles County’s largest city, right next door along I‑70.",
    seo: "O’Fallon is crowded with businesses in every category. Reviews and a strong website break the tie.",
    searches: ["plumber o'fallon mo", "chiropractor o'fallon", "auto repair o'fallon mo"],
  },
  {
    id: "foristell",
    name: "Foristell",
    blurb: "A small town on I‑70 just west of Wentzville.",
    seo: "With few businesses in town, searches pull from Wentzville and Wright City. A page that names Foristell helps you show up for both.",
    searches: ["towing foristell mo", "storage units foristell", "auto repair foristell"],
  },
  {
    id: "wright-city",
    name: "Wright City",
    blurb: "On I‑70 in Warren County, growing as Wentzville spills west.",
    seo: "Many searches here name Wentzville instead. Listing both towns widens where you show up.",
    searches: ["contractor wright city mo", "hair salon wright city", "lawn care wright city mo"],
  },
];

export const TROY_TOWNS: Town[] = [
  {
    id: "troy",
    name: "Troy",
    blurb: "The Lincoln County seat, minutes from Cuivre River State Park.",
    seo: "Most people search “near me.” Google answers with the closest businesses that have a complete, active profile.",
    searches: ["plumber troy mo", "hair salon troy mo", "insurance agent troy mo"],
  },
  {
    id: "moscow-mills",
    name: "Moscow Mills",
    blurb: "On Highway 61 just south of Troy, with new subdivisions going up every year.",
    seo: "New homeowners need everything at once: lawn care, fencing, cleaning. Being the first local name they find wins the job.",
    searches: ["fence company moscow mills", "lawn care moscow mills mo", "house cleaning moscow mills"],
  },
  {
    id: "old-monroe",
    name: "Old Monroe",
    blurb: "A small town on Highway 79 near the Cuivre River.",
    seo: "With few businesses in town, searches pull from Troy and Winfield. A page that names Old Monroe helps you show up for both.",
    searches: ["septic service old monroe mo", "auto repair old monroe", "landscaping lincoln county mo"],
  },
  {
    id: "hawk-point",
    name: "Hawk Point",
    blurb: "A farm town west of Troy on Highway 47.",
    seo: "Customers here usually search by county, not town. Naming Lincoln County on your site and profile matters.",
    searches: ["farm equipment repair lincoln county mo", "propane hawk point", "well drilling lincoln county"],
  },
  {
    id: "winfield",
    name: "Winfield",
    blurb: "A river town near Lock and Dam 25 on the Mississippi.",
    seo: "Small towns lean on reviews. A business with 30 recent reviews beats one with 3, even when it’s farther away.",
    searches: ["roofing winfield mo", "electrician winfield", "bait shop winfield mo"],
  },
  {
    id: "elsberry",
    name: "Elsberry",
    blurb: "In northern Lincoln County, near the river and the wildlife refuges.",
    seo: "Searches here often name Troy or Bowling Green instead. Listing every town you serve widens where you show up.",
    searches: ["auto repair elsberry mo", "tree service elsberry", "hunting lodge lincoln county mo"],
  },
];

/* ---------- Schema ----------
 * Brandon's cards: ProfessionalService with the same name, phone and business
 * type as the Google Business Profile (River City Digital Co., (636) 338-1408,
 * Marketing agency) and no street address. It reuses the layout's #business
 * @id, so Google reads it as the same business, not a second one. Two Service
 * nodes (Website Design, Local SEO) name it as provider. The FAQPage comes from
 * chfFaqLd and the BreadcrumbList from the hero's Breadcrumbs. */

type Place = { name: string; county: string };

export function areaServed(places: Place[], county: string) {
  return [
    ...places.map((p) => ({
      "@type": "City",
      name: `${p.name}, MO`,
      containedInPlace: { "@type": "AdministrativeArea", name: `${p.county}, MO` },
    })),
    { "@type": "AdministrativeArea", name: `${county}, MO` },
  ];
}

export function cityPageLd({
  path,
  web,
  seo,
  area,
}: {
  path: string;
  web: string;
  seo: string;
  area: ReturnType<typeof areaServed>;
}) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}#business`,
        name: "River City Digital Co.",
        description: "Marketing agency",
        telephone: PHONE.href.replace("tel:", ""),
        url: SITE_URL,
      },
      {
        "@type": "Service",
        "@id": `${url}#website-design`,
        name: "Website Design",
        serviceType: "Website Design",
        description: web,
        url,
        provider: PROVIDER_REF,
        areaServed: area,
      },
      {
        "@type": "Service",
        "@id": `${url}#local-seo`,
        name: "Local SEO",
        serviceType: "Local SEO",
        description: seo,
        url,
        provider: PROVIDER_REF,
        areaServed: area,
      },
    ],
  };
}

/* ---------- Copy both cards say is "same as the Chesterfield page" ---------- */

export const KNOW: IconItem[] = [
  { icon: LayoutDashboard, t: "Your own dashboard.", d: "See your rankings, traffic and the work we&rsquo;ve done anytime." },
  { icon: CalendarCheck, t: "We meet every two weeks.", d: "You hear what we did, what&rsquo;s working and what&rsquo;s next." },
  { icon: Handshake, t: "No contracts.", d: "You stay because the work is paying off." },
];

export const DASHBOARD = (
  <figure className="chf-dash chf-dash--crop city-dash fx-reveal">
    <img
      src="/assets/seo-dashboard-at-a-glance.webp"
      alt="The River City Digital SEO dashboard, Your SEO at a glance: an audit score of 90 out of 100, top priorities, Google Maps keywords and connected Google reports"
      width={1600}
      height={788}
      loading="lazy"
      decoding="async"
    />
  </figure>
);

export const AGENCY: Point[] = [
  { t: "You work with us directly.", d: "No call centers and no account managers passing you around." },
  { t: "One team.", d: "Your website, SEO and ads all under one roof, so nothing falls through the cracks." },
  { t: "You own everything.", d: "Your website, your domain and your content stay yours." },
];

export const SHARED_FAQS: ChfFaqItem[] = [
  {
    q: "How long does SEO take to work?",
    a: [
      "SEO builds over time. You&rsquo;ll see the work and early movement in your dashboard in the first couple of months, and results grow the longer it runs.",
      "No one can promise a specific ranking or date, and we won&rsquo;t.",
    ],
  },
  {
    q: "Do I need a new website to do SEO?",
    a: [
      "Not always. We start by looking at your current site.",
      "If it&rsquo;s holding you back, we&rsquo;ll tell you why and show you what <a href=\"#websites\">website design</a> would look like with us.",
    ],
  },
  {
    q: "Can you help my business show up in ChatGPT?",
    a: ["Yes. We set up your site so AI tools can read it, understand what you do and where you work, and recommend you when people ask."],
  },
  {
    q: "Do you work with businesses like mine?",
    a: [
      "Most of the businesses we work with are small, local and owner-run, from contractors to health practices to retail. If customers search for what you do, SEO can help.",
    ],
  },
];

/* ---------- Websites and Maps/AI bullets (Brandon's text) ---------- */

export function websiteItems(phones: string, towns: string): IconItem[] {
  return [
    { icon: PencilRuler, t: "Custom design.", d: "Built around your business, not a template everyone else has." },
    { icon: Smartphone, t: "Fast on phones.", d: phones },
    { icon: FileText, t: "A page for every service and town.", d: towns },
    { icon: Bot, t: "Built for AI search.", d: "Structured so ChatGPT and Google’s AI can read and recommend you." },
    { icon: KeyRound, t: "Yours to keep.", d: "Your website, your domain and your content stay yours." },
  ];
}

export const MAPS_AI: LeadItem[] = [
  {
    t: "Google Business Profile.",
    d: "We optimize your categories, services and description, and help you build a steady flow of reviews.",
  },
  {
    t: "AI search.",
    d: (
      <>
        We set up your site so <Link href="/ai-search-visibility">ChatGPT, Gemini and Google&rsquo;s AI Overviews</Link>{" "}
        can read it and recommend you.
      </>
    ),
  },
];

/* ---------- Real client work (only clients already on /work) ---------- */

const ALT: Record<string, string> = {
  "confetti-and-co":
    "Confetti & Co. website by River City Digital: the script logo with two pink balloons and the line Where every celebration sparkles, on cream with pastel dots",
  "lindas-cheesecakes":
    "Linda’s Specialty Cheesecakes website by River City Digital: the home page headline, Cheesecakes For All Occasions, beside a photo of a decorated cheesecake",
  "seth-anthony":
    "Seth Anthony website by River City Digital: the launch collection page, twelve rings strung on a chain over deep red fur",
};

const SIZE: Record<string, [number, number]> = {
  "confetti-and-co": [1600, 840],
  "lindas-cheesecakes": [1440, 798],
  "seth-anthony": [1440, 748],
};

export function clientShots(slugs: string[]): ClientShot[] {
  return slugs.map((slug) => {
    const p = PROJECTS.find((x) => x.slug === slug)!;
    const [width, height] = SIZE[slug];
    return { slug, name: p.name, where: p.where, img: p.img, alt: ALT[slug], width, height };
  });
}

/** The same client work as cards for the "local work" row. */
export function workCards(slugs: string[]): WorkCard[] {
  return clientShots(slugs).map((c) => {
    const p = PROJECTS.find((x) => x.slug === c.slug)!;
    return { key: c.slug, href: `/work/${c.slug}`, name: c.name, where: c.where, text: p.blurb, img: c.img, alt: c.alt, width: c.width, height: c.height };
  });
}

/* ---------- Small link lines ---------- */

export function LinkLine({ lead, href, label }: { lead: string; href: string; label: string }): ReactNode {
  return (
    <>
      {lead}{" "}
      <Link href={href}>
        {label}
        <span aria-hidden="true"> →</span>
      </Link>
    </>
  );
}
