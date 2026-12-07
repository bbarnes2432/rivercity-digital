import type { Metadata } from "next";
import Link from "next/link";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import Section from "../_components/Section";
import Container from "../_components/Container";
import Ticker from "../_components/Ticker";
import ScrollReveal from "../_components/ScrollReveal";
import MobileStickyCta from "../_components/MobileStickyCta";
import { StcSpec } from "../_components/st-charles/StCharles";
import { PROVIDER_REF, ldJson } from "../_components/st-charles/towns";
import {
  ChfHero,
  ChfJumpLinks,
  ChfIntro,
  ChfPoints,
  ChfLocal,
  ChfFaq,
  ChfClosing,
  chfFaqLd,
  type ChfFaqItem,
} from "../_components/chesterfield/Chesterfield";
import Pillars, { type Pillar } from "../_components/chesterfield/Pillars";
import MapsAiExample from "../_components/chesterfield/MapsAiExample";
import { AREA_SERVED, SITE_URL, TOWN_NAMES } from "../_components/chesterfield/towns";
import "../styles/service-areas.css";
import "../styles/st-charles.css";
import "../styles/chesterfield.css";

/* Chesterfield SEO landing page for Alpha SEO's campaign (Trello ikhEToaY).
 * Copy, title, description and H1 are Brandon's, verbatim. Long paragraphs
 * are split at sentence breaks only, to keep the card's 3-line paragraph
 * rule. Not in the main navigation; linked from the Chesterfield card on
 * /service-areas and from /website-design-chesterfield-mo. */

const PATH = "/seo-chesterfield-mo";
const TITLE = "SEO Services in Chesterfield, MO | River City Digital";
const DESCRIPTION =
  "Local SEO and AI search for Chesterfield and West County businesses. Show up on Google, Google Maps and ChatGPT when customers search.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    images: [{ url: "/assets/hero-pop-chesterfield.webp", width: 2048, height: 1158, alt: "Illustration of Chesterfield Valley and the Missouri River bluffs" }],
  },
};

const PILLARS: Pillar[] = [
  {
    id: "pillar-website",
    n: "01",
    label: "Your website",
    visible: [
      "Your website is your storefront. When ten Chesterfield businesses offer the same service, Google favors the storefront that’s easy to read and easy to walk into.",
    ],
    signs: [
      "Your site doesn’t mention|the West County towns you serve",
      "Pages take a few seconds|to load on a phone",
      "Your page titles don’t say|what you do or where",
    ],
    does: [
      "Tighten every page|so Google can read it",
      "Speed it up|on phones",
      "Add schema|that names your services and service area",
      "Build pages|for Chesterfield, Wildwood, Ballwin and the other towns you serve",
    ],
    example:
      "two med spas offer the same treatments. The one with a dedicated, fast-loading page for each treatment gives Google a clear answer for every search. The other makes Google guess.",
  },
  {
    id: "pillar-keywords",
    n: "02",
    label: "Your keywords",
    visible: [
      "Your site has to speak your customers’ language. New customers search for the service, not for your name, so your pages need the exact words they type.",
    ],
    signs: [
      "Nearly all your Google traffic|comes from people who already know your name",
      "You’ve never seen|which searches you rank for",
      "You rank for a few searches|nobody actually uses",
    ],
    does: [
      "Find the searches|Chesterfield customers run when they’re ready to hire",
      "Choose the ones|you can realistically win",
      "Give each one|its own page",
      "Track your rankings|every week in your dashboard",
    ],
    example:
      "“kitchen remodel West County” and “remodeling contractor Chesterfield MO” bring in buyers who’ve never heard of you. Ranking for them is where new business comes from.",
  },
  {
    id: "pillar-content",
    n: "03",
    label: "Your content",
    visible: [
      "Your content is a salesperson who never clocks out. Chesterfield customers do their homework before they call, and your pages answer their questions while they’re comparing.",
    ],
    signs: [
      "Your service pages|are a short paragraph each",
      "Your last blog post or update|was a long time ago",
      "Your site doesn’t answer|the questions people ask before hiring",
    ],
    does: [
      "Add useful pages and posts|every month",
      "Answer the comparison and pricing questions|buyers ask",
      "Keep existing pages|fresh",
      "Make it easy for AI tools|like ChatGPT to quote you",
    ],
    example:
      "buyers here compare two or three businesses before they call. The site that answers “what should I expect?” clearly is usually the one that gets the call.",
  },
  {
    id: "pillar-backlinks",
    n: "04",
    label: "Your backlinks",
    visible: [
      "Backlinks are other websites vouching for your business to Google.",
      "Quality matters more than quantity: links from respected, high-authority sites are like CEOs on your reference list, while thousands of spam links are like listing your cousins.",
      "In a market as competitive as Chesterfield, the businesses at the top are usually the ones with the strongest references.",
    ],
    signs: [
      "Businesses with plainer websites|outrank you",
      "Hardly any local sites|link to yours",
      "You’ve been sold bulk links|before",
    ],
    callout: {
      title: "What is “authority”?",
      body: [
        "It works a lot like a credit score. Trust with Google builds slowly, as respected websites mention and link to you, and there’s no way to buy it overnight.",
        "When two businesses look equally good, Google usually ranks the one it trusts more.",
      ],
    },
    does: [
      "Earn real links|from local and industry websites every month",
      "Keep your directory listings|accurate",
      "No bulk link packages,|ever",
    ],
    example: "when everyone’s website looks good, strong references are what break the tie.",
  },
];

