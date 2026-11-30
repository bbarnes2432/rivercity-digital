/* St. Charles County towns shared by /website-design-st-charles-mo and
 * /seo-st-charles-mo. The one-line personality and the example searches are
 * shared; each page then adds its own note (what a website needs there vs.
 * what local search looks like there) so the two pages don't read the same.
 *
 * The searches are illustrative examples of how people in each town search,
 * not measured "trending" data, and the cards label them that way. */

export type Town = {
  id: string;
  name: string;
  blurb: string;
  web: string;
  seo: string;
  searches: string[];
};

export const TOWNS: Town[] = [
  {
    id: "st-charles",
    name: "St. Charles",
    blurb: "Brick-paved Main Street, Frenchtown antiques and the Katy Trail along the river.",
    web: "Shops and restaurants that live on weekend visitors need hours, menus and directions a phone can open in one tap.",
    seo: "Visitors search from the riverfront while locals search from home. Both need to find you, so the map listing has to be complete.",
    searches: ["restaurants main street st charles", "wedding venue st charles mo", "dentist st charles mo"],
  },
  {
    id: "st-peters",
    name: "St. Peters",
    blurb: "Mid Rivers Mall, the Rec-Plex and busy retail corridors in every direction.",
    web: "Lots of similar businesses within a few miles, so the site has to say quickly why you, and make booking easy.",
    seo: "Dense competition for the same categories. Reviews and a fully built Google Business Profile often decide who gets the call.",
    searches: ["hvac repair st peters mo", "pediatrician st peters", "hair salon st peters mo"],
  },
  {
    id: "ofallon",
    name: "O'Fallon",
    blurb: "One of Missouri's largest cities, still adding new subdivisions every year.",
    web: "New homeowners shop for contractors on their phones, so service pages and quote forms carry the site.",
    seo: "Home-services searches run high here. A page for each service you offer gives Google a clear match for each one.",
    searches: ["roofer o'fallon mo", "landscaping o'fallon mo", "family dentist o'fallon"],
  },
  {
    id: "wentzville",
    name: "Wentzville",
    blurb: "The GM plant, fast growth and new neighborhoods out along I-70.",
    web: "A growing market with newer competitors. A fast, clear site helps a local business look established.",
    seo: "Newer businesses are moving in, so the map results are still settling. Getting the basics right early pays off.",
    searches: ["plumber wentzville mo", "wentzville daycare", "auto repair wentzville"],
  },
  {
    id: "cottleville",
    name: "Cottleville",
    blurb: "Old Town restaurants and patios, with St. Charles Community College down the road.",
    web: "A small town where word of mouth still matters, so the site needs to back up what neighbors already say.",
    seo: "A small search area that borders bigger towns. Naming nearby areas you serve helps you show up past the city line.",
    searches: ["restaurants cottleville", "cottleville physical therapy", "home builders cottleville mo"],
  },
  {
    id: "lake-saint-louis",
    name: "Lake Saint Louis",
    blurb: "Lakefront homes, golf, and a hospital campus with medical offices around it.",
    web: "Professional and medical practices here need a site that feels as polished as the office.",
    seo: "People search both “lake saint louis” and “lake st louis,” so your pages and listings should cover both spellings.",
    searches: ["lake saint louis realtor", "lake st louis dentist", "boat dock repair lake saint louis"],
  },
];

export const TOWN_NAMES = TOWNS.map((t) => t.name);

export const SITE_URL = "https://rivercitydigitalco.com";

/* The shared LocalBusiness node in the root layout carries this @id. */
export const PROVIDER_REF = { "@id": `${SITE_URL}#business` };

export const AREA_SERVED = TOWN_NAMES.map((name) => ({
  "@type": "City",
  name: `${name}, MO`,
  containedInPlace: { "@type": "AdministrativeArea", name: "St. Charles County, Missouri" },
}));

/* Plain text for JSON-LD, where markup and entities don't render. */
export function plainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&[lr]squo;|&apos;|&#39;/g, "'")
    .replace(/&[lr]dquo;|&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

/* JSON-LD script body, with "<" escaped per the Next.js JSON-LD guide. */
export function ldJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
