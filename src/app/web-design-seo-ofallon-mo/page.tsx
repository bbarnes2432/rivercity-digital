import type { Metadata } from "next";
import Link from "next/link";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import ScrollReveal from "../_components/ScrollReveal";
import MobileStickyCta from "../_components/MobileStickyCta";
import Ticker from "../_components/Ticker";
import BookCallLink from "../_components/BookCallLink";
import { PHONE } from "../_components/contact-info";
import { PROVIDER_REF, SITE_URL, ldJson } from "../_components/st-charles/towns";
import { ChfJumpLinks, ChfHow, ChfFaq, chfFaqLd, type ChfFaqItem, type LeadItem } from "../_components/chesterfield/Chesterfield";
import type { Pillar } from "../_components/chesterfield/Pillars";
import { CityClosing, CityReviews, NearbyAreas, VideoFeature } from "../_components/city/City";
import { DASHBOARD } from "../_components/troy-wentzville/shared";
import { OflFeatured, OflHero, OflSplit, OflTownStrip } from "../_components/ofallon/OFallon";
import LocalSeoVideo from "../_components/LocalSeoVideo";
import "../styles/service-areas.css";
import "../styles/st-charles.css";
import "../styles/chesterfield.css";
import "../styles/ofallon.css";

/* O'Fallon, MO web design + SEO landing page (Trello cjfbwxvX). Title, meta
 * description, H1 and copy are Brandon's, verbatim; long paragraphs are split
 * at sentence breaks only. Per the card, titles, headings, alt text and
 * schema always say "O'Fallon, MO" or "O'Fallon, Missouri", never bare
 * "O'Fallon", so Google doesn't confuse it with O'Fallon, Illinois. Laid out
 * differently from the Wentzville page (split hero with phone, no town
 * cards, 2x2 pillars, one featured build, no big-agency table). Reviews and
 * the featured project are this page's own (Brandon, Dec 20). Not in the
 * main navigation; linked from the O'Fallon card on /service-areas, the
 * O'Fallon town card on the Wentzville page and the St. Charles pages. */

const PATH = "/web-design-seo-ofallon-mo";
const TITLE = "Web Design & SEO in O'Fallon, MO | River City Digital";
const DESCRIPTION =
  "Websites, local SEO and AI search for O'Fallon, Missouri businesses. Stand out in St. Charles County's busiest market on Google, Google Maps and ChatGPT.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    images: [
      {
        url: "/assets/work/wellness-collective-hero-poster.webp",
        width: 1600,
        height: 900,
        alt: "The Wellness Collective website by River City Digital, for a practice in St. Peters, next door to O'Fallon, MO",
      },
    ],
  },
};

/* ---------- Copy ---------- */

const MISSOURI: LeadItem[] = [
  { t: "Say Missouri everywhere.", d: "Page titles, headings, your footer and your Google Business Profile should all say O'Fallon, MO." },
  { t: "Name your neighborhoods.", d: "Winghaven, the Highway K corridor and the towns around you tell Google exactly where you are." },
  { t: "Match your listings.", d: "Your name, address and phone should read the same on every directory, so Google trusts which O'Fallon is yours." },
];

const WEBSITES: LeadItem[] = [
  { t: "Designed for your business.", d: "No template that three of your competitors are also using." },
  { t: "Built for phones.", d: "Clear buttons to call, get a quote or book, right at the top." },
  { t: "A page for each service.", d: "So you show up for every job you do, not just your main one." },
  {
    t: "Readable by AI.",
    d: (
      <>
        Structured so <Link href="/ai-search-visibility">ChatGPT and Google&apos;s AI</Link>{" "}can understand and recommend you.
      </>
    ),
  },
  { t: "Owned by you.", d: "Your website, your domain and your content." },
];

const TIE: LeadItem[] = [
  { t: "Reviews.", d: "More recent reviews, and replies to them. We help you build a steady flow." },
  { t: "A complete Google profile.", d: "Services, photos, hours and posts kept current." },
  { t: "Proof on your website.", d: "Real photos of your work, real customer quotes and clear pricing basics." },
  { t: "Showing up in AI answers.", d: "Being the name ChatGPT and Google's AI suggest when someone asks." },
];

