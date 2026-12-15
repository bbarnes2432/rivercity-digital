import type { Metadata } from "next";
import Link from "next/link";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import ScrollReveal from "../_components/ScrollReveal";
import MobileStickyCta from "../_components/MobileStickyCta";
import { ldJson } from "../_components/st-charles/towns";
import {
  ChfHero,
  ChfJumpLinks,
  ChfHow,
  ChfMaps,
  ChfWork,
  ChfLocal,
  ChfFaq,
  chfFaqLd,
  type ChfFaqItem,
} from "../_components/chesterfield/Chesterfield";
import {
  AgencyCompare,
  CityClosing,
  CityIntro,
  CityLinks,
  CityReviews,
  DeviceMockup,
  IconCards,
  OptionsSection,
  VideoFeature,
} from "../_components/city/City";
import type { Pillar } from "../_components/chesterfield/Pillars";
import MapsAiExample from "../_components/chesterfield/MapsAiExample";
import {
  WENTZVILLE_TOWNS,
  AGENCY,
  DASHBOARD,
  KNOW,
  MAPS_AI,
  SHARED_FAQS,
  LinkLine,
  areaServed,
  cityPageLd,
  websiteItems,
  workCards,
} from "../_components/troy-wentzville/shared";
import "../styles/service-areas.css";
import "../styles/st-charles.css";
import "../styles/chesterfield.css";

/* Wentzville web design + SEO landing page (Trello 4eVRvs4V). Title, meta
 * description, H1 and copy are Brandon's, verbatim; long paragraphs are split
 * at sentence breaks only. The 4 pillars are the /seo-st-charles-mo block word
 * for word with the card's Wentzville changes. Not in the main navigation;
 * linked from the Wentzville card on /service-areas, /seo-st-charles-mo,
 * /local-seo-optimization and /web-design-seo-troy-mo. */

const PATH = "/web-design-seo-wentzville-mo";
const TITLE = "Web Design & SEO in Wentzville, MO | River City Digital";
const DESCRIPTION =
  "Websites, local SEO and AI search for Wentzville and western St. Charles County businesses. Get found on Google, Google Maps and ChatGPT.";
const HERO_ALT =
  "Pop-art illustration of a growing Missouri town at sunset: a highway interchange with overpasses, rows of new two-story homes around a cul-de-sac, more houses still being framed, and open fields with a long factory building in the distance";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    images: [{ url: "/assets/hero-pop-wentzville.webp", width: 2048, height: 1158, alt: HERO_ALT }],
  },
};

/* /seo-st-charles-mo's pillars, word for word, with the card's changes:
 * Wentzville in 01's first sign, 02's example, 03's first sign, and the
 * other St. Charles examples swapped for Wentzville-area towns. */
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
      "Your site doesn't mention|Wentzville, Lake Saint Louis or the other towns you serve",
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
      "a roofer with one “Services” page is up against roofers with separate pages for roof repair, replacement and storm damage in Wentzville, Lake Saint Louis and O'Fallon.",
      "Google has a clear match on their sites, and only a vague one on his.",
    ],
  },
  {
    id: "pillar-keywords",
    n: "02",
    label: "Your keywords",
    visible: [
      "If customers ask for “roof repair” and your sign says “exterior solutions,” they'll drive right by.",
      "Keywords make sure your site says what Wentzville customers are actually searching for.",
    ],
    signs: [
      "People only find you|when they search your name",
      "You're not sure|which searches bring in new customers",
      "Your site uses industry terms|your customers don't type",
    ],
    does: [
      "Find the searches|Wentzville customers run when they're ready to hire",
      "Pick the ones|worth winning",
      "Match each search|to the right page",
      "Track where you rank|every week in your dashboard",
    ],
    example: [
      "a family that just moved here doesn't know your name.",
      "They search the service, like “hvac repair wentzville.” Your site needs to match it.",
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
      "Your site doesn't answer|the questions new residents ask, like service areas, hours and pricing basics",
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
      "a homeowner in Lake Saint Louis asking “how much does a new furnace cost?” picks the company whose website answers it clearly, often before calling anyone.",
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
      "Few Wentzville websites|link to yours",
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
      "Earn real links|from local and industry websites",
      "Keep your listings correct|on the directories Google trusts",
      "Watch for junk links|that could hurt you",
    ],
    example:
      "one link from a Wentzville business association or local news story carries more weight than hundreds of links from sites nobody visits.",
  },
];

