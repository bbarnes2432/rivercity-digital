import type { Metadata } from "next";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import Section from "../_components/Section";
import Container from "../_components/Container";
import Button from "../_components/Button";
import Breadcrumbs from "../_components/Breadcrumbs";
import ScrollReveal from "../_components/ScrollReveal";
import MobileStickyCta from "../_components/MobileStickyCta";
import ProofStrip from "../_components/ProofStrip";
import BookCallLink from "../_components/BookCallLink";
import CallLink from "../_components/CallLink";
import ContactForm from "../_components/contact-form";
import Faq, { faqLd, type FaqItem } from "../_components/Faq";
import ReviewsCarousel from "../_components/reviews/ReviewsCarousel";
import { CityHead } from "../_components/city/City";
import { ArrowLink, CheckList, CtaVideo, PromptList, TextTable } from "../_components/blocks/Blocks";
import { PROVIDER_REF, SITE_URL, ldJson } from "../_components/st-charles/towns";
import { ALL_REVIEWS } from "@/lib/all-reviews";
import { AI_SEARCH_VIDEO, videoLd } from "@/lib/videos";
import { pageMeta } from "@/lib/share-meta";
import PlacesWheel from "./PlacesWheel";
import "./ai-search.css";

/* AI search page, rebuilt from Brandon's Dec 30 2026 build document (part 3).
 * Copy, title and description are his, verbatim. Every "Get your free AI
 * audit" button here and on the Chesterfield hub goes to #ai-audit; those
 * leads arrive tagged "Free AI audit". The sample audit uses made-up names
 * (Company A to D) and is marked as an example: never put real businesses in
 * it. */

const PATH = "/ai-search-visibility";
const AUDIT = { href: "#ai-audit", label: "Get your free AI audit" };
const FREE = "It’s free, and you don’t have to buy anything.";
const DESCRIPTION =
  "Does ChatGPT recommend your business? Get a free AI audit from a family-owned St. Louis AI search agency. No contracts.";

export const metadata: Metadata = pageMeta({
  title: "AI Search Optimization in St. Louis | River City Digital",
  description: DESCRIPTION,
  path: PATH,
});

const SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI search optimization",
  serviceType: "AI search optimization",
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  provider: PROVIDER_REF,
  areaServed: { "@type": "City", name: "St. Louis" },
};

const VIDEO_LD = videoLd(AI_SEARCH_VIDEO, {
  name: "How businesses get recommended by AI",
  description: "What these tools look for, and how we get you there.",
  path: PATH,
});

const CONTENT = [
  ["News article", "News websites"],
  ["Blog post", "WordPress, Medium and Blogger"],
  ["Long video", "YouTube, Vimeo and Dailymotion"],
  ["Short video", "YouTube Shorts, TikTok and Instagram"],
  ["Podcast", "Spotify, Apple Podcasts, Amazon Music and iHeartRadio"],
  ["Infographic", "Pinterest and Flickr"],
  ["Slideshow", "SlideShare and Issuu"],
  ["Social posts", "Your Facebook, Instagram, LinkedIn and X"],
];

const AUDIT_STEPS = [
  { t: "We ask.", d: "ChatGPT, Claude and Google get the questions your customers would ask." },
  {
    t: "You see the answers.",
    d: "Where you’re named, where you’re not, who they recommend instead, and which websites they got it from.",
  },
  { t: "We go over it together.", d: "One call, in plain English, with your options for what to do next." },
];

const SAMPLE = [
  { tool: "ChatGPT", named: "Company A, Company B, Company C", you: false },
  { tool: "Claude", named: "Company A, Company C", you: false },
  { tool: "Google’s AI", named: "Company B, Company D", you: true },
];

