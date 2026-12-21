/* Chesterfield and West County towns shared by /website-design-chesterfield-mo
 * and /marketing-agency-chesterfield-mo (Trello TQbEI4Qy, ikhEToaY, SAGnZeN8).
 *
 * The town line ("blurb") is shared. Each page adds its own note, what a
 * website has to do there vs. what local search looks like there, so the two
 * pages don't read the same. Searches are labeled as examples on the cards;
 * they are illustrations of how people search, not measured data. */

import { SITE_URL } from "../st-charles/towns";

export type Town = {
  id: string;
  name: string;
  blurb: string;
  /** What a website has to do there (website pages). */
  web?: string;
  /** What local search looks like there (SEO pages). */
  seo?: string;
  searches: string[];
};

export const TOWNS: Town[] = [
  {
    id: "chesterfield",
    name: "Chesterfield",
    blurb: "Office parks along I‑64, outlet shopping and big-box stores in Chesterfield Valley, and the Spirit of St. Louis Airport out on the river bottoms.",
    web: "Clients here compare you to two or three others before they call. Your site has to look as established as the office you work out of.",
    seo: "Valley retail, I‑64 offices and the neighborhoods up the hill all search differently. One generic page can’t cover all three.",
    searches: ["med spa chesterfield mo", "financial advisor chesterfield", "kitchen remodel chesterfield mo"],
  },
  {
    id: "wildwood",
    name: "Wildwood",
    blurb: "Wooded hills, big lots, horse country and Babler State Park.",
    web: "Homeowners on big lots hire for big projects. Your site should show finished work up close and make a quote easy to ask for.",
    seo: "Homes are spread out, so searches often name the city outright. A page that says Wildwood gives Google something to match.",
    searches: ["tree service wildwood mo", "fence installer wildwood", "horse boarding wildwood mo"],
  },
  {
    id: "ballwin",
    name: "Ballwin",
    blurb: "Subdivision streets and family businesses strung along Manchester Road.",
    web: "Parents book lessons, dentists and camps from their phones between pickups. Hours, prices and booking have to be one tap away.",
    seo: "Manchester Road is lined with businesses in the same categories. Reviews and a full Google Business Profile usually break the tie.",
    searches: ["swim lessons ballwin", "pediatric dentist ballwin mo", "dance studio ballwin"],
  },
  {
    id: "ellisville",
    name: "Ellisville",
    blurb: "Where Clarkson Road crosses Manchester. Home to Bluebird Park.",
    web: "A small city where neighbors share recommendations. Your site has to back up what people are already saying about you.",
    seo: "The city is small and borders Ballwin, Wildwood and Clarkson Valley. Naming the towns around you widens where you show up.",
    searches: ["auto repair ellisville mo", "hair salon ellisville", "physical therapy ellisville"],
  },
  {
    id: "town-and-country",
    name: "Town and Country",
    blurb: "Large wooded lots, private schools and Maryville University, just off I‑64.",
    web: "Clients expect a polished, private experience. A clean, quiet site with clear credentials fits better than a loud one.",
    seo: "People search “Town and Country” and “Town & Country” both ways. Your pages and listings should use the city’s full name.",
    searches: ["estate planning attorney town and country", "interior designer town and country mo", "orthodontist town and country"],
  },
  {
    id: "clarkson-valley",
    name: "Clarkson Valley",
    blurb: "A small, almost entirely residential city between Chesterfield and Ellisville.",
    web: "There’s barely a storefront here, so local businesses come to the door. A service site needs a clear service-area page and an easy way to book.",
    seo: "With almost no businesses inside the city line, searches here pull from Chesterfield and Ellisville. A service-area page helps you show up for both.",
    searches: ["house cleaning clarkson valley", "lawn care clarkson valley mo", "pool service clarkson valley"],
  },
  {
    id: "creve-coeur",
    name: "Creve Coeur",
    blurb: "Olive Boulevard restaurants, medical offices and the Mercy hospital campus off New Ballas.",
    web: "Patients and professional clients check credentials first. Bios, insurance and directions need their own clear pages.",
    seo: "Medical and professional searches are crowded here. Each service and each provider needs its own page to compete.",
    searches: ["dermatologist creve coeur", "physical therapy creve coeur mo", "restaurants olive blvd creve coeur"],
  },
  {
    id: "maryland-heights",
    name: "Maryland Heights",
    blurb: "Westport Plaza, the riverfront casino and amphitheater, and Creve Coeur Lake Park.",
    web: "Lots of office workers and visitors searching on the go. Menus, hours and directions have to load fast on a phone.",
    seo: "Nearby searches spike around events and the workday. A complete map listing with current hours catches people who are already close.",
    searches: ["lunch near westport plaza", "hotel maryland heights mo", "commercial cleaning maryland heights"],
  },
];

export const TOWN_NAMES = TOWNS.map((t) => t.name);

export const AREA_SERVED = [
  ...TOWN_NAMES.map((name) => ({
    "@type": "City",
    name: `${name}, MO`,
    containedInPlace: { "@type": "AdministrativeArea", name: "St. Louis County, MO" },
  })),
  { "@type": "AdministrativeArea", name: "St. Louis County, MO" },
];
export { SITE_URL };
