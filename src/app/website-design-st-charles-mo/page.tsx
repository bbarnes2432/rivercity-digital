import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bot, Hammer, KeyRound, LayoutDashboard, MessagesSquare, Palette, PencilRuler, Search, Smartphone, TrendingUp } from "lucide-react";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import Section from "../_components/Section";
import Container from "../_components/Container";
import ScrollReveal from "../_components/ScrollReveal";
import MobileStickyCta from "../_components/MobileStickyCta";
import {
  StcHero,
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
  DeviceMockup,
  IconCards,
  Kicker,
  OptionsSection,
  StepCards,
  VideoFeature,
  type IconItem,
  type StepItem,
} from "../_components/city/City";
import { AREA_SERVED, PROVIDER_REF, SITE_URL, ldJson } from "../_components/st-charles/towns";
import { PROJECTS } from "../work/_data";
import "../styles/service-areas.css";
import "../styles/st-charles.css";

/* St. Charles landing page for Alpha SEO's link building (Trello kRCeGLJl).
 * Copy, title, description and H1 are Brandon's, verbatim. Not in the main
 * navigation; linked from /service-areas and /website-design. */

const PATH = "/website-design-st-charles-mo";

export const metadata: Metadata = {
  title: { absolute: "Website Design St. Charles MO | Custom Web Designer | River City Digital" },
  description:
    "Custom website design for St. Charles, MO businesses. Fast, mobile-friendly sites built to get found on Google and ChatGPT, by a local web design team. Free audit.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "Website Design St. Charles MO | Custom Web Designer | River City Digital",
    description:
      "Custom website design for St. Charles, MO businesses. Fast, mobile-friendly sites built to get found on Google and ChatGPT, by a local web design team. Free audit.",
    url: PATH,
    images: [{ url: "/assets/hero-pop-st-charles.webp", width: 2048, height: 1158, alt: "Illustration of historic Main Street in St. Charles, MO" }],
  },
};

const INCLUDED: IconItem[] = [
  { icon: PencilRuler, t: "A custom design.", d: "Your site is designed around your business and your customers, not a theme thousands of other companies are using." },
  { icon: Smartphone, t: "Built for phones first.", d: "Most local searches happen on a phone, so every page is designed to load fast and be easy to tap through." },
  { icon: Search, t: "SEO built in from day one.", d: "Page titles, descriptions, headings, business code (schema) and site structure are set up so Google understands exactly what you do and where." },
  { icon: Bot, t: "Ready for AI search.", d: "Pages send their full content up front, so ChatGPT and other AI tools can read them and recommend you." },
  { icon: KeyRound, t: "A site you own.", d: "The code is yours. We host it for you, and you can move it anywhere you want." },
  { icon: LayoutDashboard, t: "Easy updates.", d: "Make simple changes yourself through your dashboard, or send us a request and we&rsquo;ll handle it." },
];

const STEPS: StepItem[] = [
  { icon: MessagesSquare, t: "Quick call.", d: "We look at your current site, your Google rankings and how you show up in AI search, then walk you through what we find." },
  { icon: Palette, t: "Plan and design.", d: "We map out your pages, then show you a custom design built around your business." },
  { icon: Hammer, t: "Build and launch.", d: "We build your site, set up the SEO, and launch it once you're happy with every page." },
  { icon: TrendingUp, t: "Grow.", d: "After launch, we keep your site fast, secure and up to date, and help you add local SEO or ads when you're ready." },
];

