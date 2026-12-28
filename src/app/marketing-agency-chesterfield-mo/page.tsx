import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import Section from "../_components/Section";
import Container from "../_components/Container";
import ScrollReveal from "../_components/ScrollReveal";
import MobileStickyCta from "../_components/MobileStickyCta";
import CallLink from "../_components/CallLink";
import { ldJson } from "../_components/st-charles/towns";
import { PHONE } from "../_components/contact-info";
import { ChfFaq, ChfHero, ChfHow, ChfPoints, chfFaqLd, type ChfFaqItem } from "../_components/chesterfield/Chesterfield";
import { type Pillar } from "../_components/chesterfield/Pillars";
import { CityChips, CityClosing, CityReviews, IconCards, VideoFeature, type IconItem } from "../_components/city/City";
import { ArrowLink, CheckList, CtaVideo, PromptList, Split, TextTable } from "../_components/blocks/Blocks";
import { TOWN_NAMES, SITE_URL } from "../_components/chesterfield/towns";
import { AI_SEARCH_VIDEO } from "@/lib/videos";
import { pageMeta } from "@/lib/share-meta";
import "../styles/st-charles.css";
import "../styles/chesterfield.css";

/* Chesterfield hub. Brandon's Dec 30 2026 build document (part 3) replaced
 * the whole page; the 4 pillars block, the website design video, Amanda
 * Cruz's review and the eight towns are kept. /seo-chesterfield-mo and
 * /website-design-chesterfield-mo both 301 here (next.config.ts). Copy, title
 * and description are his, verbatim. Nothing but the 4 pillars block may
 * match the St. Charles hub. */

const PATH = "/marketing-agency-chesterfield-mo";

export const metadata: Metadata = pageMeta({
  title: "Marketing Agency Chesterfield, MO | Web Design & AI Search",
  description:
    "Chesterfield marketing agency for custom websites, SEO and AI search. One small, family-owned team. No contracts. See your options.",
  path: PATH,
  image: { url: "/assets/hero-pop-chesterfield.webp", width: 2048, height: 1158, alt: "Illustration of Chesterfield Valley and the Missouri River bluffs" },
});

const QUESTIONS: IconItem[] = [
  { n: "1", t: "Did they find you?", d: "On Google, on the map or in an AI answer." },
  { n: "2", t: "Did you look like the right choice?", d: "Your website and reviews do that part." },
  { n: "3", t: "Did anyone answer?", d: "The first business to reply often gets the job." },
];

const WEB_POINTS = [
  { t: "Designed for you.", d: "No templates and no page builders." },
  { t: "Fast on every phone.", d: "Easy to read and easy to call from." },
  { t: "A page for each service.", d: "So Google and AI can match you to the right search." },
  { t: "Easy to keep current.", d: "Send us updates, or use your own dashboard." },
  { t: "Yours to keep.", d: "The website, the content and the domain." },
];

/* ---------- The 4 pillars (standard block, unchanged) ---------- */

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

const MORE: IconItem[] = [
  {
    t: "Google and Meta ads.",
    d: "Put your business in front of Chesterfield customers while your SEO builds.",
    href: "/digital-marketing",
  },
  {
    t: "AI automation.",
    d: "Every call, form and chat gets a quick answer, and the good leads get booked, even at 9 pm on a Sunday.",
  },
];

const WHO = [
  ["A home service company", "Who can fix this, how soon, and can I trust them in my house?"],
  ["A medical, dental or wellness practice", "Are they taking new patients, and do people like them?"],
  ["A law, finance or insurance firm", "Have they handled something like mine before?"],
  ["A shop, restaurant or studio", "Is it worth the drive?"],
];

const WORKING = [
  { t: "You talk to the people doing the work.", d: "The same small team from your first call on." },
  { t: "You see what’s happening.", d: "Your own dashboard, plus a short call every two weeks." },
  { t: "You can leave any time.", d: "No contracts. We earn it every month." },
  { t: "You make one call.", d: "Website, SEO, AI search and ads under one roof." },
];