/* /seo-st-charles-mo's pillars, word for word, with the card's O'Fallon
 * changes: 01's first sign, 02's example, 03's first sign, and the other
 * St. Charles examples swapped for O'Fallon, St. Peters and Dardenne Prairie. */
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
      "Your site says O'Fallon|but never says Missouri, or never mentions the towns around you",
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
      "a roofer with one “Services” page is up against roofers with separate pages for roof repair, replacement and storm damage in O'Fallon, St. Peters and Dardenne Prairie.",
      "Google has a clear match on their sites, and only a vague one on his.",
    ],
  },
  {
    id: "pillar-keywords",
    n: "02",
    label: "Your keywords",
    visible: [
      "If customers ask for “roof repair” and your sign says “exterior solutions,” they'll drive right by.",
      "Keywords make sure your site says what O'Fallon customers are actually searching for.",
    ],
    signs: [
      "People only find you|when they search your name",
      "You're not sure|which searches bring in new customers",
      "Your site uses industry terms|your customers don't type",
    ],
    does: [
      "Find the searches|O'Fallon customers run when they're ready to hire",
      "Pick the ones|worth winning",
      "Match each search|to the right page",
      "Track where you rank|every week in your dashboard",
    ],
    example: [
      "a customer in Winghaven searches 'roofer near me.' Another types 'roofer o'fallon mo.'",
      "Your site needs to show up for both.",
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
      "Your site doesn't answer|what customers ask before they call, like which towns you cover and what a job usually involves",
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
      "a homeowner in St. Peters asking “how much does a new furnace cost?” picks the company whose website answers it clearly, often before calling anyone.",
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
      "Few O'Fallon websites|link to yours",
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
      "one link from an O'Fallon business association or local news story carries more weight than hundreds of links from sites nobody visits.",
  },
];

const TOWNS = [
  { name: "O'Fallon, MO", line: "Winghaven, the Highway K corridor and neighborhoods on both sides of I-70." },
  { name: "St. Peters", line: "Right next door, with Mid Rivers Mall and a lot of the same customers." },
  { name: "Dardenne Prairie", line: "A small city along O'Fallon's southern edge. Most searches here name O'Fallon." },
  { name: "Cottleville", line: "Old Town Cottleville and St. Charles Community College, just east." },
  { name: "Lake Saint Louis", line: "Just west along I-70 and I-64, often searched as \u201cLake St. Louis.\u201d" },
];

const FAQS: ChfFaqItem[] = [
  {
    q: "Can Google really confuse me with O'Fallon, Illinois?",
    a: ["It can, especially when your website and listings just say &ldquo;O&rsquo;Fallon.&rdquo; Naming Missouri, your neighborhoods and nearby towns clears it up."],
  },
  {
    q: "There's a lot of competition in my category here. Is SEO still worth it?",
    a: ["Yes. A crowded market means more people searching too. The goal is to be one of the first few names they see, and the one that looks best when they compare."],
  },
  {
    q: "Do I have to be physically located in O'Fallon, MO to rank here?",
    a: ["It helps for the map results, but service-area businesses can still show up with a strong website, a page about O&rsquo;Fallon and good reviews from customers here."],
  },
  {
    q: "Will my current website hold me back?",
    a: ["Sometimes. Once we look at your site, we&rsquo;ll tell you honestly whether it can rank as is or whether a new site would get you further."],
  },
  {
    q: "How do I show up when people ask ChatGPT who to hire?",
    a: ["AI tools look at your website, your reviews and where else you&rsquo;re mentioned online. We set your site up so they can read it and work on the rest every month."],
  },
  {
    q: "Do you meet in person?",
    a: ["Yes. We&rsquo;re based in Troy, so O&rsquo;Fallon is an easy drive."],
  },
];

