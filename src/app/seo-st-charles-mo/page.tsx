import type { Metadata } from "next";
import Link from "next/link";
import { Bot, ChartColumn, ClipboardList, FileText, Link2, MapPin, Search, Star, Wrench, PenLine, TrendingUp } from "lucide-react";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import ScrollReveal from "../_components/ScrollReveal";
import MobileStickyCta from "../_components/MobileStickyCta";
import MapPackPhone from "../_components/st-charles/MapPackPhone";
import PillarsSection from "../_components/pillars/PillarsSection";
import type { Pillar } from "../_components/pillars/Pillars";
import {
  StcHero,
  StcJumpNav,
  StcLocal,
  StcFaq,
  faqPageLd,
  type FaqItem,
} from "../_components/st-charles/StCharles";
import {
  CityClosing,
  CityIntro,
  CityLinks,
  CityReviews,
  IconCards,
  NearbyAreas,
  OptionsSection,
  StepCards,
  type IconItem,
  type StepItem,
} from "../_components/city/City";
import { AREA_SERVED, PROVIDER_REF, SITE_URL, TOWNS, ldJson } from "../_components/st-charles/towns";
import "../styles/service-areas.css";
import "../styles/st-charles.css";
import "../styles/pillars.css";

/* St. Charles local SEO landing page for Alpha SEO's link building (Trello
 * gkww8j3d). Copy, title, description and H1 are Brandon's, verbatim. Not in
 * the main navigation; linked from /service-areas and /local-seo-optimization.
 *
 * Dec 6 (Brandon): reading layout. Jump links under the hero, the 4 pillars
 * section (#how) after the intro, in-copy links, 18px body text and short
 * paragraphs. Long paragraphs are split at sentence breaks; no words changed. */

const PATH = "/seo-st-charles-mo";

export const metadata: Metadata = {
  title: { absolute: "SEO Services St. Charles MO | Local SEO Company | River City Digital" },
  description:
    "Local SEO services for St. Charles, MO businesses. Google Business Profile, Map Pack, reviews, content and AI search, from a local SEO company. Free audit.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "SEO Services St. Charles MO | Local SEO Company | River City Digital",
    description:
      "Local SEO services for St. Charles, MO businesses. Google Business Profile, Map Pack, reviews, content and AI search, from a local SEO company. Free audit.",
    url: PATH,
    images: [{ url: "/assets/hero-pop-st-charles.webp", width: 2048, height: 1158, alt: "Illustration of historic Main Street in St. Charles, MO" }],
  },
};

const INCLUDED: IconItem[] = [
  { icon: MapPin, t: "Google Business Profile.", d: "We build out your profile completely, from services and photos to posts and Q&amp;A, and keep it active, so it works like a second homepage." },
  { icon: FileText, t: "On-page SEO.", d: "Page titles, headings, business code (schema) and service pages built around the searches St. Charles customers actually make." },
  { icon: ClipboardList, t: "Local listings.", d: "Your name, address and phone number made consistent across the directories Google and AI tools trust." },
  { icon: Star, t: "Reviews.", d: "A simple review request process that keeps new reviews coming in, plus guidance on responding to them." },
  { icon: Link2, t: "Content and links.", d: "Helpful local content and links from real, relevant websites, never <a href=\"/notes/4-pillars-of-local-seo\">cheap link packages</a> that can hurt your site." },
  { icon: Bot, t: "AI search.", d: "Making sure <a href=\"/ai-search-visibility\">ChatGPT and other AI tools</a> can read your site and find you in the places they look." },
  { icon: ChartColumn, t: "Monthly reporting.", d: "Plain-English reports on what moved, what didn&rsquo;t, and what we&rsquo;re doing next." },
];

