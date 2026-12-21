import type { Metadata } from "next";
import Link from "next/link";
import { Bot, CalendarCheck, Handshake, LayoutDashboard, MapPin } from "lucide-react";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import ScrollReveal from "../_components/ScrollReveal";
import MobileStickyCta from "../_components/MobileStickyCta";
import { ldJson } from "../_components/st-charles/towns";
import { PHONE } from "../_components/contact-info";
import {
  ChfHero,
  ChfHow,
  ChfWork,
  ChfFaq,
  chfFaqLd,
  type ChfFaqItem,
  type WorkCard,
} from "../_components/chesterfield/Chesterfield";
import { type Pillar } from "../_components/chesterfield/Pillars";
import {
  AgencyCompare,
  CityBox,
  CityChips,
  CityClosing,
  CityIntro,
  CityLinks,
  CityReviews,
  IconCards,
  NearbyAreas,
  VideoFeature,
  type IconItem,
} from "../_components/city/City";
import { TOWN_NAMES, SITE_URL } from "../_components/chesterfield/towns";
import "../styles/service-areas.css";
import "../styles/st-charles.css";
import "../styles/chesterfield.css";

/* Chesterfield marketing agency page (Trello SAGnZeN8), rebuilt from the
 * Chesterfield SEO page; /seo-chesterfield-mo 301s here (next.config.ts).
 * Title, description, H1, section order and copy are Brandon's, verbatim;
 * long paragraphs are split at sentence breaks only. The 4 pillars and the
 * Google Business Profile block are kept from the old page; the dashboard
 * cards, agency rows, town chips, review and project come from his Dec 20
 * comment, so nothing here repeats another city page. Not in the main
 * navigation; linked from the Chesterfield card on /service-areas and from
 * /website-design-chesterfield-mo. */

const PATH = "/marketing-agency-chesterfield-mo";
const TITLE = "Marketing Agency in Chesterfield, MO | SEO, AI Search & Websites | River City Digital";
const DESCRIPTION =
  "Family-owned marketing agency for Chesterfield and West County. Custom websites, SEO, AI search visibility and AI automation. No contracts.";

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

/* ---------- 4. What we do in Chesterfield ---------- */

const SERVICES: IconItem[] = [
  {
    n: "01",
    t: "Custom websites",
    d: "Built from scratch around your business. Fast on every phone, made to rank, and yours to keep.",
    list: ["Custom design, no templates", "Built to load fast and rank", "You own your site"],
    link: { href: "/website-design-chesterfield-mo", label: "Website design in Chesterfield" },
  },
  {
    n: "02",
    t: "SEO and AEO",
    d: "Show up on Google, Google Maps and in AI answers when Chesterfield customers search for what you do. We work all four pillars of SEO, plus the work that gets ChatGPT, Gemini and Google's AI recommending you.",
    list: ["All 4 pillars of SEO", "Google Business Profile and Maps", "ChatGPT, Gemini and AI Overviews"],
  },
  {
    n: "03",
    t: "Paid ads",
    d: "Google and Meta campaigns that put you in front of Chesterfield customers this week, not someday.",
    list: ["Google and Meta campaigns", "Landing pages included", "Reviewed with you every two weeks"],
  },
  {
    n: "04",
    t: "AI automation",
    d: "Never miss a lead, day or night. AI assistants and connected systems answer, qualify and book your leads while you're busy running the business.",
    list: ["AI receptionist and website chat", "Online booking", "CRM follow-up"],
  },
];

/* ---------- 6. The 4 pillars (kept from the old page) ---------- */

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

/* Google Business Profile block, kept from the old page. */
const MAPS_AI: IconItem[] = [
  { icon: MapPin, t: "Google Business Profile.", d: "We optimize your categories, services and description, and help you build a steady flow of reviews." },
  {
    icon: Bot,
    t: "AI search.",
    d: (
      <>
        We set up your site so <Link href="/ai-search-visibility">ChatGPT, Gemini and Google&rsquo;s AI Overviews</Link>{" "}
        can read it and recommend you, with structured data, clear answers and an llms.txt file.
      </>
    ),
  },
];

/* Brandon's Dec 20 comment, item 4. */
const KNOW: IconItem[] = [
  { icon: LayoutDashboard, t: "Your own dashboard.", d: "Rankings, calls and the work we&rsquo;ve done, all in one place you can check anytime." },
  { icon: CalendarCheck, t: "A meeting every two weeks.", d: "A short call where we walk you through what moved and what&rsquo;s next." },
  { icon: Handshake, t: "No contracts.", d: "Month to month. If it isn&rsquo;t paying off, you&rsquo;re free to go." },
];