const FAQS: FaqItem[] = [
  {
    q: "What is AI search optimization?",
    a: "It’s the work that helps tools like ChatGPT, Claude and Google’s AI find, understand and recommend your business. You may also hear it called AEO, or answer engine optimization.",
  },
  {
    q: "Is it the same as SEO?",
    a: "They overlap, but they’re not the same. SEO is about ranking your website on Google. AI search is also about what the rest of the web says about you, because that’s where these tools look before they answer.",
  },
  {
    q: "How do I get my business recommended by ChatGPT?",
    a: "Start with a website that clearly says what you do and where. Then get your business into the articles, videos, reviews and listings AI tools read. AI answers change from day to day, so we check them every month and keep giving those tools more reasons to name you.",
  },
  {
    q: "What’s in the free AI audit?",
    a: "We ask ChatGPT, Claude and Google the questions your customers would ask, then go over the answers with you on a call. You’ll see where you show up, where you don’t and who gets named instead.",
  },
  { q: "How long does it take?", a: "Expect months, not days. We suggest giving it at least three." },
  { q: "Do I have to sign a contract?", a: "No. We earn your business every month." },
  {
    q: "What do you need from me?",
    a: "Your main service, the towns you cover, access to your website and your approval before anything is posted. Photos and stories from real jobs help too.",
  },
];