const PILLARS: Pillar[] = [
  {
    num: "01",
    name: "Your website",
    note: "(on-site SEO)",
    intro: [
      "Your website is your storefront. If the sign is hard to read and the door sticks, Google walks right past it, just like a customer would.",
    ],
    signs: [
      { b: "Your site doesn't say", t: "which St. Charles County towns you serve" },
      { b: "It loads slowly", t: "on a phone" },
      { b: "All your services", t: "live on one page" },
    ],
    does: [
      { b: "Write a clear title", t: "and description for every page" },
      { b: "Speed up your site", t: "on phones and fix anything broken" },
      { b: "Add business code (schema)", t: "with your services and service area" },
      { b: "Build pages", t: "for each service and each town you serve" },
    ],
    example: {
      label: "St. Charles example:",
      text: [
        "a roofer with one \u201cServices\u201d page is up against roofers with separate pages for roof repair, replacement and storm damage in St. Charles, St. Peters and O'Fallon.",
        "Google has a clear match on their sites, and only a vague one on his.",
      ],
    },
  },
  {
    num: "02",
    name: "Your keywords",
    intro: [
      "If customers ask for \u201croof repair\u201d and your sign says \u201cexterior solutions,\u201d they'll drive right by.",
      "Keywords make sure your site says what St. Charles customers are actually searching for.",
    ],
    signs: [
      { b: "People only find you", t: "when they search your name" },
      { b: "You're not sure", t: "which searches bring in new customers" },
      { b: "Your site uses industry terms", t: "your customers don't type" },
    ],
    does: [
      { b: "Find the searches", t: "St. Charles customers run when they're ready to hire" },
      { b: "Pick the ones", t: "worth winning" },
      { b: "Match each search", t: "to the right page" },
      { b: "Track where you rank", t: "every week in your dashboard" },
    ],
    example: {
      label: "St. Charles example:",
      text: [
        "\u201cplumber St. Charles MO\u201d and \u201cwater heater repair St. Peters\u201d are two different customers.",
        "A business that only ranks for its own name never meets either one.",
      ],
    },
  },
  {
    num: "03",
    name: "Your content",
    intro: [
      "Every helpful page works like a salesperson who never clocks out, answering customers' questions before they ever call you.",
    ],
    signs: [
      { b: "Your services", t: "get a sentence or two each" },
      { b: "Nothing on your site", t: "has changed in a year" },
      { b: "You answer the same questions", t: "on every call" },
    ],
    does: [
      { b: "Add new content", t: "around your services and the towns you serve" },
      { b: "Turn customers' phone questions", t: "into pages and FAQs" },
      { b: "Keep older pages", t: "current" },
      { b: "Write it so ChatGPT and Google's AI answers", t: "can quote it" },
    ],
    example: {
      label: "St. Charles example:",
      text: [
        "a homeowner in Cottleville asking \u201chow much does a new furnace cost?\u201d picks the company whose website answers it clearly, often before calling anyone.",
      ],
    },
  },
  {
    num: "04",
    name: "Your backlinks",
    intro: [
      "Every backlink is a reference telling Google your business is legit. But Google checks who the reference is from.",
      "Being mentioned on trusted, high-authority websites is like having CEOs as references on your resume.",
      "Thousands of spam links are like a list of family members: they don't convince anyone, and Google trusts you less for them.",
    ],
    signs: [
      { b: "Competitors with weaker sites", t: "still outrank you" },
      { b: "Few St. Charles websites", t: "link to yours" },
      { b: "You've tried a cheap link package", t: "before" },
    ],
    callout: {
      title: "What is \u201cauthority\u201d?",
      body: [
        "Think of it like a credit score for your website. You can't buy a good one overnight.",
        "It builds over time as trusted websites link to you, the same way paying your bills on time builds credit.",
        "When two businesses look equally good, Google tends to rank the one it trusts more.",
      ],
    },
    does: [
      { b: "Earn real links", t: "from local and industry websites" },
      { b: "Keep your listings correct", t: "on the directories Google trusts" },
      { b: "Watch for junk links", t: "that could hurt you" },
    ],
    example: {
      label: "St. Charles example:",
      text: [
        "one link from a St. Charles business association or local news story carries more weight than hundreds of links from sites nobody visits.",
      ],
    },
  },
];