const MAPS_AI = [
  { t: "Google Business Profile.", d: "We optimize your categories, services and description, and help you build a steady flow of reviews." },
  {
    t: "AI search.",
    d: (
      <>
        We set up your site so <Link href="/ai-search-visibility">ChatGPT, Gemini and Google&rsquo;s AI Overviews</Link> can
        read it and recommend you, with structured data, clear answers and an llms.txt file.
      </>
    ),
  },
];

const KNOW = [
  { t: "Your own dashboard.", d: "See your rankings, traffic and the work we&rsquo;ve done anytime." },
  { t: "We meet every two weeks.", d: "You hear what we did, what&rsquo;s working and what&rsquo;s next." },
  { t: "No contracts.", d: "You stay because the work is paying off." },
];

const AGENCY = [
  { t: "You work with us directly.", d: "No call centers and no account managers passing you around." },
  { t: "One team.", d: "Your website, SEO and ads all under one roof, so nothing falls through the cracks." },
  { t: "You own everything.", d: "Your website, your domain and your content stay yours." },
];

const FAQS: ChfFaqItem[] = [
  {
    q: "How long does SEO take to work?",
    a: [
      "SEO builds over time. You&rsquo;ll see the work and early movement in your dashboard in the first couple of months, and results grow the longer it runs.",
      "No one can promise a specific ranking or date, and we won&rsquo;t.",
    ],
  },
  {
    q: "Do you require a contract?",
    a: ["No. There are no contracts. You stay because the work is paying off."],
  },
  {
    q: "What's the difference between SEO and Google Ads?",
    a: [
      "Ads put you at the top today, for as long as you pay for clicks. SEO builds visibility that keeps working month after month.",
      "Many businesses use both, and <a href=\"/digital-marketing\">we can run both</a>.",
    ],
  },
  {
    q: "Can you help my business show up in ChatGPT?",
    a: ["Yes. We set up your site so AI tools can read it, understand what you do and where you work, and recommend you when people ask."],
  },
  {
    q: "Do I need a new website to do SEO?",
    a: [
      "Not always. We start by looking at your current site.",
      "If it&rsquo;s holding you back, we&rsquo;ll tell you why and show you what <a href=\"/website-design-chesterfield-mo\">website design in Chesterfield</a> would look like with us.",
    ],
  },
  {
    q: "Do you work with businesses like mine?",
    a: [
      "Most of the businesses we work with are small, local and owner-run, from contractors to health practices to retail. If customers search for what you do, SEO can help.",
    ],
  },
];

const SERVICE_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}${PATH}#local-seo`,
      name: "Local SEO",
      serviceType: "Local SEO",
      description:
        "Local SEO for Chesterfield and West County businesses: website, keywords, content, backlinks, Google Business Profile and reviews, worked on every month.",
      url: `${SITE_URL}${PATH}`,
      provider: PROVIDER_REF,
      areaServed: AREA_SERVED,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}${PATH}#ai-search`,
      name: "AI Search Optimization",
      serviceType: "AI Search Optimization",
      description:
        "Setting up Chesterfield and West County business websites so ChatGPT, Gemini and Google's AI Overviews can read them and recommend them.",
      url: `${SITE_URL}${PATH}`,
      provider: PROVIDER_REF,
      areaServed: AREA_SERVED,
    },
  ],
};

