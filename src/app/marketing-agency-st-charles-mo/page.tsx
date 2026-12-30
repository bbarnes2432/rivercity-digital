import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bot, Hammer, MapPin, Megaphone, MessagesSquare, Monitor, Phone, FileText, CalendarCheck } from "lucide-react";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import Section from "../_components/Section";
import Container from "../_components/Container";
import ScrollReveal from "../_components/ScrollReveal";
import MobileStickyCta from "../_components/MobileStickyCta";
import { PHONE } from "../_components/contact-info";
import MapPackPhone from "../_components/st-charles/MapPackPhone";
import { AREA_SERVED, SITE_URL, ldJson } from "../_components/st-charles/towns";
import PillarsSection from "../_components/pillars/PillarsSection";
import type { Pillar } from "../_components/pillars/Pillars";
import { ChfFaq, ChfHero, ChfIntro, ChfPoints, chfFaqLd, type ChfFaqItem } from "../_components/chesterfield/Chesterfield";
import { CityClosing, CityHead, CityIntro, IconCards, StepCards, VideoFeature, type IconItem, type StepItem } from "../_components/city/City";
import { ArrowLink, CheckList, Split } from "../_components/blocks/Blocks";
import { PROFILE_URL } from "@/lib/google-reviews";
import { pageMeta } from "@/lib/share-meta";
import "../styles/st-charles.css";
import "../styles/chesterfield.css";
import LocalSeoVideo from "../_components/LocalSeoVideo";
import "../styles/pillars.css";
import "./hub.css";

/* St. Charles hub (Brandon's Dec 30 2026 build document, part 1). It replaces
 * /seo-st-charles-mo and /website-design-st-charles-mo, which 301 here
 * (next.config.ts). Copy, title and description are his, verbatim. Nothing on
 * this page repeats the Chesterfield hub except the 4 pillars block, which is
 * the one from the old St. Charles SEO page. */

const PATH = "/marketing-agency-st-charles-mo";

export const metadata: Metadata = pageMeta({
  title: "Marketing Agency in St. Charles, MO | Web Design & SEO | River City Digital",
  description:
    "Custom websites, SEO and AI search for St. Charles County businesses, from one small, family-owned team. No contracts. See your options.",
  path: PATH,
  image: { url: "/assets/hero-pop-st-charles.webp", width: 2048, height: 1158, alt: "Illustration of historic Main Street in St. Charles, MO" },
});

const SERVICES: IconItem[] = [
  {
    icon: Monitor,
    t: "Web design",
    d: "A custom website designed and coded for your business, no templates or page builders. Live in about two to three weeks, and yours to own.",
    href: "/website-design",
  },
  {
    icon: MapPin,
    t: "SEO services",
    d: "Full-service SEO across all four pillars, aimed at the St. Charles County searches that actually bring in customers.",
    href: "/local-seo-optimization",
  },
  {
    icon: Bot,
    t: "AI search visibility",
    d: "Clear pages, reviews and structured data so ChatGPT, Gemini and Google’s AI understand what you do and where you do it.",
    href: "/ai-search-visibility",
  },
  {
    icon: Megaphone,
    t: "Google and Meta ads",
    d: "Advertising agency work for St. Charles businesses: when you need calls this month, Google and Meta ads put you at the top while your SEO builds.",
    href: "/digital-marketing",
  },
  {
    icon: MessagesSquare,
    t: "AI and automation",
    d: "Instant replies and follow-up for every lead your website brings in, so nobody waits until Monday.",
  },
];

/* The 4 pillars block from the old St. Charles SEO page, word for word. */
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
  { icon: Phone, t: "A quick call about your options.", d: "Tell us what you need. We’ll tell you honestly what we’d do." },
  { icon: FileText, t: "A plan in plain English.", d: "What we’d tackle first, why, and what it costs. No surprises later." },
  { icon: Hammer, t: "Build and launch.", d: "Websites go live in about two to three weeks. SEO starts by fixing what’s holding you back." },
  { icon: CalendarCheck, t: "Check-ins every two weeks.", d: "You’ll always know what we did, what moved and what’s next." },
];

const COMPARE = [
  { t: "You talk to the people doing the work.", d: "Not an account manager reading someone else’s notes." },
  { t: "Custom code you own.", d: "Not a rented template you lose if you leave." },
  { t: "No contracts.", d: "If we’re not earning it, you’re free to go." },
  { t: "Your own dashboard.", d: "Rankings, analytics and leads in one place, anytime." },
];