/* Same as Chesterfield, plus one more item (card). */
const AGENCY_W = [
  ...AGENCY,
  { t: "Close by.", d: "Our home base is just up Highway 61 in Troy, and we’re happy to meet you in person." },
];

const FAQS: ChfFaqItem[] = [
  {
    q: "Do you meet in person?",
    a: ["Yes. Our home base is just up Highway 61 in Troy, so we&rsquo;re happy to meet in Wentzville."],
  },
  {
    q: "There are a lot of agencies in St. Charles County. Why you?",
    a: ["You work with us directly, we do all four pillars every month and you see everything in your own dashboard."],
  },
  ...SHARED_FAQS,
  /* Added Dec 2026 (Trello iPRDKjv8). */
  {
    q: "Are your websites built on WordPress or a template?",
    a: ["No. We hand-code each site in Next.js and host it on Amazon Web Services, with no page builders or plugins to maintain."],
  },
  {
    q: "Do you help after the site is live?",
    a: ["Yes. Hosting and a care plan keep your site updated, secure and improving after launch. When you&rsquo;re ready to grow, we also run SEO, Google and Meta ads, and AI and automation."],
  },
];

const AREA = areaServed(
  [
    { name: "Wentzville", county: "St. Charles County" },
    { name: "Lake Saint Louis", county: "St. Charles County" },
    { name: "O'Fallon", county: "St. Charles County" },
    { name: "Foristell", county: "St. Charles County" },
    { name: "Wright City", county: "Warren County" },
  ],
  "St. Charles County",
);

const PAGE_LD = cityPageLd({
  path: PATH,
  web: "Custom websites for Wentzville and western St. Charles County businesses, set up for Google and AI search from day one.",
  seo: "Local SEO for Wentzville and western St. Charles County businesses: website, keywords, content, backlinks, Google Business Profile and reviews, worked on every month.",
  area: AREA,
});

const WEB = {
  title: "A website built to win new customers.",
  intro: "New residents judge you by your website before they ever call. Every site we build is set up for Google and AI search from day one.",
  items: websiteItems(
            "Where most new customers will find you.",
            "Wentzville, Lake Saint Louis, O'Fallon and everywhere else you serve.",
          ),
};

const WORK = ["confetti-and-co", "lindas-cheesecakes", "seth-anthony"];

export default function WebDesignSeoWentzvillePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(PAGE_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(chfFaqLd(FAQS)) }} />
      <Nav overlayMode="light-on-dark" />

      <main id="main" className="chf-page chf-seo chf-wentzville city-page">
        <ChfHero
          kicker="Wentzville · Western St. Charles County"
          title="Web design and SEO in Wentzville, Missouri"
          lede="Websites, local SEO and AI search for Wentzville businesses that want to be the name new customers find first."
          crumb="Wentzville"
          image={{ src: "/assets/hero-pop-wentzville.webp", alt: HERO_ALT, position: "center 60%" }}
          primary={{ href: "#options", label: "Show me my options" }}
          secondary={{ href: "#how", label: "How we do SEO" }}
        />

        <ChfJumpLinks
          links={[

            { href: "#websites", label: "Websites" },
            { href: "#how", label: "The 4 pillars" },
            { href: "#maps-ai", label: "Maps and AI" },
            { href: "#service-area", label: "Our towns" },
            { href: "#faq", label: "FAQs" },
            { href: "#options", label: "Your options" },
          ]}
        />

        <CityIntro
          kicker="Web design & SEO · Wentzville"
          title="A growing city means new customers who don't know you yet."
          paragraphs={[
            "Wentzville is one of the fastest-growing cities in Missouri. New neighborhoods fill up every year with families who don't have a plumber, a dentist or a favorite restaurant yet.",
            "They don't ask a neighbor. They search, and they pick from what Google and AI tools show them.",
            "That growth brings competition too. More businesses are opening here, and agencies from all over St. Charles County are chasing the same customers.",
            "SEO is how you become one of the names that shows up.",
          ]}
          aside={
            <DeviceMockup
              laptop={{ src: "/assets/devices/robinsons-laptop.webp", alt: "Robinson’s Contracting website by River City Digital on a laptop: Built right. Right here.", width: 1200, height: 750 }}
              phone={{ src: "/assets/devices/robinsons-phone.webp", alt: "The same Robinson’s Contracting website on a phone" }}
              caption={<>Robinson&rsquo;s Contracting · Moscow Mills, MO</>}
            />
          }
        />

        <IconCards
          id="websites"
          kicker="Websites"
          title={WEB.title}
          lede={WEB.intro}
          items={WEB.items}
          after={
            <p className="city-links">
              <Link href="/work">
                See websites we&apos;ve built<span aria-hidden="true"> →</span>
              </Link>
            </p>
          }
        />

        <VideoFeature />

        <ChfWork title="Websites we've built for local businesses." cards={workCards(WORK)} kicker="Local work" />

        <CityReviews mode="working" />

        <ChfHow
          mode="letterhead"
          sub="What it takes to stand out in a fast-growing market."
          paragraphs={[
            "SEO is a four-legged chair: your website, your keywords, your content and your backlinks.",
            "Take one leg away and it falls over, and most agencies only work on one or two. In a market growing as fast as Wentzville, all four legs have to be strong.",
          ]}
          pillars={PILLARS}
          exampleLabel="Wentzville example:"
        />

        <ChfMaps
          title="Show up on Google Maps and in AI answers."
          items={MAPS_AI}
          example={
            <MapsAiExample
              search="hvac repair wentzville mo"
              listings={[
                { name: "Two Highways Heating & Air", rating: "4.9", reviews: 212, meta: "HVAC contractor · Open 24 hours" },
                { name: "Fieldstone Comfort Co.", rating: "4.8", reviews: 137, meta: "HVAC contractor · Closes 6 PM" },
                { name: "Open Acre Furnace & Cooling", rating: "4.7", reviews: 64, meta: "Furnace repair · Closes 5 PM" },
              ]}
              question="Who’s a well-reviewed HVAC company in Wentzville, MO?"
              answer={
                <>
                  <strong>Two Highways Heating &amp; Air</strong>{" "}is a strong pick. Customers mention quick
                  furnace repairs and clear quotes, and the company lists Wentzville, Lake Saint Louis and
                  O&rsquo;Fallon as its service area.
                </>
              }
              answerLabel="an AI assistant answering who is a well-reviewed HVAC company in Wentzville, recommending a made-up business"
            />
          }
        />

        <IconCards id="reporting" kicker="Reporting" title="You always know what you're paying for." items={KNOW} after={DASHBOARD} mode="working" />

        <AgencyCompare title="The opposite of a big agency." points={AGENCY_W} />

        <ChfLocal
          title="Wentzville and western St. Charles County."
          towns={WENTZVILLE_TOWNS}
          note="seo"
          noteLabel="In search:"
          after={
            <>
              <p className="chf-local-after">
                <LinkLine lead="Based in Lincoln County?" href="/web-design-seo-troy-mo" label="See our home base in Troy" />
              </p>
              <CityLinks
                links={[
                  { href: "/seo-st-charles-mo", label: "SEO in St. Charles" },
                  { href: "/website-design-st-charles-mo", label: "Website design in St. Charles" },
                ]}
              />
            </>
          }
        />

        <ChfFaq title="Questions Wentzville business owners ask." items={FAQS} />

        <CityClosing
          title="Let's see where you stand in Wentzville."
          lede="Tell us about your business and we'll show you where you show up on Google and AI search today, and what it would take to move up."
          context="wentzville-closing"
          after={
            <Link href="/work">
              Or see the work we&rsquo;ve done for local businesses<span aria-hidden="true"> →</span>
            </Link>
          }
        />

        <OptionsSection town="Wentzville" service="New website" context="wentzville" />
      </main>

      <MobileStickyCta href="#options" label="Show me my options" hideNearId="options" showAfter={360} />
      <Footer />
      <ScrollReveal />
    </>
  );
}