const STEPS: StepItem[] = [
  { icon: Search, label: "Week 1", t: "Audit.", d: "Where you rank today, what's broken, and what your top competitors in St. Charles are doing better. In plain English." },
  { icon: Wrench, label: "Weeks 2–3", t: "Cleanup.", d: "Google Business Profile, listings, business code (schema) and on‑page fixes. The groundwork that has to come first." },
  { icon: PenLine, label: "Weeks 4–8", t: "Content.", d: "Service pages, location pages and helpful posts aimed at the searches your customers actually run." },
  { icon: TrendingUp, label: "Month 3 and beyond", t: "Grow.", d: "Rankings build, reviews add up, and we report and adjust every month." },
];

const FAQS: FaqItem[] = [
  {
    q: "How long does local SEO take to work?",
    a: "Some fixes, like cleaning up your Google Business Profile, can make a difference within weeks. Most businesses see the bigger gains build over three to six months, because local SEO compounds over time.",
  },
  {
    q: "How much do SEO services cost in St. Charles?",
    a: "It depends on how competitive your industry is and how many areas you want to show up in. We&rsquo;ll give you a clear recommendation after a quick call, with no surprise fees.",
  },
  {
    q: "Can you guarantee I'll rank #1 on Google?",
    a: "No, and you should be careful of any SEO company that does. Nobody controls Google&rsquo;s results. What we can promise is honest work on the things that move rankings, and clear reports on what&rsquo;s changing.",
  },
  {
    q: "What's the difference between SEO and Google Ads?",
    a: "Ads put you at the top of Google right away, but stop the moment you stop paying. SEO takes longer, but builds visibility that keeps bringing in customers. <a href=\"/digital-marketing\">Many St. Charles businesses use both</a>.",
  },
  {
    q: "Do you help with ChatGPT and AI search too?",
    a: "Yes. AI tools like ChatGPT pull from many of the same places Google does, like your website, reviews and directory listings, so strong local SEO helps you show up in both.",
  },
  {
    q: "Do I need a new website for SEO to work?",
    a: "Not always. We&rsquo;ll tell you honestly whether your current site can rank or whether it&rsquo;s holding you back. If it needs work, our <a href=\"/website-design-st-charles-mo\">St. Charles website design team</a> can help.",
  },
];

/* Brandon's Dec 20 town lines for this page (Trello SAGnZeN8, item 7). The
 * shared ones stay on /website-design-st-charles-mo only. */
const SEO_TOWN_LINES: Record<string, string> = {
  "st-charles": "Main Street shops and Frenchtown businesses competing with the whole county for the same searches.",
  "st-peters": "Busy retail corridors where the map results decide who gets the call.",
  ofallon: "A large, fast-growing city where new residents search before they ask a neighbor.",
  wentzville: "Rapid growth out along I-70, with new competitors opening every year.",
  cottleville: "A smaller market where a strong Google profile can stand out quickly.",
  "lake-saint-louis": "Medical offices and lakeside businesses chasing searches from nearby towns.",
};
const SEO_TOWNS = TOWNS.map((t) => ({ ...t, blurb: SEO_TOWN_LINES[t.id] ?? t.blurb }));

const SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Local SEO",
  serviceType: "Local SEO",
  description:
    "Local SEO services for St. Charles, MO businesses: Google Business Profile, Map Pack, reviews, content and AI search.",
  url: `${SITE_URL}${PATH}`,
  provider: PROVIDER_REF,
  areaServed: AREA_SERVED,
};