const AGENCY_ROWS = [
  { them: "A new account manager every few months.", us: "The same small team from your first call on." },
  { them: "A long contract signed before any results.", us: "No contracts. We earn it every month." },
  { them: "Reports you need a decoder ring for.", us: "Plain-English updates every two weeks." },
  { them: "One vendor for the site, another for SEO, another for ads.", us: "Websites, SEO, AI search, ads and automation under one roof." },
];

/* 7. Recent work: Always Clean only (Dec 20 comment). Not a /work case
 * study, so the card links to the live site with a screenshot of its home
 * page, captured Dec 20 2026. */
const WORK: WorkCard[] = [
  {
    key: "always-clean",
    href: "https://www.alwaysclean.biz",
    external: true,
    name: "Always Clean",
    where: "Bettendorf, IA",
    text: "A website for a family-owned cleaning team serving businesses and homes across the Quad Cities.",
    img: "/assets/portfolio-always-clean.webp",
    alt: "Always Clean website by River City Digital: the home page headline, The Quad Cities’ one crew for inside and out, over a blurred view through a window",
    width: 1440,
    height: 798,
  },
];

/* 11. FAQ (FAQPage schema) */
const FAQS: ChfFaqItem[] = [
  {
    q: "What does a marketing agency do for a Chesterfield business?",
    a: ["We help customers find you and choose you. That means a custom website, SEO so you show up on Google and Google Maps, AI search visibility so tools like ChatGPT recommend you, paid ads that bring in calls now, and AI automation so every lead gets answered."],
  },
  {
    q: "Can you get my business recommended by ChatGPT and Google's AI?",
    a: ["AI tools recommend businesses they can clearly understand and trust. We build that for you: a website that explains exactly what you do and where, consistent business listings, strong reviews, and content that answers your customers' questions."],
  },
  {
    q: "What's included in your SEO?",
    a: ["All four pillars of SEO: your website, keywords, content and backlinks, plus your Google Business Profile and the work that helps AI tools recommend you. We review progress with you every two weeks, and you can check it anytime in your own dashboard."],
  },
  {
    q: "How long does SEO take to work?",
    a: ["Most businesses start seeing movement within the first few months, and results keep building from there. Timing depends on your competition and where your website starts. You'll see the progress at every review meeting."],
  },
  {
    q: "Do I need a new website before starting SEO?",
    a: ["Not always. We look at your current site first. If it's fast and easy for Google to read, we can start SEO on it. If it's holding you back, we'll tell you why and what your options are."],
  },
  {
    q: "What does AI automation actually do?",
    a: ["It answers your website chat, asks the right questions, books the appointment and adds the lead to your CRM with a follow-up, even at 9 pm on a Sunday. You stop losing leads to whoever answers first."],
  },
  {
    q: "Do I have to sign a contract?",
    a: ["No. There are no contracts with River City Digital. We earn your business every month, and if we're not delivering, you're free to go."],
  },
  {
    q: "How much does it cost?",
    a: ["It depends on what you need, like how many pages your site has and which services you want us to run. Hit \"Show me my options,\" and you'll get a clear quote with no surprises."],
  },
];

/* ProfessionalService with the layout's #business @id (same business, not a
 * second one), areaServed as the eight towns on Brandon's card. The FAQPage
 * comes from chfFaqLd and the BreadcrumbList from the hero's Breadcrumbs. */
const PAGE_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}#business`,
  name: "River City Digital Co.",
  description: "Marketing agency",
  telephone: PHONE.href.replace("tel:", ""),
  url: SITE_URL,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  areaServed: TOWN_NAMES.map((name) => ({
    "@type": "City",
    name: `${name}, MO`,
    containedInPlace: { "@type": "AdministrativeArea", name: "St. Louis County, MO" },
  })),
};

export default function MarketingAgencyChesterfieldPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(PAGE_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(chfFaqLd(FAQS)) }} />
      <Nav overlayMode="light-on-dark" />

      <main id="main" className="chf-page chf-seo chf-agency city-page">
        {/* 1. Hero */}
        <ChfHero
          title="Marketing Agency in Chesterfield, MO"
          sub="Be the business they find. The one they choose."
          lede="Chesterfield customers are asking Google and AI who to call. We make sure it's you, with custom websites, SEO and AI search, paid ads and AI automation, from one family-owned team you talk to directly."
          crumb="Marketing Agency in Chesterfield"
          primary={{ href: "/contact", label: "Show me my options" }}
          note="No contracts. Same-day reply."
          proof={["google", "family", "contracts", "states"]}
        />

        {/* 2. Chesterfield is growing */}
        <CityIntro
          id="growing"
          kicker="Chesterfield & West County"
          title="Chesterfield is growing. Who will customers find?"
          paragraphs={[
            "The old Chesterfield Mall is becoming a brand new downtown, Chesterfield Valley keeps adding businesses, and new competitors open every month.",
            "More businesses means more choices for your customers, and most of them start that choice on Google or in an AI tool like ChatGPT.",
            "Being great at what you do isn't enough if they never find you. We make sure your business is the one that shows up, looks the part and gets the call.",
          ]}
          aside={
            <CityBox
              title="Opening or moving to Chesterfield? Get found from day one."
              lede="A new location starts with zero reviews, zero rankings and no history with Google. We set up everything it takes to show up fast."
              items={[
                "A launch-ready custom website",
                "Google Business Profile set up right",
                "Listings AI tools can trust",
                "Every new lead answered, day or night",
              ]}
            />
          }
        />

        {/* 3. Website design video */}
        <VideoFeature
          title="A website built to be found. And chosen."
          lede="Watch how we design and build a custom website for a local business, from first call to launch."
        />

        {/* 4. What we do in Chesterfield */}
        <IconCards
          id="services"
          kicker="What we do in Chesterfield"
          title="Everything it takes to be found and chosen."
          lede="Pick one or let us run all four. Either way, it's one small team doing the work, and you always know who to call."
          items={SERVICES}
        />

        {/* 5. Small jobs start on Google. Big ones start in ChatGPT. */}
        <CityIntro
          id="ai-search"
          kicker="AI search"
          title="Small jobs start on Google. Big ones start in ChatGPT."
          paragraphs={[
            "People still Google the quick stuff. But when they're planning something bigger, like a remodel, a new HVAC system, a wedding, or choosing a lawyer or financial advisor, more of them ask ChatGPT, Gemini or Claude to research it and narrow down who to call.",
            "Those are often your best jobs. If AI doesn't know your business, you're not on the short list.",
          ]}
          aside={
            <CityBox
              ordered
              title="What AI tools look at before recommending you"
              items={[
                <><strong>A website that clearly explains what you do</strong> <em>(your services, who you serve and where)</em></>,
                <><strong>Business listings that match everywhere</strong> <em>(Google, Bing, Apple Maps and directories)</em></>,
                <><strong>Strong, recent reviews</strong> <em>(what real customers say about you)</em></>,
                <><strong>Content that answers real questions</strong> <em>(the questions your customers ask before they buy)</em></>,
              ]}
            />
          }
        />

        {/* 6. The 4 pillars of SEO, plus Google Business Profile and dashboard */}
        <ChfHow
          mode="letterhead"
          sub="What it takes to stand out in Chesterfield."
          headLine="Fixing your website alone won't get you to page one. All four have to work together."
          paragraphs={[
            "Think of SEO as a four-legged chair. Take one leg away and it falls over, and most agencies only work on one or two. In a market as competitive as Chesterfield, all four legs have to be strong.",
          ]}
          pillars={PILLARS}
          exampleLabel="Chesterfield example:"
        />

        <IconCards id="maps-ai" kicker="Maps and AI" title="Show up on Google Maps and in AI answers." items={MAPS_AI} mode="working" />

        <IconCards
          id="reporting"
          kicker="What you get"
          title="You always know what you're paying for."
          items={KNOW}
          after={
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
          }
        />

        {/* 7. Recent work */}
        <ChfWork title="A recent build." cards={WORK} />

        {/* 8. Reviews */}
        <CityReviews mode="working" authors={["Amanda Cruz"]} />

        {/* 9. The opposite of a big agency */}
        <AgencyCompare title="The opposite of a big agency." rows={AGENCY_ROWS} />

        {/* 10. Chesterfield and all of West County */}
        <CityChips
          title="Chesterfield and all of West County."
          towns={TOWN_NAMES}
          after={<CityLinks links={[{ href: "/website-design-chesterfield-mo", label: "Website design in Chesterfield" }]} />}
        />

        {/* 11. FAQ */}
        <ChfFaq title="Questions Chesterfield business owners ask." items={FAQS} />

        <NearbyAreas
          links={[
            { lead: "Serving St. Charles?", href: "/seo-st-charles-mo", label: "SEO in St. Charles" },
            { href: "/website-design-st-charles-mo", label: "Website design in St. Charles" },
          ]}
        />

        {/* 12. Closing CTA */}
        <CityClosing
          title="Show me my options."
          lede="Tell us what your Chesterfield business needs. We'll help you choose the right services."
          steps={[
            "We reply the same day.",
            "A quick call about your goals.",
            "We lay out your options, with honest recommendations and no pressure.",
          ]}
          href="/contact"
          context="chesterfield-agency-closing"
        />
      </main>

      <MobileStickyCta href="/contact" label="Show me my options" hideNearId="closing" showAfter={360} />
      <Footer />
      <ScrollReveal />
    </>
  );
}