export default function AiSearchVisibilityPage() {
  return (
    <>
      {[SERVICE_LD, faqLd(FAQS), VIDEO_LD].map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      ))}
      <Nav overlayMode="light-on-dark" />

      <main id="main" className="ais">
        {/* 1. Hero */}
        <header className="rcd-hero ais-hero" data-mode="civic-deep">
          <div className="rcd-hero-bg" style={{ opacity: 0.42 }}>
            <Image src="/assets/bg-data-results.webp" alt="" fill priority sizes="100vw" style={{ objectFit: "cover", objectPosition: "center" }} />
          </div>
          <div className="rcd-hero-grain" aria-hidden="true" />
          <Container>
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "AI Search Visibility" }]} />
            <div className="rcd-hero-inner ais-hero-inner">
              <div className="rcd-hero-copy">
                <p className="t-eyebrow rcd-hero-eyebrow">AI search agency in St. Louis</p>
                <h1 className="t-display-1 ais-h1">AI search optimization in St. Louis</h1>
                <p className="rcd-hero-tagline">When customers ask ChatGPT, be the answer.</p>
                <p className="rcd-hero-lede">
                  People are asking ChatGPT, Claude and Google’s AI who to hire. We help St. Louis businesses show up in
                  those answers, so the call comes to you instead of going across town.
                </p>
                <div className="rcd-hero-actions">
                  <Button href={AUDIT.href} size="lg" arrow>{AUDIT.label}</Button>
                  <BookCallLink context="ai-search-hero" className="btn btn-ghost btn-lg">
                    Prefer to talk? Pick a time
                  </BookCallLink>
                </div>
                <ProofStrip tone="dark" className="ais-proof" />
              </div>
            </div>
          </Container>
        </header>

        {/* 2. Video */}
        <CtaVideo
          id="video"
          mode="letterhead"
          title="How businesses get recommended by AI."
          line="What these tools look for, and how we get you there. Two and a half minutes."
          video={AI_SEARCH_VIDEO}
          cta={AUDIT}
        >
          <p>{FREE}</p>
          <details className="ais-script">
            <summary>
              Read the video <ChevronDown size={18} aria-hidden="true" />
            </summary>
            <div>
              {AI_SEARCH_VIDEO.script.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </details>
        </CtaVideo>

        {/* 3. Invisible */}
        <Section mode="working" id="why" ariaLabelledby="why-title">
          <Container>
            <CityHead id="why-title" title="If AI can’t find you, you’re invisible to the people who use it." />
            <div className="ais-why">
              <div className="fx-reveal">
                <p className="bl-p">
                  Google gives people a page of links to choose from. ChatGPT does the reading for them and names a few
                  businesses. If yours isn’t one of them, that customer may never know you were an option.
                </p>
                <p className="ais-stat">
                  <strong>45%</strong>{" "}
                  <span>of people used AI tools to find a local business in the past year, up from 6% the year before.</span>{" "}
                  <cite>(Source: BrightLocal, 2026)</cite>
                </p>
              </div>
              <div className="fx-reveal">
                <p className="bl-p">
                  And showing up once isn’t enough. People type whole paragraphs into these tools, with the job, the town
                  and what they’re worried about. Every one is its own search:
                </p>
                <PromptList
                  items={[
                    "Our water heater is 12 years old and leaking. Who near Kirkwood can tell us if we should fix it or replace it?",
                    "I need a family dentist in St. Charles who’s good with nervous kids and takes new patients.",
                    "Who does roof repair in Wentzville and will help with the insurance claim?",
                  ]}
                />
              </div>
            </div>
            <p className="bl-p bl-p--big ais-closing">Get ahead now, and it’s harder for your competitors to catch up.</p>
          </Container>
        </Section>

        {/* 4. Two things */}
        <Section mode="civic" id="what-ai-looks-for" ariaLabelledby="looks-title">
          <Container>
            <CityHead id="looks-title" title="What do AI tools look for? Two things." />
            <ol className="ais-two fx-stagger">
              <li>
                <h3><span>1.</span> A website set up right.</h3>
                <p>It should:</p>
                <CheckList
                  items={[
                    "Say exactly what you do and which towns you serve",
                    "Answer the questions your customers ask",
                    "Load fast, with clear headings on every page",
                    "Let AI tools read it",
                  ]}
                />
              </li>
              <li>
                <h3><span>2.</span> Your business everywhere else.</h3>
                <p>AI tools go to other websites for answers. You need to be there too:</p>
                <CheckList
                  items={[
                    "News articles and blog posts",
                    "Videos and podcasts",
                    "Reviews and social posts",
                    "Business listings that match your website",
                  ]}
                />
              </li>
            </ol>
            <p className="bl-p bl-p--big ais-closing">
              You can update your website all day. If AI can’t find you anywhere else, it won’t be enough. If a website is
              all your agency is working on, they’re falling behind.
            </p>
          </Container>
        </Section>

        {/* 5. Eight pieces of content */}
        <Section mode="letterhead" id="content" ariaLabelledby="content-title">
          <Container>
            <CityHead
              id="content-title"
              align="center"
              title="One question. Eight pieces of content. Every month."
              lede="We take one question your customers ask, like “Should I repair or replace my water heater?” We answer it eight ways, then send it out to hundreds of websites."
            />
            <PlacesWheel />
            <p className="ais-wheel-note">
              These are some of the places your content can go. The exact sites change from month to month, and national
              news sites are an add-on.
            </p>
            <TextTable
              className="ais-content-table"
              caption="What we make and where it goes"
              head={["What we make", "Where it goes"]}
              rows={CONTENT}
            />
            <p className="bl-p bl-p--big ais-closing ais-closing--center">
              That covers a lot more of the web than just another blog post. And nothing goes out until you approve it.
            </p>
          </Container>
        </Section>

        {/* 6. The free audit */}
        <Section mode="working" id="audit" ariaLabelledby="audit-title">
          <Container>
            <CityHead id="audit-title" title="See what AI says about your business." />
            <ol className="ais-steps fx-stagger">
              {AUDIT_STEPS.map((s, i) => (
                <li key={s.t}>
                  <span className="ais-step-n" aria-hidden="true">{i + 1}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>

            <figure className="ais-sample fx-reveal">
              <figcaption>
                <span className="ais-sample-tag">Example</span>
                <span>
                  <strong>Example question:</strong> “Who’s a good plumber in Kirkwood?”
                </span>
              </figcaption>
              <table>
                <caption className="sr-only">Sample AI audit with made-up company names</caption>
                <thead>
                  <tr>
                    <th scope="col">AI tool</th>
                    <th scope="col">Businesses it named</th>
                    <th scope="col">Your business</th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE.map((r) => (
                    <tr key={r.tool}>
                      <th scope="row">{r.tool}</th>
                      <td>{r.named}</td>
                      <td>
                        <span className="ais-named" data-named={r.you}>{r.you ? "Named" : "Not named"}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </figure>

            <div className="ais-cta">
              <Button href={AUDIT.href} size="lg" arrow>{AUDIT.label}</Button>
              <p>{FREE}</p>
            </div>
          </Container>
        </Section>

        {/* 7. What you get */}
        <Section mode="sunken" id="what-you-get" ariaLabelledby="get-title">
          <Container>
            <CityHead id="get-title" title="What you get" />
            <div className="ais-get">
              <div className="fx-reveal">
                <h3>In your first month</h3>
                <CheckList
                  items={[
                    "Your website checked, and anything blocking AI tools removed",
                    "Services, areas and hours that match on your website, Google, Bing, Apple Maps, Yelp and Facebook",
                    "Tracking for the visits, calls and forms your website brings in",
                    "Your customers’ questions asked in six AI tools and saved as your starting point",
                  ]}
                />
              </div>
              <div className="fx-reveal">
                <h3>Every month</h3>
                <CheckList
                  items={[
                    "One customer question answered in eight types of content",
                    "One new or rewritten page on your website",
                    "Missing answers added to the pages you already have",
                    "The same questions asked again in ChatGPT, Google AI Overviews, Claude, Perplexity, Gemini and Grok",
                    "A plain-English report on what changed",
                  ]}
                />
              </div>
            </div>
            <p className="bl-p ais-closing">
              <strong>Want to go bigger?</strong> Add more questions, services or towns.
            </p>
          </Container>
        </Section>

        {/* 8. Google and AI */}
        <Section mode="letterhead" pad="tight" id="google-and-ai" ariaLabelledby="together-title">
          <Container>
            <div className="ais-together fx-reveal">
              <h2 id="together-title" className="t-h2 city-title">Google and AI work better together.</h2>
              <div>
                <p className="bl-p">
                  SEO helps your website show up higher on Google. AI search puts your business on more of the websites AI
                  tools read. Start with one or run both.
                </p>
                <p className="bl-p ais-links">
                  <ArrowLink href="/local-seo-optimization">Local SEO in St. Louis</ArrowLink>
                  <ArrowLink href="/marketing-agency-chesterfield-mo">Marketing agency in Chesterfield</ArrowLink>
                </p>
                <p className="bl-p ais-links">
                  <Link href="/notes/ai-search-optimization-local-business" className="bl-link">
                    Search is changing. See what that means for your business.
                  </Link>
                </p>
              </div>
            </div>
          </Container>
        </Section>

        {/* 9. Reviews: the same 11 as the home page */}
        <Section mode="civic-deep" id="reviews" className="ais-reviews" ariaLabelledby="reviews-title">
          <Container>
            <CityHead id="reviews-title" title="What our clients say" />
            <ReviewsCarousel tone="dark" reviews={ALL_REVIEWS} />
          </Container>
        </Section>

        {/* 10. FAQ */}
        <Section mode="working" id="faq" ariaLabelledby="faq-title">
          <Container>
            <CityHead id="faq-title" align="center" title="Questions we hear a lot" />
            <Faq items={FAQS} />
          </Container>
        </Section>

        {/* 11. Closing form */}
        <Section mode="letterhead" id="ai-audit" className="ais-form-section" ariaLabelledby="ai-audit-title">
          <Container>
            <div className="ais-form-grid">
              <div className="ais-form-copy fx-reveal">
                <h2 id="ai-audit-title" className="t-h2 city-title">Does ChatGPT recommend you? Let’s find out.</h2>
                <p className="bl-p">Tell us what you do and where. We’ll check the AI tools and set up a call to go over it.</p>
              </div>
              <div className="city-options-form fx-reveal">
                <ContactForm
                  variant="ai-audit"
                  afterSubmit={
                    <>
                      <span className="ais-form-line">{FREE}</span>
                      <span className="ais-form-line">
                        Prefer to talk? <CallLink context="ai-audit-form" numberPrefix="Call " icon={false} />.
                      </span>
                    </>
                  }
                />
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <MobileStickyCta href={AUDIT.href} label={AUDIT.label} hideNearId="ai-audit" />
      <Footer />
      <ScrollReveal />
    </>
  );
}