const FAQS: ChfFaqItem[] = [
  {
    q: "What does a marketing agency do?",
    a: ["We help customers find you and choose you. That can be a new website, SEO, AI search, ads or a mix. You pick what you need."],
  },
  {
    q: "How do I get my Chesterfield business to show up in ChatGPT?",
    a: ["AI tools need to find clear answers about what you do and that you serve Chesterfield, on your website and on other sites too. We work on both. Our free AI audit shows you what ChatGPT, Claude and Google say today."],
  },
  {
    q: "Do I need a new website first?",
    a: ["Not always. If yours is fast and easy to read, we’ll build on it. If it’s holding you back, we’ll show you why."],
  },
  { q: "Do you use templates?", a: ["No. Every site is designed and coded for the business it belongs to."] },
  {
    q: "What platform do you build on?",
    a: ["Custom code on Next.js, hosted on AWS. There are no plugins to keep updated."],
  },
  {
    q: "How long does SEO take?",
    a: ["Most businesses see early movement in the first few months. Competitive searches take longer. We’ll tell you which ones those are before you start."],
  },
  {
    q: "How much does it cost?",
    a: ["It depends on what you need. Tell us what you’re after and we’ll send clear options."],
  },
];

/* ProfessionalService with the layout's #business @id (same business, not a
 * second one). The FAQPage comes from chfFaqLd and the BreadcrumbList from
 * the hero's Breadcrumbs. */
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
          kicker="Chesterfield and West County"
          title="Marketing agency in Chesterfield, MO"
          sub="Be the business they find. The one they choose."
          lede="Before a Chesterfield customer calls you, they’ve already compared you to two or three others. We build the website, the Google rankings and the AI visibility that help you win that comparison."
          crumb="Marketing Agency in Chesterfield"
          primary={{ href: "/contact", label: "Show me my options" }}
          book="chesterfield-hero"
          proof={["google", "family", "contracts"]}
        />

        {/* 2. Compared before called */}
        <IconCards
          id="compared"
          mode="working"
          title="In Chesterfield, you get compared before you get called."
          lede="Three questions decide who gets the call:"
          items={QUESTIONS}
          after={<p className="bl-p bl-p--big bl-after">We work on all three.</p>}
        />

        {/* 3. Web design */}
        <Split
          id="web-design"
          mode="letterhead"
          title="Web design in Chesterfield, MO"
          aside={
            <CheckList
              items={WEB_POINTS.map((p) => (
                <>
                  <strong>{p.t}</strong> {p.d}
                </>
              ))}
            />
          }
        >
          <p className="bl-p">
            Your website should look as good as the work you do. We design it from scratch around your services and your
            customers, and you own it when it’s done.
          </p>
        </Split>

        <VideoFeature kicker="" title="See how we build a website that gets found." />

        <Section mode="letterhead" id="how-it-comes-together" ariaLabel="How it comes together">
          <Container>
            <div className="bl-split bl-split--center">
              <div className="fx-reveal">
                <p className="bl-p">
                  <strong>How it comes together:</strong> a quick call about your options, a first design, up to three
                  rounds of changes, then launch. Most sites go live in two to three weeks, depending on how quickly we
                  get your content.
                </p>
              </div>
              <Link href="/work" className="bl-project fx-reveal">
                <div className="bl-project-img">
                  <Image
                    src="/assets/portfolio-mend-health.webp"
                    alt="Mend Health chiropractic website, designed by River City Digital"
                    width={1440}
                    height={798}
                    sizes="(max-width: 959px) 100vw, 560px"
                  />
                </div>
                <div className="bl-project-body">
                  <h3>Mend Health</h3>
                  <p className="bl-project-where">Kirkwood, MO</p>
                  <p className="bl-project-text">A custom website for a chiropractic practice, with a page for every service.</p>
                  <span className="bl-link">
                    See the project <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </div>
            <p className="bl-p bl-p--big bl-after">
              Is ChatGPT recommending your business?{" "}
              <ArrowLink href="/ai-search-visibility">See our AI search service</ArrowLink>
            </p>
          </Container>
        </Section>

        {/* 4. AI search */}
        <Split
          id="ai-search"
          title="AI search optimization in Chesterfield, MO"
          aside={
            <>
            <PromptList
              items={[
                "We bought a 1980s house in Chesterfield and want to open up the kitchen. Who does good work and won’t disappear halfway through?",
                "My mom lives near Wildwood and needs help at home a few days a week. Which companies should I call?",
                "I’m selling my business and need a financial advisor in West County who has done this before.",
              ]}
            />
            <p className="bl-p bl-p--big">Each one gets a short list of names. We work on getting yours onto it.</p>
            </>
          }
        >
          <p className="bl-p">People don’t type “remodeler Chesterfield” into ChatGPT. They write a paragraph:</p>
        </Split>

        <CtaVideo
          id="ai-video"
          title="What it takes to get recommended in Chesterfield."
          line="AI tools look at your website, then at what the rest of the web says about you. Here’s how we work on both."
          video={AI_SEARCH_VIDEO}
          playLabel="Play the video, with sound"
          cta={{ href: "/ai-search-visibility#ai-audit", label: "Get your free AI audit" }}
        >
          <p>
            <ArrowLink href="/ai-search-visibility">See how AI search works</ArrowLink>
          </p>
        </CtaVideo>

        {/* 5. SEO and the 4 pillars */}
        <ChfHow
          mode="letterhead"
          kicker=""
          title="SEO in Chesterfield, MO"
          paragraphs={[
            "When someone needs help today, they still go to Google. We work on all four parts of SEO every month: your website, your keywords, your content and the links that point to you. We also work on your Google Business Profile, because that’s what shows up on the map.",
          ]}
          pillars={PILLARS}
          exampleLabel="Chesterfield example:"
          after={
            <p className="bl-p bl-p--strong bl-after">
              <ArrowLink href="/local-seo-optimization">See our local SEO service</ArrowLink>
            </p>
          }
        />

        {/* 6. Ads and automation */}
        <IconCards id="more" mode="working" title="Need calls sooner? Never miss one?" items={MORE} />

        {/* 7. The way West County hires */}
        <Section mode="sunken" id="west-county" ariaLabelledby="west-county-title">
          <Container>
            <h2 id="west-county-title" className="t-h2 city-title fx-reveal">Built for the way West County hires</h2>
            <div className="fx-reveal">
              <TextTable
                caption="What customers ask, by type of business"
                head={["If you run", "Your customers ask"]}
                rows={WHO}
              />
            </div>
            <p className="bl-p bl-p--strong bl-after">
              Your website, your reviews and your content should answer that question before they call.
            </p>
          </Container>
        </Section>

        {/* 8. New locations */}
        <Split
          id="new-location"
          mode="working"
          title="New to Chesterfield? Start before you open."
          aside={
            <CheckList
              items={[
                "A website that’s live on opening day",
                "Your Google Business Profile set up right",
                "Listings that match everywhere",
                "A simple way to ask for your first reviews",
              ]}
            />
          }
        >
          <p className="bl-p">
            Chesterfield is getting a new downtown where the mall used to be, and Chesterfield Valley stays busy. A new
            location starts with no reviews, no rankings and no history with Google, so we get the basics ready first:
          </p>
        </Split>

        {/* 9. Working with us, and Amanda's review */}
        <ChfPoints id="working-with-us" title="What working with us is like" points={WORKING} dark />
        <CityReviews mode="letterhead" authors={["Amanda Cruz"]} bare />

        {/* 10. Where we work */}
        <CityChips kicker="" title="Where we work" towns={TOWN_NAMES} />

        {/* 11. FAQ */}
        <ChfFaq kicker="" title="Questions Chesterfield business owners ask" items={FAQS} />

        {/* 12. Closing */}
        <CityClosing
          kicker=""
          title="Let’s look at your options."
          lede="Tell us about your Chesterfield business. We’ll reply the same day."
          href="/contact"
          context="chesterfield-agency-closing"
          callButton={false}
          note={
            <>
              Or call <CallLink context="chesterfield-agency-closing" icon={false} />.
            </>
          }
          after={
            <>
              Serving St. Charles County?{" "}
              <Link href="/marketing-agency-st-charles-mo">
                Marketing agency in St. Charles <span aria-hidden="true">→</span>
              </Link>
            </>
          }
        />
      </main>

      <MobileStickyCta href="/contact" label="Show me my options" hideNearId="closing" showAfter={360} />
      <Footer />
      <ScrollReveal />
    </>
  );
}
