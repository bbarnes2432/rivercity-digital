import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import Section from "../_components/Section";
import Container from "../_components/Container";
import SectionHeader from "../_components/SectionHeader";
import Button from "../_components/Button";
import Stat from "../_components/Stat";
import Breadcrumbs from "../_components/Breadcrumbs";
import ScrollReveal from "../_components/ScrollReveal";
import InlineContactSection from "../_components/InlineContactSection";
import MobileStickyCta from "../_components/MobileStickyCta";
import { CtaVideo } from "../_components/blocks/Blocks";
import Faq, { faqLd } from "../_components/Faq";
import { LOCAL_SEO_FAQS } from "../faq/_data";
import PillarsSection from "../_components/pillars/PillarsSection";
import type { Pillar } from "../_components/pillars/Pillars";
import { pageMeta } from "@/lib/share-meta";
import { LOCAL_SEO_VIDEO, videoLd } from "@/lib/videos";
import "../styles/inner.css";
import "../styles/pillars.css";
import "./local-seo.css";

/* Dec 6 (Brandon, Trello gkww8j3d): title and H1 changed, no city on the
 * page (the St. Charles and Chesterfield pages cover those), AI search reads
 * as included, one closing section with the form, and "Local SEO, end to
 * end." replaced by the 4 pillars. */

export const metadata: Metadata = pageMeta({
  title: "St. Louis SEO Company | Local SEO Services | River City Digital",
  description:
    "St. Louis SEO company covering all 4 pillars of local SEO: your website, keywords, content and backlinks. Explore your options today.",
  path: "/local-seo-optimization",
});

const SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Local SEO Optimization",
  serviceType: "Local search engine optimization",
  provider: { "@type": "Organization", name: "River City Digital Co." },
  areaServed: { "@type": "Country", name: "United States" },
};

const VIDEO_LD = videoLd(LOCAL_SEO_VIDEO, {
  name: "Your website has a credit score.",
  description:
    "See the four things that build it, and how we help St. Louis businesses get found on Google and in AI answers.",
  path: "/local-seo-optimization",
});

