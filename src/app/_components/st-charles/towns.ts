/* The St. Charles County towns on /marketing-agency-st-charles-mo, plus the
 * schema helpers every city page shares. */

export const TOWN_NAMES = ["St. Charles", "St. Peters", "O'Fallon", "Wentzville", "Cottleville", "Lake Saint Louis"];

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