const FAQS: FaqItem[] = [
  {
    q: "How much does website design cost in St. Charles?",
    a: "It depends on what your site needs: how many pages, whether you sell online, and what features you want. We give you a clear quote after a quick call, with no surprise fees. For a deeper look at what goes into the cost, read our <a href=\"/notes/small-business-website-cost-st-charles-mo\">guide to small business website costs in St. Charles</a>.",
  },
  {
    q: "How long does it take to build a website?",
    a: "On average, 2 to 3 weeks from the first design to launch, depending on the size of the site and how quickly content and feedback come together.",
  },
  {
    q: "Do you only work with businesses in St. Charles?",
    a: "No. We work with businesses across St. Charles County, St. Louis and beyond. But if you&rsquo;re a St. Charles business looking for a website designer nearby, you&rsquo;re exactly who we built this page for.",
  },
  {
    q: "Will my new website show up on Google?",
    a: "Every site we build is set up for search from day one, including page titles, business code (schema) and fast load times. Ranking well also takes ongoing work like content and reviews (here&rsquo;s how the <a href=\"/notes/4-pillars-of-local-seo\">four pillars of local SEO</a> work together), and we can help with that through our <a href=\"/seo-st-charles-mo\">local SEO services</a>.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. We can rebuild your current site and keep your existing page addresses where it makes sense, so you don&rsquo;t lose the Google rankings you&rsquo;ve already earned.",
  },
  {
    q: "Do I own my website?",
    a: "Yes. Your site and its code belong to you.",
  },
  /* Added Dec 2026 (Trello iPRDKjv8). */
  {
    q: "What do you build websites with?",
    a: "Our custom websites are built in Next.js, hand-coded by our team and hosted on Amazon Web Services. No page builders, no templates and no stack of plugins to keep patched, so your site loads fast and has far fewer weak spots.",
  },
  {
    q: "Can you build a custom back end, like booking, contracts or payments?",
    a: "Yes. When your business needs more than pages, we build the back end too: booking calendars, inventory by date, contracts signed at checkout, payments and your own admin dashboard. It&rsquo;s built for how you run your business, and it&rsquo;s yours to own instead of another monthly subscription.",
  },
  {
    q: "Can you build interactive features like 3D or animation?",
    a: "Yes. For a St. Charles jewelry brand, we built a <a href=\"/work/seth-anthony\">custom storefront</a> with a live 3D ring viewer that lets shoppers turn and inspect each design before they buy.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. We offer hosting and a care plan that covers updates, security and ongoing improvements to your site. We also offer SEO, Google and Meta ads, and AI and automation for when you&rsquo;re ready to grow. Your proposal spells out exactly what&rsquo;s included and what&rsquo;s ongoing.",
  },
  {
    q: "Do you work with businesses outside the St. Louis area?",
    a: "Yes. We&rsquo;re a family-owned team in the St. Louis area and work with businesses in 5+ states over video calls and screen shares. Local clients can meet with us in person.",
  },
];

const SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website Design",
  serviceType: "Website Design",
  description:
    "Custom website design for St. Charles, MO businesses. Fast, mobile-friendly sites built to get found on Google and ChatGPT.",
  url: `${SITE_URL}${PATH}`,
  provider: PROVIDER_REF,
  areaServed: AREA_SERVED,
};

const featured = PROJECTS.find((p) => p.slug === "seth-anthony")!;
const lindas = PROJECTS.find((p) => p.slug === "lindas-cheesecakes")!;
/* Robinson's isn't a /work case study yet, so its card isn't a link. Its
 * screenshot is the live home page, captured Dec 14 2026. */
const more = [
  { key: lindas.slug, href: `/work/${lindas.slug}`, name: lindas.name, where: lindas.where, sector: lindas.sector, img: lindas.img, width: 1440, height: 798 },
  { key: "robinsons", href: "", name: "Robinson’s Contracting", where: "Moscow Mills, MO", sector: "Roofing & exteriors", img: "/assets/portfolio-robinsons-contracting.webp", width: 1440, height: 798 },
];

function CardWrap({ href, children }: { href: string; children: React.ReactNode }) {
  return href ? <Link href={href} className="stc-more-card">{children}</Link> : <div className="stc-more-card">{children}</div>;
}

export default function WebsiteDesignStCharlesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(SERVICE_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqPageLd(FAQS)) }} />
      <Nav overlayMode="light-on-dark" />

      <main id="main" className="city-page">
        <StcHero
          kicker="Website Design · St. Charles, MO"
          title="Website Design in St. Charles, MO"
          lede="Custom websites for St. Charles businesses, built to load fast, look like you, and get found on Google and ChatGPT."
          tagline="Found. Chosen. Never passed around."
          crumb="Website Design in St. Charles"
          primary={{ href: "#options", label: "Show me my options" }}
          secondary={{ href: "/work", label: "See Our Work" }}
        />

        <CityIntro
          kicker="Website design · St. Charles"
          lead={[
            "Your website is often the first impression someone in St. Charles gets of your business, whether they found you on Google, in a Facebook group, or by asking ChatGPT for a recommendation. If it's slow, dated or hard to use on a phone, they move on to the next name on the list.",
          ]}
          paragraphs={[
            "We're a local web design company that builds custom websites for small businesses across St. Charles County. No templates, no account managers, and no handing you off once the site is live. You work directly with the people designing and building your site, from the first mockup to launch day and beyond.",
          ]}
          aside={
            <DeviceMockup
              laptop={{ src: featured.img, alt: "Seth Anthony website by River City Digital on a laptop: the launch collection page, twelve rings strung on a chain over deep red fur", width: 1440, height: 748 }}
              phone={{ src: "/assets/devices/seth-anthony-phone.webp", alt: "The Seth Anthony website on a phone: A Design House: Tradition, Reengineered" }}
              caption={<><Link href={`/work/${featured.slug}`}>Seth Anthony</Link> · St. Charles, MO</>}
            />
          }
        />

        <IconCards id="included" kicker="What you get" title="Custom web design, built to get you found." items={INCLUDED} />

        <VideoFeature />

        {/* Portfolio */}
        <Section mode="letterhead" id="work" className="stc-work" ariaLabelledby="stc-work-title">
          <Container>
            <div className="fx-reveal">
              <Kicker>Local work</Kicker>
              <h2 id="stc-work-title" className="t-h2 stc-work-title">Built for St. Charles County businesses.</h2>
            </div>

            <Link href={`/work/${featured.slug}`} className="stc-featured fx-reveal">
              <div className="stc-featured-img">
                <Image
                  src={featured.img}
                  alt="Seth Anthony website by River City Digital: the launch collection page, twelve rings strung on a chain over deep red fur"
                  width={1440}
                  height={748}
                  sizes="(max-width: 880px) 100vw, 58vw"
                />
              </div>
              <div className="stc-featured-body">
                <p className="stc-featured-meta">Featured project · St. Charles, MO</p>
                <h3>Seth Anthony</h3>
                <p>
                  A St. Charles jewelry design house with an online store and a live 3D ring viewer that
                  lets shoppers turn and inspect each design before they buy.
                </p>
                <span className="stc-text-link">See the project<span aria-hidden="true"> →</span></span>
              </div>
            </Link>

            <div className="stc-more-work fx-stagger">
              {more.map((p) => (
                <CardWrap key={p.key} href={p.href}>
                  <div className="stc-more-img">
                    <Image
                      src={p.img}
                      alt={`${p.name} website by River City Digital, for a ${p.sector.toLowerCase()} business in ${p.where}`}
                      width={p.width}
                      height={p.height}
                      sizes="(max-width: 720px) 100vw, 40vw"
                    />
                  </div>
                  <p className="stc-more-meta">{p.where}</p>
                  <h3>{p.name}</h3>
                  <p>{p.sector}</p>
                </CardWrap>
              ))}
            </div>
          </Container>
        </Section>

        <CityReviews mode="working" />

        <StepCards id="process" kicker="The process" title="A simple process. A real team." steps={STEPS} mode="letterhead" />

        <StcLocal
          title="A local web designer who knows St. Charles."
          paragraphs={[
            "St. Charles isn't one market. A boutique on historic Main Street, a contractor serving new subdivisions in O'Fallon and Wentzville, and a practice in St. Peters are all reaching different customers in different ways. A good website reflects that.",
            "As a local web designer, we build pages around the towns you actually serve, whether that's St. Charles, St. Peters, O'Fallon, Wentzville, Cottleville or Lake Saint Louis, so you show up when people nearby are searching. And when you want to talk through a change, you're talking to someone who knows the area.",
          ]}
          note="web"
          noteLabel="On the web:"
          showSearches={false}
          links={{ wentzville: [{ href: "/web-design-seo-wentzville-mo", label: "Web design & SEO in Wentzville" }] }}
          after={<CityLinks links={[{ href: "/seo-st-charles-mo", label: "SEO services in St. Charles" }]} />}
        />

        <StcFaq title="Questions St. Charles business owners ask us." items={FAQS} />

        <CityClosing
          title="Ready for a website that brings in customers?"
          lede="Send us a message and we'll lay out your options. We'll show you how your current site stacks up and what we'd change, with no pressure and no sales pitch."
          context="st-charles-web-closing"
        />

        <OptionsSection town="St. Charles" service="New website" context="st-charles-web" />
      </main>

      <MobileStickyCta href="#options" label="Show me my options" hideNearId="options" />
      <Footer />
      <ScrollReveal />
    </>
  );
}
