import type { Metadata } from "next";
import Link from "next/link";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import Ticker from "../_components/Ticker";
import ScrollReveal from "../_components/ScrollReveal";
import MobileStickyCta from "../_components/MobileStickyCta";
import { StcSpec } from "../_components/st-charles/StCharles";
import { ldJson } from "../_components/st-charles/towns";
import {
  ChfHero,
  ChfJumpLinks,
  ChfIntro,
  ChfWebsites,
  ChfHow,
  ChfMaps,
  ChfPoints,
  ChfLocal,
  ChfFaq,
  ChfClosing,
  chfFaqLd,
  type ChfFaqItem,
} from "../_components/chesterfield/Chesterfield";
import type { Pillar } from "../_components/chesterfield/Pillars";
import MapsAiExample from "../_components/chesterfield/MapsAiExample";
import {
  TROY_TOWNS,
  AGENCY,
  DASHBOARD,
  KNOW,
  MAPS_AI,
  SHARED_FAQS,
  LinkLine,
  areaServed,
  cityPageLd,
  clientShots,
  websiteItems,
} from "../_components/troy-wentzville/shared";
import "../styles/service-areas.css";
import "../styles/st-charles.css";
import "../styles/chesterfield.css";

/* Troy and Lincoln County web design + SEO landing page (Trello WX9ln707).
 * Troy is River City Digital's home base (the Google Business Profile is
 * verified here), so the page leads with that. Title, meta description, H1
 * and copy are Brandon's, verbatim; long paragraphs are split at sentence
 * breaks only. The 4 pillars are the /seo-st-charles-mo block word for word
 * with the card's Lincoln County changes. Not in the main navigation; linked
 * from the Troy card on /service-areas, /local-seo-optimization and
 * /web-design-seo-wentzville-mo. */

const PATH = "/web-design-seo-troy-mo";
const TITLE = "Web Design & SEO in Troy, MO | River City Digital";
const DESCRIPTION =
  "Websites, local SEO and AI search from a family-owned agency based in Troy. Get found on Google, Google Maps and ChatGPT across Lincoln County.";
const HERO_ALT =
  "Pop-art illustration of a small Missouri farm town at sunset: a row of red-brick storefronts with awnings and street lamps, and a divided highway curving through rolling farmland past a red barn, grain silos, hay bales and a water tower";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    images: [{ url: "/assets/hero-pop-troy.webp", width: 2048, height: 1158, alt: HERO_ALT }],
  },
};

/* /seo-st-charles-mo's pillars, word for word, with the card's changes:
 * Lincoln County in 01's first sign, 02's example and 04's first "See what
 * we do" bullet, and the other St. Charles examples swapped for Lincoln
 * County towns (Troy, Moscow Mills, Winfield). */
