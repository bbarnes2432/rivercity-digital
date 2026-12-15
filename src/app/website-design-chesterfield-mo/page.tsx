import type { Metadata } from "next";
import Link from "next/link";
import { Hammer, KeyRound, LayoutDashboard, MessagesSquare, Palette, PencilRuler, Rocket, Search, Smartphone } from "lucide-react";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import ScrollReveal from "../_components/ScrollReveal";
import MobileStickyCta from "../_components/MobileStickyCta";
import { PROVIDER_REF, ldJson } from "../_components/st-charles/towns";
import {
  ChfHero,
  ChfWork,
  ChfLocal,
  ChfFaq,
  chfFaqLd,
  type ChfFaqItem,
  type WorkCard,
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
  StepCards,
  VideoFeature,
  type IconItem,
  type StepItem,
} from "../_components/city/City";
import { AREA_SERVED, SITE_URL } from "../_components/chesterfield/towns";
import { PROJECTS } from "../work/_data";
import "../styles/service-areas.css";
import "../styles/st-charles.css";
import "../styles/chesterfield.css";

/* Chesterfield website design landing page for Alpha SEO's campaign (Trello
 * TQbEI4Qy). Copy, title, description and H1 are Brandon's, verbatim. Not in
 * the main navigation; linked from the Chesterfield card on /service-areas. */

const PATH = "/website-design-chesterfield-mo";
const TITLE = "Website Design in Chesterfield, MO | River City Digital";
const DESCRIPTION =
  "Custom websites for Chesterfield and West County businesses, built to be found on Google, Google Maps and AI search. Talk to a real person today.";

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

const INCLUDED: IconItem[] = [
  { icon: PencilRuler, t: "Designed for your business.", d: "No templates. Your site is <a href=\"/website-design\">built around your services</a>, your customers and how you actually win work." },
  { icon: Smartphone, t: "Fast on every phone.", d: "Most of your visitors are on mobile. Your site loads fast and reads clean on any screen." },
  { icon: Search, t: "Built to be found.", d: "Clean code, <a href=\"/local-seo-optimization\">local SEO basics</a> and schema on every page, set up for Google and <a href=\"/ai-search-visibility\">AI search</a> from launch day." },
  { icon: LayoutDashboard, t: "Easy to keep current.", d: "Request updates through your dashboard and we handle them." },
  { icon: KeyRound, t: "Yours to own.", d: "Your website, your domain and your content stay yours." },
];

const STEPS: StepItem[] = [
  { icon: MessagesSquare, t: "Quick call about your options.", d: "We learn your business, your customers and what your site needs to do." },
  { icon: Palette, t: "First design.", d: "You see a real design for your business, not a template, and tell us what to change." },
  { icon: Hammer, t: "Build and revisions.", d: "We build it out and refine it with you, with up to three rounds of changes." },
  { icon: Rocket, t: "Launch.", d: "Most sites go live in two to three weeks, depending on how quickly content and feedback come back." },
];

const AGENCY = [
  { t: "You work with us directly.", d: "No call centers and no account managers passing you around." },
  { t: "No contracts.", d: "We earn your business every month." },
  { t: "You own everything.", d: "Your website, your domain and your content stay yours." },
  { t: "Built for Google and AI search.", d: "Every site we build is set up for both from day one." },
];

const mend = PROJECTS.find((p) => p.slug === "mend-health")!;
const seth = PROJECTS.find((p) => p.slug === "seth-anthony")!;
const WORK: WorkCard[] = [
  {
    key: mend.slug,
    href: `/work/${mend.slug}`,
    name: "Mend Health",
    where: "Kirkwood, MO",
    text: "A custom website for a local health practice, now backed by ongoing SEO.",
    img: mend.img,
    alt: "Mend Health website by River City Digital, for a chiropractic and soft tissue practice in Kirkwood, MO",
    width: 1440,
    height: 798,
  },
  {
    key: seth.slug,
    href: `/work/${seth.slug}`,
    name: "Seth Anthony",
    where: "St. Charles, MO",
    text: "A luxury ring brand’s custom storefront with a live 3D ring viewer, built on their existing Shopify store.",
    img: seth.img,
    alt: "Seth Anthony website by River City Digital: the launch collection page, twelve rings strung on a chain over deep red fur",
    width: 1440,
    height: 748,
  },
  {
    key: "upright-appraisal",
    href: "https://uprightappraisal.com",
    external: true,
    name: "Upright Appraisal",
    where: "Webster Groves, MO",
    text: "A seven-page site for a certified residential appraiser serving Missouri and Illinois.",
    img: "/assets/portfolio-upright-appraisal.webp",
    alt: "Upright Appraisal website by River City Digital: the home page headline, An appraisal you can rely on, over a view of St. Louis",
    width: 1440,
    height: 798,
  },
];