/* ---------- Schema ----------
 * ProfessionalService with the same name, phone and business type as the
 * Google Business Profile, no street address, on the layout's #business @id.
 * Two Service nodes; areaServed as City entries with addressRegion MO plus
 * St. Charles County. FAQPage from chfFaqLd, BreadcrumbList from the hero. */

const AREA_SERVED = [
  ...["O'Fallon", "St. Peters", "Dardenne Prairie", "Cottleville", "Lake Saint Louis"].map((name) => ({
    "@type": "City",
    name: `${name}, MO`,
    address: { "@type": "PostalAddress", addressLocality: name, addressRegion: "MO", addressCountry: "US" },
    containedInPlace: { "@type": "AdministrativeArea", name: "St. Charles County, MO" },
  })),
  {
    "@type": "AdministrativeArea",
    name: "St. Charles County, MO",
    address: { "@type": "PostalAddress", addressRegion: "MO", addressCountry: "US" },
  },
];

const PAGE_URL = `${SITE_URL}${PATH}`;
const PAGE_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}#business`,
      name: "River City Digital Co.",
      description: "Marketing agency",
      telephone: PHONE.href.replace("tel:", ""),
      url: SITE_URL,
      areaServed: AREA_SERVED,
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#website-design`,
      name: "Website Design",
      serviceType: "Website Design",
      description: "Custom websites for O'Fallon, Missouri businesses, set up for Google and AI search from day one.",
      url: PAGE_URL,
      provider: PROVIDER_REF,
      areaServed: AREA_SERVED,
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#local-seo`,
      name: "Local SEO",
      serviceType: "Local SEO",
      description: "Local SEO for O'Fallon, Missouri businesses: website, keywords, content, backlinks, Google Business Profile and reviews, worked on every month.",
      url: PAGE_URL,
      provider: PROVIDER_REF,
      areaServed: AREA_SERVED,
    },
  ],
};