const PILLARS: Pillar[] = [
  {
    id: "pillar-website",
    n: "01",
    label: "Your website",
    note: "(on-site SEO)",
    visible: [
      "Your website is your storefront. If the sign is hard to read and the door sticks, Google walks right past it, just like a customer would.",
    ],
    signs: [
      "Your site never mentions|Troy, Moscow Mills or the other Lincoln County towns you serve",
      "It loads slowly|on a phone",
      "All your services|live on one page",
    ],
    does: [
      "Write a clear title|and description for every page",
      "Speed up your site|on phones and fix anything broken",
      "Add business code (schema)|with your services and service area",
      "Build pages|for each service and each town you serve",
    ],
    example: [
      "a roofer with one “Services” page is up against roofers with separate pages for roof repair, replacement and storm damage in Troy, Moscow Mills and Winfield.",
      "Google has a clear match on their sites, and only a vague one on his.",
    ],
  },
  {
    id: "pillar-keywords",
    n: "02",
    label: "Your keywords",
    visible: [
      "If customers ask for “roof repair” and your sign says “exterior solutions,” they'll drive right by.",
      "Keywords make sure your site says what Lincoln County customers are actually searching for.",
    ],
    signs: [
      "People only find you|when they search your name",
      "You're not sure|which searches bring in new customers",
      "Your site uses industry terms|your customers don't type",
    ],
    does: [
      "Find the searches|Lincoln County customers run when they're ready to hire",
      "Pick the ones|worth winning",
      "Match each search|to the right page",
      "Track where you rank|every week in your dashboard",
    ],
    example: [
      "someone in Troy searches “plumber near me.” Someone in Elsberry searches “plumber Lincoln County.”",
      "Your site needs to speak both.",
    ],
  },
  {
    id: "pillar-content",
    n: "03",
    label: "Your content",
    visible: [
      "Every helpful page works like a salesperson who never clocks out, answering customers' questions before they ever call you.",
    ],
    signs: [
      "Your services|get a sentence or two each",
      "Nothing on your site|has changed in a year",
      "You answer the same questions|on every call",
    ],
    does: [
      "Add new content|around your services and the towns you serve",
      "Turn customers' phone questions|into pages and FAQs",
      "Keep older pages|current",
      "Write it so ChatGPT and Google's AI answers|can quote it",
    ],
    example:
      "a homeowner in Moscow Mills asking “how much does a new furnace cost?” picks the company whose website answers it clearly, often before calling anyone.",
  },
  {
    id: "pillar-backlinks",
    n: "04",
    label: "Your backlinks",
    visible: [
      "Every backlink is a reference telling Google your business is legit. But Google checks who the reference is from.",
      "Being mentioned on trusted, high-authority websites is like having CEOs as references on your resume.",
      "Thousands of spam links are like a list of family members: they don't convince anyone, and Google trusts you less for them.",
    ],
    signs: [
      "Competitors with weaker sites|still outrank you",
      "Few Lincoln County websites|link to yours",
      "You've tried a cheap link package|before",
    ],
    callout: {
      title: "What is “authority”?",
      body: [
        "Think of it like a credit score for your website. You can't buy a good one overnight.",
        "It builds over time as trusted websites link to you, the same way paying your bills on time builds credit.",
        "When two businesses look equally good, Google tends to rank the one it trusts more.",
      ],
    },
    does: [
      "Earn real links|from local websites, like the Lincoln County chamber, local news and community groups",
      "Keep your listings correct|on the directories Google trusts",
      "Watch for junk links|that could hurt you",
    ],
    example:
      "one link from a Troy business association or local news story carries more weight than hundreds of links from sites nobody visits.",
  },
];

const FAQS: ChfFaqItem[] = [
  {
    q: "Do you meet in person?",
    a: ["Yes. Troy is our home base, so we&rsquo;re happy to meet anywhere in Lincoln County."],
  },
  {
    q: "I'm a small town business. Is SEO worth it?",
    a: ["Usually more than in the city. Fewer businesses compete for the same searches, so good work shows up faster."],
  },
  ...SHARED_FAQS,
];

const AREA = areaServed(
  [
    { name: "Troy", county: "Lincoln County" },
    { name: "Moscow Mills", county: "Lincoln County" },
    { name: "Old Monroe", county: "Lincoln County" },
    { name: "Hawk Point", county: "Lincoln County" },
    { name: "Winfield", county: "Lincoln County" },
    { name: "Elsberry", county: "Lincoln County" },
  ],
  "Lincoln County",
);

const PAGE_LD = cityPageLd({
  path: PATH,
  web: "Custom websites for Troy and Lincoln County businesses, set up for Google and AI search from day one.",
  seo: "Local SEO for Troy and Lincoln County businesses: website, keywords, content, backlinks, Google Business Profile and reviews, worked on every month.",
  area: AREA,
});