const FAQS: ChfFaqItem[] = [
  {
    q: "How much does a website cost?",
    a: ["It depends on what your site needs to do, from a few service pages to online booking or a store. After a short call, we give you a clear quote so you know exactly what you&rsquo;re paying for."],
  },
  {
    q: "How long does a new website take?",
    a: ["Most websites take two to three weeks from first design to launch, depending on how quickly content and feedback come back."],
  },
  {
    q: "Do you use templates?",
    a: ["No. Every site is designed and built for your business."],
  },
  {
    q: "Will my new website show up on Google?",
    a: ["Every site we build is set up with the SEO basics Google and AI tools look for.", "If you want to climb higher and stay there, that&rsquo;s ongoing work, and you can see how we do it on our <a href=\"/seo-chesterfield-mo\">SEO services in Chesterfield</a> page.", "No one can promise a specific ranking, and we don&rsquo;t."],
  },
  {
    q: "Do I own my website?",
    a: ["Yes. Your website, domain and content are yours, with no contracts."],
  },
  {
    q: "Do I need to meet with you in person?",
    a: ["No. We do most of our work over video calls and screen shares. If you&rsquo;d like to meet face to face in Chesterfield, just ask."],
  },
  /* Added Dec 2026 (Trello iPRDKjv8), worded apart from the St. Charles page. */
  {
    q: "What platform do you build on?",
    a: ["We hand-code custom websites in Next.js and host them on Amazon Web Services. There&rsquo;s no page builder, template or plugin stack underneath, so pages load fast and there&rsquo;s far less to break or patch."],
  },
  {
    q: "Can my website handle bookings, payments or contracts?",
    a: ["Yes. We build the back end your business runs on: scheduling, inventory, e-signed agreements, online payments and an admin dashboard made for your workflow. You own it, so there&rsquo;s no extra software subscription for each feature."],
  },
  {
    q: "What happens after my website launches?",
    a: ["You can choose hosting or a care plan for updates, security and ongoing improvements. When you&rsquo;re ready to grow, we also run SEO, Google and Meta ads, and AI and automation. Your proposal lists what&rsquo;s included and what&rsquo;s ongoing."],
  },
  {
    q: "Do you only work with Chesterfield businesses?",
    a: ["No. We work with businesses across the St. Louis area and in 5+ states, mostly over video calls. If you&rsquo;re nearby and want to meet in person, just ask."],
  },
];

const SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website Design",
  serviceType: "Website Design",
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  provider: PROVIDER_REF,
  areaServed: AREA_SERVED,
};

export default function WebsiteDesignChesterfieldPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(SERVICE_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(chfFaqLd(FAQS)) }} />
      <Nav overlayMode="light-on-dark" />

      <main id="main" className="chf-page city-page">
        <ChfHero
          title="Website Design in Chesterfield, Missouri"
          lede="Custom websites for Chesterfield businesses that look the part and get found on Google, Google Maps and AI tools like ChatGPT. Built by a family-owned team you work with directly."
          crumb="Website Design in Chesterfield"
          primary={{ href: "#options", label: "Start your project" }}
          secondary={{ href: "/work", label: "See our work" }}
        />

        <CityIntro
          kicker="Website design · Chesterfield"
          title="In Chesterfield, your website is your first impression."
          paragraphs={[
            "Chesterfield customers do their homework. Before they call a contractor, book a treatment or hire an advisor, they look you up and compare you to two or three others. A dated, slow or generic website sends them to the next name on the list.",
            "We build custom websites for Chesterfield and West County businesses that look as good as the work you do, load fast on any phone, and are set up from day one to show up when people search.",
          ]}
          aside={
            <DeviceMockup
              laptop={{ src: mend.img, alt: "Mend Health website by River City Digital on a laptop: the home page headline, Soft Tissue Expertise to Keep You Active", width: 1440, height: 798 }}
              phone={{ src: "/assets/devices/mend-health-phone.webp", alt: "The same Mend Health website on a phone" }}
              caption={<><Link href={`/work/${mend.slug}`}>Mend Health</Link> · Kirkwood, MO</>}
            />
          }
        />

        <IconCards id="included" kicker="Included" title="What you get with a River City Digital website." items={INCLUDED} />

        <VideoFeature />

        <ChfWork title="Recent work around St. Louis." cards={WORK} />

        <CityReviews mode="working" />

        <StepCards id="process" kicker="The process" title="How your website comes together." steps={STEPS} mode="letterhead" />

        <AgencyCompare title="The opposite of a big agency." points={AGENCY} />

        <ChfLocal
          title="Chesterfield and all of West County."
          lede="We also work with businesses across the St. Louis area and in other states, so wherever you grow, we can grow with you."
          note="web"
          noteLabel="On the web:"
          after={
            <CityLinks
              links={[
                { href: "/seo-chesterfield-mo", label: "SEO services in Chesterfield" },
                { href: "/seo-st-charles-mo", label: "SEO in St. Charles" },
                { href: "/website-design-st-charles-mo", label: "Website design in St. Charles" },
              ]}
            />
          }
        />

        <ChfFaq
          title="Questions Chesterfield business owners ask us."
          items={FAQS}
          after={
            <>
              Need more than a website?{" "}
              <Link href="/digital-marketing">
                See our digital marketing services <span aria-hidden="true">&rarr;</span>
              </Link>
            </>
          }
        />

        <CityClosing
          title="Ready for a website that wins the comparison?"
          lede="Tell us about your business and what you want your website to do. We'll show you what it would take and give you a clear quote."
          cta="Start your project"
          context="chesterfield-web-closing"
        />

        <OptionsSection town="Chesterfield" service="New website" context="chesterfield-web" />
      </main>

      <MobileStickyCta href="#options" label="Show me my options" hideNearId="options" />
      <Footer />
      <ScrollReveal />
    </>
  );
}
