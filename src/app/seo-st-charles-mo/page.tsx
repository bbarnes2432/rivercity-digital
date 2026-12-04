import type { Metadata } from "next";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import Ticker from "../_components/Ticker";
import ScrollReveal from "../_components/ScrollReveal";
import MobileStickyCta from "../_components/MobileStickyCta";
import MapPackPhone from "../_components/st-charles/MapPackPhone";
import {
  StcHero,
  StcIntro,
  StcSpec,
  StcLocal,
  StcSteps,
  StcFaq,
  StcClosing,
  faqPageLd,
  type FaqItem,
} from "../_components/st-charles/StCharles";
import { AREA_SERVED, PROVIDER_REF, SITE_URL, TOWN_NAMES, ldJson } from "../_components/st-charles/towns";
import "../styles/service-areas.css";
import "../styles/st-charles.css";

/* St. Charles local SEO landing page for Alpha SEO's link building (Trello
 * gkww8j3d). Copy, title, description and H1 are Brandon's, verbatim. Not in
 * the main navigation; linked from /service-areas and /local-seo-optimization. */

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

const INCLUDED = [
  { t: "Google Business Profile.", d: "We build out your profile completely, from services and photos to posts and Q&amp;A, and keep it active, so it works like a second homepage." },
  { t: "On-page SEO.", d: "Page titles, headings, business code (schema) and service pages built around the searches St. Charles customers actually make." },
  { t: "Local listings.", d: "Your name, address and phone number made consistent across the directories Google and AI tools trust." },
  { t: "Reviews.", d: "A simple review request process that keeps new reviews coming in, plus guidance on responding to them." },
  { t: "Content and links.", d: "Helpful local content and links from real, relevant websites, never <a href=\"/notes/4-pillars-of-local-seo\">cheap link packages</a> that can hurt your site." },
  { t: "AI search.", d: "Making sure <a href=\"/ai-search-visibility\">ChatGPT and other AI tools</a> can read your site and find you in the places they look." },
  { t: "Monthly reporting.", d: "Plain-English reports on what moved, what didn&rsquo;t, and what we&rsquo;re doing next." },
];

const STEPS = [
  { label: "Week 1", t: "Audit.", d: "Where you rank today, what's broken, and what your top competitors in St. Charles are doing better. In plain English." },
  { label: "Weeks 2–3", t: "Cleanup.", d: "Google Business Profile, listings, business code (schema) and on-page fixes. The groundwork that has to come first." },
  { label: "Weeks 4–8", t: "Content.", d: "Service pages, location pages and helpful posts aimed at the searches your customers actually run." },
  { label: "Month 3 and beyond", t: "Grow.", d: "Rankings build, reviews add up, and we report and adjust every month." },
];

const FAQS: FaqItem[] = [
  {
    q: "How long does local SEO take to work?",
    a: "Some fixes, like cleaning up your Google Business Profile, can make a difference within weeks. Most businesses see the bigger gains build over three to six months, because local SEO compounds over time.",
  },
  {
    q: "How much do SEO services cost in St. Charles?",
    a: "It depends on how competitive your industry is and how many areas you want to show up in. We&rsquo;ll give you a clear recommendation after a free audit, with no surprise fees.",
  },
  {
    q: "Can you guarantee I'll rank #1 on Google?",
    a: "No, and you should be careful of any SEO company that does. Nobody controls Google&rsquo;s results. What we can promise is honest work on the things that move rankings, and clear reports on what&rsquo;s changing.",
  },
  {
    q: "What's the difference between SEO and Google Ads?",
    a: "Ads put you at the top of Google right away, but stop the moment you stop paying. SEO takes longer, but builds visibility that keeps bringing in customers. Many St. Charles businesses use both.",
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

      <main id="main">
        <StcHero
          kicker="Local SEO · St. Charles, MO"
          title="SEO Services in St. Charles, MO"
          lede="Get found when St. Charles customers search for what you do, on Google, in the Map Pack, and in AI tools like ChatGPT."
          tagline="Found. Chosen. Never passed around."
          crumb="SEO Services in St. Charles"
          primary={{ href: "/contact", label: "Get a Free Audit" }}
          secondary={{ href: "#how", label: "See How It Works" }}
        />

        <div className="stc-ticker"><Ticker label="Serving" items={TOWN_NAMES} tone="light" /></div>

        <StcIntro
          paragraphs={[
            "When someone in St. Charles searches for a plumber, a dentist or a boutique, they usually pick from the first few names they see. If your business isn't in those results or in the map at the top, you're invisible to the customers who are ready to call right now.",
            "We're a local SEO company that helps St. Charles County businesses show up for the searches that bring in real customers. You work directly with us, not an account manager, and you always know what we're working on and why.",
          ]}
        />

        <StcSpec id="included" title="Local SEO, done right." items={INCLUDED} aside={<MapPackPhone />} />

        <StcLocal
          title="An SEO company that knows St. Charles."
          paragraphs={[
            "Ranking in St. Charles isn't the same as ranking in downtown St. Louis. Your customers might be searching from historic Main Street, a new subdivision in O'Fallon, or a busy corner in St. Peters, and Google shows them different results depending on where they are.",
            "As a local SEO consultant, we build your visibility around the towns you actually serve, including St. Charles, St. Peters, O'Fallon, Wentzville, Cottleville and Lake Saint Louis, so you show up for nearby customers, not just people searching from across the river.",
          ]}
          note="seo"
          noteLabel="In search:"
        />

        <StcSteps id="how" title="What the first 90 days look like." steps={STEPS} />

        <StcFaq title="Questions about SEO in St. Charles." items={FAQS} />

        <StcClosing
          title="See where you rank in St. Charles."
          lede="Send us a message for a free audit. We'll show you where you rank today, who's beating you, and what we'd fix first."
          context="st-charles-seo-closing"
        />
      </main>

      <MobileStickyCta href="/contact" label="Get a Free Audit" hideNearId="closing" />
      <Footer />
      <ScrollReveal />
    </>
  );
}