const PILLARS: Pillar[] = [
  {
    num: "01",
    name: "Your website",
    intro: [
      "Your website is your storefront. If the sign is hard to read and the door sticks, Google walks right past it, just like a customer would.",
    ],
    signs: [
      { b: "Your pages share the same title,", t: "or it's just your business name" },
      { b: "Your site is slow or clunky", t: "on a phone" },
      { b: "Every service is squeezed", t: "onto one page" },
    ],
    does: [
      { b: "Clear titles and descriptions", t: "on every page, written around real searches" },
      { b: "Faster load times", t: "on phones" },
      { b: "Business code (schema)", t: "that spells out your services and service area" },
      { b: "A dedicated page", t: "for each main service and each area you serve" },
    ],
    example: {
      label: "Why it matters:",
      text: ["a site Google can't read makes every other pillar work harder for less."],
    },
  },
  {
    num: "02",
    name: "Your keywords",
    intro: [
      "If customers ask for \u201croof repair\u201d and your sign says \u201cexterior solutions,\u201d they'll drive right by.",
      "Keywords make sure your site uses the words customers actually search.",
    ],
    signs: [
      { b: "Most people who find you", t: "already searched your business name" },
      { b: "You don't know", t: "which searches bring in new customers" },
      { b: "Your site uses industry terms", t: "your customers don't type" },
    ],
    does: [
      { b: "Research the searches", t: "people run when they're ready to hire" },
      { b: "Choose the ones worth winning,", t: "based on demand and competition" },
      { b: "Match every search", t: "to one page on your site" },
      { b: "Track your rankings", t: "weekly in your dashboard" },
    ],
    example: {
      label: "Why it matters:",
      text: [
        "new customers search for the service, not your name.",
        "If your site doesn't speak their language, they never meet you.",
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
      { b: "Each service gets a sentence", t: "instead of a real explanation" },
      { b: "Your site hasn't been updated", t: "in a year or more" },
      { b: "Customers ask you questions", t: "your site never answers" },
    ],
    does: [
      { b: "New service pages, area pages and posts", t: "every month" },
      { b: "FAQs built from the questions", t: "customers ask you on the phone" },
      { b: "Older pages refreshed", t: "so the site never looks abandoned" },
      { b: "Writing AI tools like ChatGPT", t: "can read and quote" },
    ],
    example: {
      label: "Why it matters:",
      text: [
        "every helpful page is another search you can win, and it's what AI answers pull from when they recommend a business.",
      ],
    },
  },
  {
    num: "04",
    name: "Your backlinks",
    intro: [
      "Backlinks are references vouching for your business to Google. Think of your website as a resume: a reference from a respected CEO carries a lot more weight than one from a family member.",
      "Links from trusted, high-authority websites work the same way. Thousands of spam links pointing to your site do the opposite, and Google stops seeing your business as credible.",
    ],
    signs: [
      { b: "Competitors with weaker websites", t: "still outrank you" },
      { b: "Few local websites", t: "link to yours" },
      { b: "You've paid for", t: "a cheap link package" },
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
      { b: "Keep your listings accurate", t: "on the directories Google trusts" },
      { b: "Watch for spammy links", t: "that can drag your site down" },
    ],
    example: {
      label: "Why it matters:",
      text: ["backlinks are hard to fake, which is exactly why Google trusts them."],
    },
  },
];

const TIMELINE = [
  { n: "01", t: "Audit", w: "Week 1", d: "Where you rank today, what's broken, what your three closest competitors are doing better. Plain English." },
  { n: "02", t: "Cleanup", w: "Weeks 2–3", d: "GBP rebuild, citation fixes, schema, on-page SEO. The structural work that has to happen first." },
  { n: "03", t: "Content", w: "Weeks 4–8", d: "Service pages, location pages, blog cadence. Everything aimed at the queries your customers actually run." },
  { n: "04", t: "Compound", w: "Months 3+", d: "Rankings climb, reviews accumulate, the Map Pack tilts. We report and adjust monthly." },
];

export default function LocalSeoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(VIDEO_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(LOCAL_SEO_FAQS)) }}
      />
      <Nav overlayMode="light-on-dark" />

      <main id="main">
        {/* Hero */}
        <header className="rcd-hero lseo-hero" data-mode="civic-deep">
          <div className="rcd-hero-bg" style={{ opacity: 0.42 }}>
            <Image
              src="/assets/bg-data-results.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
          </div>
          <div className="rcd-hero-grain" aria-hidden="true" />
          <Container>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Services" },
                { label: "Local SEO" },
              ]}
            />
            <div className="rcd-hero-inner" style={{ marginTop: 32 }}>
              <div className="rcd-hero-copy">
                <h1 className="t-eyebrow rcd-hero-eyebrow lseo-h1">St. Louis local SEO services</h1>
                <p className="t-display-1 lseo-display">Own the block.</p>
                <p className="rcd-hero-tagline">Helping St. Louis businesses get found on Google, Maps and AI search.</p>
                <p className="rcd-hero-lede">
                  We get businesses ranking on Google Maps and the local Map Pack —
                  the first three pins customers actually click.
                </p>
                <div className="rcd-hero-actions">
                  <Button href="/contact" size="lg" arrow>Show me my options</Button>
                  <Button href="#how" size="lg" variant="ghost">How it works</Button>
                </div>
              </div>
            </div>
          </Container>
        </header>

        {/* Stats */}
        <Section mode="letterhead" pad="tight" className="tex-dots section--bg-pop-map">
          <Container>
            <div className="rcd-stat-grid fx-stagger">
              <Stat value={46} suffix="%" label="Local intent" caption="Share of Google searches with local intent. Most call within an hour." />
              <Stat value={76} suffix="%" label="Visit same day" caption="Of mobile-local-searchers visit a related business within 24 hours." />
              <Stat value={3} prefix="Top " label="Map Pack" caption="Where 80% of clicks land. Anything below the pack is rounding error." />
            </div>
          </Container>
        </Section>

        {/* Video (Brandon, Dec 29) */}
        <CtaVideo
          id="video"
          mode="working"
          kicker="Watch · 2:33"
          title="Your website has a credit score."
          line="See the four things that build it, and how we help St. Louis businesses get found on Google and in AI answers."
          video={LOCAL_SEO_VIDEO}
          cta={{ href: "/contact", label: "Show me my options" }}
        />

        {/* The 4 pillars (replaced "Local SEO, end to end.") */}
        <PillarsSection
          id="how"
          mode="working"
          className="section--bg-street lseo-pillars"
          title="The 4 pillars of local SEO."
          sub="What it takes to get found, and what we do every month."
          intro={[
            "Local SEO is a four-legged chair: your website, your keywords, your content and your backlinks.",
            "Take one leg away and it falls over, and most agencies only work on one or two. We work on all four every month.",
          ]}
          pillars={PILLARS}
          after={{
            title: "Plus: your Google Business Profile, reviews and Map Pack",
            body: [
              "The four pillars are what move you up in the map results.",
              "Alongside them, we keep your Google Business Profile complete and active, help you bring in a steady flow of reviews, and report on all of it every month.",
            ],
          }}
          guide={{ href: "/notes/4-pillars-of-local-seo", label: "Read the full guide: The 4 pillars of local SEO" }}
        />

        {/* Timeline */}
        <Section mode="sunken" className="section--bg-pins">
          <Container>
            <SectionHeader
              eyebrow="The compound"
              title="What 90 days looks like."
              lede="Local SEO compounds. Quick wins in week 2; the real lift hits month three."
            />
            <div className="rcd-stages rcd-stages--4 fx-stagger">
              {TIMELINE.map((s) => (
                <article key={s.n} className="rcd-stage-card">
                  <div className="rcd-stage-num">{s.n} · {s.w.toUpperCase()}</div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </article>
              ))}
            </div>
          </Container>
        </Section>

        {/* Without/With */}
        <Section mode="working">
          <Container>
            <SectionHeader
              eyebrow="The difference"
              title="Without us. With us."
            />
            <div className="rcd-then-now fx-reveal">
              <div className="rcd-then-now-side" data-side="then">
                <p className="rcd-then-now-label">Most local sites</p>
                <ul>
                  <li>Page 4 of Google for the things that matter</li>
                  <li>Map Pack appearance: never</li>
                  <li>NAP inconsistencies across 20+ directories</li>
                  <li>GBP filled out 40%, posts neglected</li>
                  <li>Reviews trickle in randomly</li>
                </ul>
              </div>
              <div className="rcd-then-now-side" data-side="now">
                <p className="rcd-then-now-label">With River City Digital</p>
                <ul>
                  <li>A clear plan to climb for your main local searches</li>
                  <li>Steady work on your Map Pack visibility</li>
                  <li>Clean NAP, monitored monthly</li>
                  <li>GBP run as a primary asset</li>
                  <li>Real review cadence — 4–8 new ones a month</li>
                </ul>
              </div>
            </div>
            <p className="lseo-more-link fx-reveal">
              <Link href="/work">
                See our work <span aria-hidden="true">&rarr;</span>
              </Link>
            </p>
          </Container>
        </Section>

        {/* AI search: included in every plan, not an add-on */}
        <Section mode="letterhead" pad="tight">
          <Container narrow>
            <div className="rcd-cross fx-reveal">
              <p className="t-eyebrow">Included</p>
              <h2 className="t-h2" style={{ margin: "16px 0" }}>
                After we put you on the map, we put you in the answer.
              </h2>
              <p className="t-lede lseo-cross-lede">
                Every local SEO plan includes <Link href="/ai-search-visibility">AI search</Link>. If your customers
                are asking ChatGPT and Perplexity, they should hear your name.
              </p>
              <ul className="rcd-cross-local lseo-city-links">
                <li>
                  Serving St. Charles?{" "}
                  <Link href="/marketing-agency-st-charles-mo">
                    See SEO services in St. Charles, MO <span aria-hidden="true">&rarr;</span>
                  </Link>
                </li>
                <li>
                  Serving Chesterfield?{" "}
                  <Link href="/marketing-agency-chesterfield-mo">
                    See SEO services in Chesterfield, MO <span aria-hidden="true">&rarr;</span>
                  </Link>
                </li>
                <li>
                  Serving Troy or Wentzville?{" "}
                  <Link href="/web-design-seo-troy-mo">
                    See web design and SEO in Troy <span aria-hidden="true">&rarr;</span>
                  </Link>
                  <span aria-hidden="true"> · </span>
                  <Link href="/web-design-seo-wentzville-mo">
                    Wentzville <span aria-hidden="true">&rarr;</span>
                  </Link>
                </li>
              </ul>
            </div>
          </Container>
        </Section>

        {/* FAQs before the closing form (Trello bnHS8I26). Answers are in
            the HTML; the FAQPage schema covers exactly these six. */}
        <Section mode="sunken" id="faq">
          <Container>
            <SectionHeader
              eyebrow="FAQ"
              title="Questions about local SEO."
            />
            <div className="lseo-faq fx-reveal">
              <Faq items={LOCAL_SEO_FAQS} />
            </div>
            <p className="lseo-more-link lseo-faq-all fx-reveal">
              <Link href="/faq">
                See all FAQs <span aria-hidden="true">&rarr;</span>
              </Link>
            </p>
          </Container>
        </Section>

        {/* One closing section with the form. A paid click can land here from
            an ad sitelink, so the page has to be able to close rather than
            punting to /contact. */}
        <InlineContactSection
          id="start"
          eyebrow="Ready to climb"
          title="See where you actually rank."
          lede="We'll show where you sit today, where your top three competitors sit, and the gap between you."
          defaultService="Local SEO"
          context="local-seo-form"
        />
      </main>
      <MobileStickyCta href="#start" label="Show me my options" hideNearId="start" />

      <Footer />
      <ScrollReveal />
    </>
  );
}