export default function SeoChesterfieldPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(SERVICE_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(chfFaqLd(FAQS)) }} />
      <Nav overlayMode="light-on-dark" />

      <main id="main" className="chf-page chf-seo">
        <ChfHero
          title="SEO Services in Chesterfield, Missouri"
          lede={
            <>
              <Link href="/local-seo-optimization">Local SEO</Link> and AI search for Chesterfield businesses that want to
              be the name customers find first, on Google, Google Maps and tools like ChatGPT.
            </>
          }
          crumb="SEO Services in Chesterfield"
          primary={{ href: "/contact", label: "Get your free audit" }}
          secondary={{ href: "#how", label: "How we do SEO" }}
        />

        <div className="stc-ticker chf-ticker"><Ticker label="Filed in" items={TOWN_NAMES} tone="light" /></div>

        <ChfJumpLinks
          links={[
            { href: "#how", label: "How we do SEO" },
            { href: "#pillars", label: "The 4 pillars" },
            { href: "#maps-ai", label: "Maps and AI" },
            { href: "#faq", label: "FAQs" },
            { href: "#audit", label: "Free audit" },
          ]}
        />

        <ChfIntro
          title="Being good isn't enough if nobody can find you."
          paragraphs={[
            "Chesterfield is one of the most competitive markets in the St. Louis area. Search for almost any service here and you'll see a long list of businesses fighting for the same customers.",
            "Most people only look at the first few, and more of them now skip the list and ask ChatGPT or Google's AI for a recommendation.",
            "SEO is how you become one of the names that shows up. We do the work every month so Google, Google Maps and AI tools know who you are, what you do and that you serve Chesterfield.",
          ]}
        />

        <Section mode="working" id="how" className="chf-how" ariaLabelledby="chf-how-title">
          <Container>
            <div className="chf-how-head fx-reveal">
              <h2 id="chf-how-title" className="t-h2">How we do SEO: the 4 pillars.</h2>
              <div className="chf-how-copy">
                <p className="chf-how-sub">What it takes to stand out in Chesterfield.</p>
                <p>
                  Think of SEO as a four-legged chair. Take one leg away and it falls over, and most agencies only
                  work on one or two. In a market as competitive as Chesterfield, all four legs have to be strong.
                </p>
              </div>
            </div>

            <Pillars pillars={PILLARS} />

            <div className="chf-all-four fx-reveal">
              <p className="chf-all-four-label">All four, every month</p>
              <p className="chf-all-four-text">
                The pillars only work together. That&rsquo;s why we work on all four every month, plus your Google
                Business Profile and reviews, which is what shows up in the map results.
              </p>
              <Link href="/notes/4-pillars-of-local-seo" className="stc-text-link chf-all-four-link">
                Read: The 4 pillars of local SEO<span aria-hidden="true"> →</span>
              </Link>
            </div>
          </Container>
        </Section>

        <Section mode="letterhead" id="maps-ai" className="chf-maps" ariaLabelledby="chf-maps-title">
          <Container>
            <div className="chf-maps-grid">
              <div className="chf-maps-copy fx-reveal">
                <h2 id="chf-maps-title" className="t-h2">Show up on Google Maps and in AI answers.</h2>
                <ul className="chf-lead-list">
                  {MAPS_AI.map((m) => (
                    <li key={m.t}>
                      <strong>{m.t}</strong> {m.d}
                    </li>
                  ))}
                </ul>
              </div>
              <MapsAiExample />
            </div>
          </Container>
        </Section>

        <StcSpec
          id="reporting"
          title="You always know what you're paying for."
          items={KNOW}
          after={
            <figure className="chf-dash">
              <img
                src="/assets/seo-dashboard-at-a-glance.webp"
                alt="The River City Digital SEO dashboard, Your SEO at a glance: an audit score of 90 out of 100, top priorities, Google Maps keywords and connected Google reports"
                width={1600}
                height={788}
                loading="lazy"
                decoding="async"
              />
            </figure>
          }
        />

        <ChfPoints id="agency" title="The opposite of a big agency." points={AGENCY} dark />

        <ChfLocal
          title="Chesterfield and all of West County."
          lede={
            <>
              We also do SEO for businesses <Link href="/service-areas">across the St. Louis area</Link> and in other
              states.
            </>
          }
          note="seo"
          noteLabel="In search:"
        />

        <ChfFaq title="Questions Chesterfield business owners ask about SEO." items={FAQS} />

        <ChfClosing
          id="audit"
          title="Let's see where you stand in Chesterfield."
          lede="Tell us about your business and we'll show you where you rank on Google and AI search today, and what it would take to move up."
          cta="Get your free audit"
          context="chesterfield-seo-closing"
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