export default function WebDesignSeoOfallonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(PAGE_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(chfFaqLd(FAQS)) }} />
      <Nav overlayMode="light-on-dark" />

      <main id="main" className="chf-page chf-seo ofl-page city-page">
        <OflHero
          kicker="O'Fallon, Missouri · St. Charles County"
          title="Web design and SEO for O'Fallon, Missouri businesses"
          lede="The biggest city in St. Charles County has a competitor in every category. We help you be the one customers find, and the one they pick."
          crumb="O'Fallon, MO"
          primary={{ href: "/contact", label: "Show me my options" }}
          secondary={{ href: "#how", label: "How we do SEO" }}
        />

        <div className="stc-ticker ofl-ticker">
          <Ticker label="Filed in" items={["O'Fallon", "St. Peters", "Dardenne Prairie", "Cottleville", "Lake Saint Louis"]} tone="light" />
        </div>

        <ChfJumpLinks
          links={[
            { href: "#missouri", label: "Missouri, not Illinois" },
            { href: "#websites", label: "Websites" },
            { href: "#video", label: "Video" },
            { href: "#ai", label: "Big jobs start in ChatGPT" },
            { href: "#how", label: "The 4 pillars" },
            { href: "#tie", label: "Winning a tie" },
            { href: "#towns", label: "Our towns" },
            { href: "#faq", label: "FAQs" },
            { href: "#options", label: "Your options" },
          ]}
        />

        <OflSplit
          id="missouri"
          kicker="O'Fallon, MO"
          title="Missouri, not Illinois."
          paragraphs={[
            "There are two O'Fallons, on opposite sides of the Mississippi. Google doesn't always know which one you mean.",
            "When your website and Google Business Profile just say \u201cO'Fallon,\u201d you can end up competing with Illinois businesses, or showing up for customers who will never drive to you.",
          ]}
          items={MISSOURI}
        />

        <OflSplit
          id="websites"
          kicker="Websites"
          mode="working"
          title="Your website is your tiebreaker."
          paragraphs={[
            "In O'Fallon, a customer usually finds three or four businesses that look the same on paper. The website decides who gets the call.",
            "Every site we build is set up for Google and AI search from day one.",
          ]}
          items={WEBSITES}
        />

        <VideoFeature
          kicker="Watch"
          title="From first call to launch, here's how we build it."
          lede="A few minutes on how we design, build and set up your site so customers in O'Fallon can find you on Google and AI search."
        />

        <OflFeatured
          kicker="Featured build · St. Peters, MO"
          title="The Wellness Collective"
          text="A St. Peters practice, right next door to O'Fallon, run by a licensed clinical social worker whose work covers both therapy and spiritual practice. We built a custom visual identity, with illustration, its own type and booking right on the page, so both sides of her practice feel like they belong together."
          links={[
            { href: "/work/the-wellness-collective", label: "See the full project" },
            { href: "/work", label: "See more of our work" },
          ]}
        />

        <CityReviews mode="letterhead" authors={["Seth Thompson", "Angelita Pritchett"]} />

        <OflSplit
          id="ai"
          kicker="AI search"
          mode="sunken"
          title="Big jobs start in ChatGPT."
          paragraphs={[
            "People still use Google for quick needs, like a plumber tonight. For bigger decisions, like a remodel, a new roof or a new dentist, more and more people research in ChatGPT first and ask it who to hire.",
            "If AI tools can't read your website or find good reviews about you, you're left off that short list before the customer ever searches Google.",
          ]}
          after={
            <Link href="/notes/chatgpt-remodel-mockups-who-to-hire">
              Read: Your customers are designing their remodel in ChatGPT<span aria-hidden="true"> →</span>
            </Link>
          }
        />

        <ChfHow
          layout="grid"
          sub="What it takes to get ahead in a crowded market."
          paragraphs={[
            "SEO is a four-legged chair: your website, your keywords, your content and your backlinks. Take one leg away and it falls over.",
            "In a city with this much competition, the businesses on top are usually strong on all four.",
          ]}
          pillars={PILLARS}
          exampleLabel="O'Fallon example:"
          video={<LocalSeoVideo />}
          after={
            <p className="chf-how-after">
              <Link href="/local-seo-optimization" className="stc-text-link">
                See our local SEO service<span aria-hidden="true"> →</span>
              </Link>
            </p>
          }
        />

        <OflSplit
          id="tie"
          kicker="Standing out"
          title="How to win a tie in O'Fallon, MO."
          paragraphs={["When several businesses are about the same distance away, Google and customers look at the details."]}
          items={TIE}
        />

        <OflSplit
          id="reporting"
          kicker="Reporting"
          mode="working"
          title="You'll see everything we do."
          paragraphs={[
            "You get your own dashboard showing where you rank and what we worked on, plus a meeting every two weeks to go over it. No contracts.",
          ]}
          below={DASHBOARD}
        />

        <OflTownStrip
          title="O'Fallon, MO and the towns around it."
          towns={TOWNS}
          after={
            <>
              Farther west?{" "}
              <Link href="/web-design-seo-wentzville-mo">
                See web design and SEO in Wentzville<span aria-hidden="true"> →</span>
              </Link>
            </>
          }
        />

        <ChfFaq title="Questions O'Fallon, MO business owners ask." items={FAQS} />

        <NearbyAreas
          links={[
            { href: "/web-design-seo-wentzville-mo", label: "Web design & SEO in Wentzville" },
            { href: "/marketing-agency-st-charles-mo", label: "Marketing agency in St. Charles" },
          ]}
        />

        <CityClosing
          id="options"
          kicker="Your options"
          title="Let's see what makes sense for your business."
          lede="Tell us a little about your business and we'll show you your options for showing up in O'Fallon, MO, on Google, Google Maps and AI tools."
          href="/contact"
          context="ofallon-options"
          note={
            <BookCallLink context="ofallon-options" className="city-closing-book">
              Prefer to talk? Pick a time <span aria-hidden="true">→</span>
            </BookCallLink>
          }
        />
      </main>

      <MobileStickyCta href="/contact" label="Show me my options" hideNearId="options" showAfter={360} />
      <Footer />
      <ScrollReveal />
    </>
  );
}