export default function SeoStCharlesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(SERVICE_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqPageLd(FAQS)) }} />
      <Nav overlayMode="light-on-dark" />

      <main id="main" className="stc-reading city-page">
        <StcHero
          kicker="Local SEO · St. Charles, MO"
          title="SEO Services in St. Charles, MO"
          lede="Get found when St. Charles customers search for what you do, on Google, in the Map Pack, and in AI tools like ChatGPT."
          tagline="Found. Chosen. Never passed around."
          crumb="SEO Services in St. Charles"
          primary={{ href: "#options", label: "Show me my options" }}
          secondary={{ href: "#included", label: "See How It Works" }}
        />

        <StcJumpNav
          links={[
            { href: "#included", label: "How it works" },
            { href: "#pillars", label: "The 4 pillars" },
            { href: "#first-90-days", label: "Your first 90 days" },
            { href: "#faq", label: "FAQs" },
            { href: "#options", label: "Your options" },
          ]}
        />

        <CityIntro
          kicker="Local SEO · St. Charles"
          lead={[
            "When someone in St. Charles searches for a plumber, a dentist or a boutique, they usually pick from the first few names they see.",
            "If your business isn't in those results or in the map at the top, you're invisible to the customers who are ready to call right now.",
          ]}
          paragraphs={[
            <>
              We&apos;re a <Link href="/local-seo-optimization">local SEO company</Link> that helps St. Charles County
              businesses show up for the searches that bring in real customers.
            </>,
            "You work directly with us, not an account manager, and you always know what we're working on and why.",
          ]}
          aside={<MapPackPhone />}
        />

        <IconCards id="included" kicker="What you get" title="Local SEO, done right." items={INCLUDED} />

        <CityReviews mode="working" authors={["Scott Tipton"]} />

        <PillarsSection
          id="how"
          pillarsId="pillars"
          mode="letterhead"
          className="stc-pillars"
          kicker="How we work"
          title="The 4 pillars of SEO."
          sub="How we get St. Charles businesses found."
          intro={[
            "SEO is a four-legged chair: your website, your keywords, your content and your backlinks.",
            "Take one leg away and it falls over, and most agencies only work on one or two. Here's what each one means for a St. Charles business.",
          ]}
          pillars={PILLARS}
          after={{
            title: "How they work together",
            body: [
              "A great site with no content has nothing to rank for. Great content with no backlinks gets outranked. Backlinks to a site Google can't read are mostly wasted.",
              "That's why we work on all four every month, plus your Google Business Profile and reviews, where it all shows up on the map.",
            ],
          }}
          guide={{ href: "/notes/4-pillars-of-local-seo", label: "Read the full guide: The 4 pillars of local SEO" }}
        />

        <StepCards id="first-90-days" kicker="Your first 90 days" title="What the first 90 days look like." steps={STEPS} mode="working" />

        <StcLocal
          title="An SEO company that knows St. Charles."
          paragraphs={[
            "Ranking in St. Charles isn't the same as ranking in downtown St. Louis.",
            "Your customers might be searching from historic Main Street, a new subdivision in O'Fallon, or a busy corner in St. Peters, and Google shows them different results depending on where they are.",
            <>
              As a local SEO consultant, we build your visibility around{" "}
              <Link href="/service-areas">the towns you actually serve</Link>, including St. Charles, St. Peters,
              O&apos;Fallon, Wentzville, Cottleville and Lake Saint Louis, so you show up for nearby customers, not just
              people searching from across the river.
            </>,
          ]}
          towns={SEO_TOWNS}
          note="seo"
          noteLabel="In search:"
          showSearches={false}
          links={{ wentzville: [{ href: "/web-design-seo-wentzville-mo", label: "Web design & SEO in Wentzville" }] }}
          after={<CityLinks links={[{ href: "/website-design-st-charles-mo", label: "Website design in St. Charles" }]} />}
        />

        <StcFaq
          title="Questions about SEO in St. Charles."
          items={FAQS}
          after={
            <>
              Farther west?{" "}
              <Link href="/web-design-seo-wentzville-mo">
                See web design and SEO in Wentzville <span aria-hidden="true">&rarr;</span>
              </Link>
            </>
          }
        />

        <NearbyAreas
          links={[
            { lead: "Serving O'Fallon?", href: "/web-design-seo-ofallon-mo", label: "See web design and SEO in O'Fallon" },
            { href: "/marketing-agency-chesterfield-mo", label: "Marketing agency in Chesterfield" },
          ]}
        />

        <CityClosing
          title="See where you rank in St. Charles."
          lede="Send us a message and we'll lay out your options. We'll show you where you rank today, who's beating you, and what we'd fix first."
          context="st-charles-seo-closing"
          after={
            <Link href="/work">
              Or see the work we&apos;ve done for local businesses <span aria-hidden="true">&rarr;</span>
            </Link>
          }
        />

        <OptionsSection town="St. Charles" service="Local SEO" context="st-charles-seo" />
      </main>

      <MobileStickyCta href="#options" label="Show me my options" hideNearId="options" />
      <Footer />
      <ScrollReveal />
    </>
  );
}