const TOWNS: { name: string; text?: string; link?: { href: string; label: string } }[] = [
  { name: "St. Charles", text: "Main Street shops, Frenchtown and the riverfront." },
  { name: "St. Peters", text: "the Mid Rivers Mall area and the Rec-Plex corridor." },
  { name: "O’Fallon", link: { href: "/web-design-seo-ofallon-mo", label: "see our O’Fallon page" } },
  { name: "Wentzville", link: { href: "/web-design-seo-wentzville-mo", label: "see our Wentzville page" } },
  { name: "Cottleville", text: "Old Town and the businesses around St. Charles Community College." },
  { name: "Lake Saint Louis", text: "local businesses around the lake and the hospital campus." },
];

const FAQS: ChfFaqItem[] = [
  {
    q: "Do you build websites and do SEO, or just one?",
    a: ["Both. Most businesses start with one and add the other. Your website, SEO, AI search and ads all run through the same small team, so nothing falls through the cracks."],
  },
  {
    q: "How long does a new website take?",
    a: ["Usually two to three weeks from first design to launch, depending on how quickly we get your content and feedback."],
  },
  {
    q: "Can you work with my current website instead of starting over?",
    a: ["Often, yes. We’ll look at what you have and tell you honestly whether it can rank as is, needs fixes, or would be better rebuilt."],
  },
  {
    q: "Do you target just St. Charles, or the whole county?",
    a: ["We start with the towns where your customers are and grow from there. Each town is its own set of searches, so we plan them one at a time."],
  },
  {
    q: "How do I know what I’m paying for?",
    a: ["You get your own dashboard with rankings, analytics and leads, plus a check-in every two weeks where we walk through what we did and what’s next."],
  },
  {
    q: "Can we meet in person?",
    a: ["Most of our work happens over video calls, but we’re happy to meet in person around St. Charles County when it helps."],
  },
  {
    q: "Can you guarantee the #1 spot on Google?",
    a: ["No, and you should be careful with anyone who does. Nobody controls Google’s results. We promise honest work and clear reporting."],
  },
];

/* Same business as the layout's #business node, not a second one. No street
 * address: it's a service-area business. */
const PAGE_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}#business`,
  name: "River City Digital",
  description: "Marketing agency",
  telephone: PHONE.href.replace("tel:", ""),
  url: SITE_URL,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  areaServed: [...AREA_SERVED, { "@type": "AdministrativeArea", name: "St. Charles County, MO" }],
};

export default function MarketingAgencyStCharlesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(PAGE_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(chfFaqLd(FAQS)) }} />
      <Nav overlayMode="light-on-dark" />

      <main id="main" className="chf-page city-page stc-hub">
        {/* 1. Hero */}
        <ChfHero
          kicker=""
          title="Marketing Agency in St. Charles, MO"
          lede="Web design, SEO and AI search for St. Charles County businesses, from one small team that never passes you around."
          crumb="Marketing Agency in St. Charles"
          primary={{ href: "/contact", label: "Show me my options" }}
          book="st-charles-hero"
          proof={["google", "family", "contracts", "states"]}
          image={{
            src: "/assets/hero-pop-st-charles.webp",
            alt: "Pop-art illustration of historic Main Street in St. Charles, Missouri: red-brick storefronts with iron balconies and gas lamps along a brick street that ends at the Missouri River at sunset",
            position: "center 60%",
          }}
        />

        {/* 2. Customers search first */}
        <CityIntro
          title="From Main Street to Mid Rivers, St. Charles customers search first."
          paragraphs={[
            "Whether they need a roofer in St. Peters, a boutique on Main Street or an accountant in O’Fallon, people across St. Charles County start on Google, Google Maps or an AI tool like ChatGPT. The businesses they find there are the ones they call.",
            "Our job is to make sure that’s you: a website people trust, rankings in the searches that matter, and a plan you can actually follow.",
          ]}
          aside={<MapPackPhone />}
        />

        {/* 3. Website design video */}
        <VideoFeature kicker="" title="See how we build websites that get found." />

        {/* 4. Services */}
        <IconCards id="services" title="One team for your website, SEO and AI search." items={SERVICES} />

        {/* 5. Web design */}
        <Split
          id="web-design"
          title="Web design in St. Charles, MO."
          aside={
            <Link href="/work/seth-anthony" className="bl-project">
              <div className="bl-project-img">
                <Image
                  src="/assets/portfolio-seth-anthony.webp"
                  alt="Seth Anthony online jewelry store, designed by River City Digital"
                  width={1440}
                  height={798}
                  sizes="(max-width: 959px) 100vw, 560px"
                />
              </div>
              <div className="bl-project-body">
                <h3>Seth Anthony</h3>
                <p className="bl-project-text">
                  a St. Charles jewelry design house. Online store with a live 3D ring viewer.
                </p>
                <span className="btn btn-primary btn-md">
                  See the project <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          }
        >
          <p className="bl-p">
            Your website does the selling before anyone picks up the phone. Every site we build is custom-coded on
            Next.js and hosted on AWS, so it loads fast whether someone finds you on a phone or a work laptop.
          </p>
          <CheckList
            items={[
              "A page for every service, so Google can match each one to the right search",
              "Quote requests and bookings built right in",
              "Your own dashboard to update content and see your results",
              "SEO basics on day one: titles, headings, schema and page speed",
              "You own the code, the content and the domain",
            ]}
          />
        </Split>

        {/* 6. SEO */}
        <ChfIntro
          id="seo"
          mode="sunken"
          title="SEO services in St. Charles, MO."
          paragraphs={[
            "SEO in St. Charles County works town by town. Someone in Wentzville searches differently than someone on Main Street, and Google shows them different businesses.",
            "We build your rankings around the searches your customers actually use, then walk you through the results in plain English every two weeks.",
          ]}
        />

        {/* 7. The 4 pillars (standard block) */}
        <PillarsSection
          id="how"
          pillarsId="pillars"
          mode="letterhead"
          className="stc-pillars"
          title="The 4 pillars of SEO."
          sub="How we get St. Charles businesses found."
          intro={[
            "SEO is a four-legged chair: your website, your keywords, your content and your backlinks.",
            "Take one leg away and it falls over, and most agencies only work on one or two. Here's what each one means for a St. Charles business.",
          ]}
          pillars={PILLARS}
          video={<LocalSeoVideo />}
          after={{
            title: "How they work together",
            body: [
              "A great site with no content has nothing to rank for. Great content with no backlinks gets outranked. Backlinks to a site Google can't read are mostly wasted.",
              "That's why we work on all four every month, plus your Google Business Profile and reviews, where it all shows up on the map.",
            ],
          }}
          guide={{ href: "/notes/4-pillars-of-local-seo", label: "Read the full guide: The 4 pillars of local SEO" }}
        />

        {/* 8. AI search */}
        <ChfIntro
          id="ai-search"
          mode="civic"
          title={"When St.\u00a0Charles customers ask ChatGPT for a recommendation."}
          paragraphs={[
            "More people now ask ChatGPT, Gemini or Claude who to hire before they pick up the phone, especially for bigger decisions. Those tools pull from your website, your reviews and your listings to decide who to name.",
            "We make sure they find clear, consistent information about what you do and that you serve St. Charles County. Nobody can promise an AI mention, but we can make you easy to recommend.",
          ]}
        />

        {/* 9. Process */}
        <StepCards id="process" title="What working with us looks like." steps={STEPS} />

        {/* 10. Review. The line is from her full Google review. */}
        <Section mode="letterhead" id="reviews" className="hub-review" ariaLabelledby="reviews-title">
          <Container>
            <CityHead id="reviews-title" title="What our clients say." />
            <figure className="hub-quote fx-reveal">
              <blockquote>“They went above and beyond creating a beautiful website for us.”</blockquote>
              <figcaption>Samantha Hoggard</figcaption>
            </figure>
            <p className="hub-review-link">
              <a href={PROFILE_URL} className="bl-link" target="_blank" rel="noopener noreferrer">
                Read our Google reviews<span aria-hidden="true"> →</span>
              </a>
            </p>
          </Container>
        </Section>

        {/* 11. Comparison */}
        <ChfPoints id="difference" title="Not your typical agency." points={COMPARE} dark />

        {/* 12. Towns */}
        <Section mode="sunken" id="service-area" className="hub-towns" ariaLabelledby="service-area-title">
          <Container>
            <CityHead id="service-area-title" title={"Serving all of St.\u00a0Charles County."} />
            <ul className="hub-town-grid fx-stagger">
              {TOWNS.map((t) => (
                <li key={t.name}>
                  <h3>{t.name}</h3>
                  <p>{t.link ? <ArrowLink href={t.link.href}>{t.link.label}</ArrowLink> : t.text}</p>
                </li>
              ))}
            </ul>
            <p className="bl-p">
              Working with a business in Chesterfield?{" "}
              <ArrowLink href="/marketing-agency-chesterfield-mo">Marketing agency in Chesterfield</ArrowLink>
            </p>
          </Container>
        </Section>

        {/* 13. FAQ */}
        <ChfFaq kicker="" title="Questions St. Charles business owners ask." items={FAQS} />

        {/* 14. Closing */}
        <CityClosing
          kicker=""
          title="What are your options in St. Charles?"
          href="/contact"
          context="st-charles-closing"
          book
          callPrefix="Call "
        />
      </main>

      <MobileStickyCta href="/contact" label="Show me my options" hideNearId="closing" showAfter={360} />
      <Footer />
      <ScrollReveal />
    </>
  );
}