export default function WebDesignSeoTroyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(PAGE_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(chfFaqLd(FAQS)) }} />
      <Nav overlayMode="light-on-dark" />

      <main id="main" className="chf-page chf-seo chf-troy">
        <ChfHero
          kicker="Troy · Lincoln County · Our home base"
          title="Web design and SEO in Troy and Lincoln County"
          lede="Websites, local SEO and AI search from a family-owned agency that lives right here."
          crumb="Troy"
          image={{ src: "/assets/hero-pop-troy.webp", alt: HERO_ALT, position: "center 62%" }}
          proof={["Based in Troy", "Family-owned"]}
          primary={{ href: "/contact", label: "Get your free audit" }}
          secondary={{ href: "#how", label: "How we do SEO" }}
        />

        <div className="stc-ticker chf-ticker">
          <Ticker label="Filed in" items={TROY_TOWNS.map((t) => t.name)} tone="light" />
        </div>

        <ChfJumpLinks
          links={[
            { href: "#home-base", label: "Our home base" },
            { href: "#websites", label: "Websites" },
            { href: "#how", label: "The 4 pillars" },
            { href: "#maps-ai", label: "Maps and AI" },
            { href: "#service-area", label: "Our towns" },
            { href: "#faq", label: "FAQs" },
            { href: "#audit", label: "Free audit" },
          ]}
        />

        <ChfIntro
          id="home-base"
          title="Troy is our home base."
          paragraphs={[
            "River City Digital is run from Troy. We live here, our family is here, and we shop at the same businesses you do.",
            "That matters when you hire a marketing agency. You shouldn't have to settle for one 45 minutes away that has never driven Highway 61 or doesn't know Moscow Mills from Old Monroe.",
            "And when you want to talk face to face, we're happy to meet in person, anywhere in Lincoln County.",
          ]}
        />

        <ChfWebsites
          title="A website that gets you found, not just one that looks nice."
          intro="In a small town, your website is often the first impression, before anyone walks in or calls. Every site we build is set up for Google and AI search from day one."
          items={websiteItems(
            "Where most of your customers will find you.",
            "So Google knows what you do and every town you serve.",
          )}
          clients={clientShots(["confetti-and-co", "lindas-cheesecakes"])}
          link={{ href: "/work", label: "See websites we've built" }}
        />

        <ChfHow
          sub="What it takes to get found, and what we do every month."
          paragraphs={[
            "SEO is a four-legged chair: your website, your keywords, your content and your backlinks.",
            "Take one leg away and it falls over, and most agencies only work on one or two. We work on all four every month.",
          ]}
          pillars={PILLARS}
          exampleLabel="Lincoln County example:"
        />

        <ChfMaps
          title="In a small town, the map results do the heavy lifting."
          intro="Most people in Lincoln County don't type the town name. They search “near me,” and Google shows the closest businesses with a complete, active profile."
          items={MAPS_AI}
          example={
            <MapsAiExample
              search="plumber near me"
              listings={[
                { name: "Red Barn Plumbing & Drain", rating: "4.9", reviews: 96, meta: "Plumber · 2.1 mi · Open 24 hours" },
                { name: "Fencerow Plumbing Co.", rating: "4.8", reviews: 58, meta: "Plumber · 3.4 mi · Closes 5 PM" },
                { name: "Silo Ridge Plumbing", rating: "4.6", reviews: 31, meta: "Plumber · 6.8 mi · Closes 4 PM" },
              ]}
              question="Who’s a well-reviewed plumber near Troy, MO?"
              answer={
                <>
                  <strong>Red Barn Plumbing &amp; Drain</strong>{" "}is a strong pick. Customers mention fast
                  callbacks and fair prices, and the company lists Troy, Moscow Mills and Winfield as its
                  service area.
                </>
              }
              answerLabel="an AI assistant answering who is a well-reviewed plumber near Troy, recommending a made-up business"
            />
          }
        />

        <StcSpec id="reporting" title="You always know what you're paying for." items={KNOW} after={DASHBOARD} />

        <ChfPoints id="agency" title="The opposite of a big agency." points={AGENCY} dark />

        <ChfLocal
          title="Troy and all of Lincoln County."
          towns={TROY_TOWNS}
          note="seo"
          noteLabel="In search:"
          after={
            <LinkLine
              lead="Serving Wentzville too?"
              href="/web-design-seo-wentzville-mo"
              label="See web design and SEO in Wentzville"
            />
          }
        />

        <ChfFaq title="Questions Troy business owners ask." items={FAQS} />

        <ChfClosing
          id="audit"
          title="Let's see where you stand in Lincoln County."
          lede="Tell us about your business and we'll show you where you show up on Google and AI search today, and what it would take to move up."
          cta="Get your free audit"
          context="troy-closing"
          after={
            <Link href="/work">
              Or see the work we&rsquo;ve done for local businesses<span aria-hidden="true"> →</span>
            </Link>
          }
        />
      </main>

      <MobileStickyCta href="/contact" label="Get your free audit" hideNearId="audit" showAfter={360} />
      <Footer />
      <ScrollReveal />
    </>
  );
}
