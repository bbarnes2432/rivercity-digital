import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import "./styles/home.css";
import Nav from "./_components/Nav";
import Footer from "./_components/Footer";
import Button from "./_components/Button";
import CallLink from "./_components/CallLink";
import Faq, { faqLd } from "./_components/Faq";
import { HOME_FAQS } from "./faq/_data";
import ContactForm from "./_components/contact-form";
import ReviewsCarousel from "./_components/reviews/ReviewsCarousel";
import ScrollReveal from "./_components/ScrollReveal";
import MobileStickyCta from "./_components/MobileStickyCta";
import InViewVideo from "./_components/InViewVideo";
import { ldJson } from "./_components/st-charles/towns";
import { ALL_REVIEWS } from "@/lib/all-reviews";
import { getGoogleReviews } from "@/lib/google-reviews";
import { FOUR_THINGS_VIDEO, videoLd } from "@/lib/videos";
import { pageMeta } from "@/lib/share-meta";

/* Homepage. Copy, section order and title are Brandon's Dec 30 2026 build
 * document (parts 2 and 3), verbatim; sections it doesn't list were removed.
 * The title a visitor sees can still be overridden by Frank's settings file:
 * see "Autopilot SEO install code" in AGENTS.md. */

export const metadata: Metadata = pageMeta({
  title: "St. Louis Marketing Agency | SEO, AI Search & Websites | River City Digital",
  description:
    "Family-owned St. Louis marketing agency for SEO, AI search, Google and Meta ads, and custom websites. No contracts. See your options.",
  path: "/",
});

const FAQ_LD = faqLd(HOME_FAQS);
const VIDEO_LD = videoLd(FOUR_THINGS_VIDEO, {
  name: "How customers find you and choose you",
  description: "Four things working together: your website, SEO and AI search, ads, and AI that answers.",
  path: "/",
});

const JOURNEY = [
  "They see your ad while they’re scrolling Facebook.",
  "They ask ChatGPT who’s good near them.",
  "They read your reviews on Google.",
  "They open your website to make up their mind.",
  "They send a message at 9 pm and wait to see who answers.",
];

const SERVICES = [
  {
    title: "SEO and AI search",
    desc: "Show up on Google and the map, and give tools like ChatGPT more reasons to recommend you. We work on your website, your content, your reviews and what the rest of the web says about you.",
    links: [
      { href: "/local-seo-optimization", label: "Local SEO" },
      { href: "/ai-search-visibility", label: "AI search" },
    ],
    img: "/assets/card-local-seo.webp",
    alt: "A map pin over a miniature St. Louis skyline",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: "Google and Meta ads",
    desc: "Need calls sooner? Ads put you in front of people right away. We send them to pages built to get the call, and we keep improving what’s working.",
    links: [{ href: "/digital-marketing", label: "See how ads work" }],
    img: "/assets/card-digital-marketing.webp",
    alt: "A phone showing a social media ad",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
  {
    title: "Custom websites",
    desc: "This is where everything else leads. We design yours from scratch around your business, with no templates, and it’s yours to keep.",
    links: [{ href: "/website-design", label: "See website design" }],
    img: "/assets/card-website-design.webp",
    alt: "Two monitors showing a website layout in navy and teal blocks",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <line x1="8" x2="16" y1="21" y2="21" />
        <line x1="12" x2="12" y1="17" y2="21" />
      </svg>
    ),
  },
  {
    title: "AI and automation",
    desc: "Answer calls, chats and forms when you can’t, even at 9 pm on a Sunday. Follow up with leads before they go cold, and get some of your day back.",
    links: [{ href: "#contact", label: "Ask us about it" }],
    img: "/assets/portrait-local-professional.webp",
    alt: "A business owner at a table with his laptop",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v2" />
        <path d="M9 13v2" />
      </svg>
    ),
  },
];

const WHY = [
  { t: "You talk to the people doing the work.", d: "The same small team, from your first call on." },
  { t: "You can see all of it.", d: "Your rankings, your leads and the work we’re doing, in your own dashboard." },
  { t: "We talk every two weeks.", d: "What we did, what changed and what’s next, in plain English." },
];

const COMPARISON = [
  { row: "Who you talk to", without: "A new account manager every few months", with: "The people doing the work" },
  { row: "The plan", without: "A package off a shelf", with: "Built around what you need" },
  { row: "SEO", without: "Google only", with: "Google and AI search together" },
  { row: "Ads", without: "Clicks sent to your home page", with: "Clicks sent to a page built to get the call" },
  { row: "Website", without: "A template", with: "Custom, and yours to keep" },
  { row: "Results", without: "A monthly PDF", with: "Your own dashboard, plus a call every two weeks" },
  { row: "Commitment", without: "A long contract", with: "No contract" },
];

const PROCESS = [
  {
    title: "We talk",
    desc: "Tell us what’s going on and what you want more of.",
    img: "/assets/process-discovery.webp",
    alt: "Two people talking across a coffee table",
  },
  {
    title: "You see your options",
    desc: "What we’d do first, what it costs and why.",
    img: "/assets/process-strategy.webp",
    alt: "A desk with a plan laid out in sticky notes",
  },
  {
    title: "We get to work",
    desc: "SEO starts with what’s holding you back. New websites usually launch in two to three weeks.",
    img: "/assets/process-build-launch.webp",
    alt: "Hands on a laptop showing a website layout",
  },
  {
    title: "We keep going",
    desc: "We track what’s bringing in calls and do more of it.",
    img: "/assets/process-grow.webp",
    alt: "Customers walking into a storefront in the evening sun",
  },
];

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const Check = () => (
  <svg className="check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

// Last-resort figure for the rating when the Places API isn't configured or is
// unreachable; the live rating replaces it otherwise.
const FALLBACK_RATING = "5.0";

export default async function HomePage() {
  const live = await getGoogleReviews();
  const rating = live ? live.rating.toFixed(1) : FALLBACK_RATING;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(FAQ_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(VIDEO_LD) }} />

      <Nav overlayMode="light-on-dark" />

      <main id="main">
        {/* ============ 1. HERO ============ */}
        <header className="rcd-home-hero">
          <div className="rcd-home-hero-bg">
            <Image
              src="/assets/hero-the-lou.webp"
              alt="City skyline at dusk"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
          </div>
          <div className="rcd-home-hero-scrim" aria-hidden="true" />
          <div className="rcd-home-hero-inner">
            <div className="rcd-home-hero-copy">
              <p className="rcd-home-hero-line fx-blur-in">Be the business they find. The one they choose.</p>
              <h1 className="rcd-home-hero-h1 fx-blur-in">
                St. Louis marketing agency for SEO, AI search, ads and websites.
              </h1>
              <p className="rcd-home-hero-lede fx-blur-in">
                Your next customer is on Google, scrolling Facebook or asking ChatGPT who to call. We help them find you,
                trust you and get an answer fast. One family-owned team handles all of it.
              </p>
              <div className="rcd-home-hero-cta fx-blur-in">
                <Button href="#contact" size="lg" arrow className="fx-shine">Show me my options</Button>
                <Button href="#services" size="lg" variant="ghost">See what we do</Button>
              </div>
              <p className="rcd-home-hero-note fx-blur-in">No contracts · Same-day reply</p>
              <div className="rcd-home-hero-chips fx-blur-in">
                <span className="chip">
                  <svg className="star" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  {rating} on Google
                </span>
                <span className="chip">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                  Family-owned
                </span>
                <span className="chip">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  No contracts
                </span>
                <span className="chip">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Clients in 5+ states
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* ============ 2. HOW CUSTOMERS FIND YOU ============ */}
        <section className="rcd-stl-break rcd-journey" aria-labelledby="journey-title">
          <div className="container">
            <div className="rcd-stl-break-inner fx-reveal">
              <h2 id="journey-title">Customers don’t just Google you anymore.</h2>
              <p>They might come across you five times before they call:</p>
            </div>
            <ol className="rcd-journey-steps fx-stagger">
              {JOURNEY.map((t, i) => (
                <li key={t}>
                  <span className="n" aria-hidden="true">{i + 1}</span>
                  <p>{t}</p>
                </li>
              ))}
            </ol>
            <p className="rcd-journey-close fx-reveal">
              Miss one, and the job can go to somebody else. We work on all five.
            </p>
          </div>
        </section>

        {/* ============ 3. SERVICES ============ */}
        <section id="services" className="rcd-home-sec light tex-grain">
          <div className="container">
            <div className="rcd-home-sec-head fx-reveal">
              <h2>Four ways we help you grow.</h2>
              <p>Start with the one you need most. Add the rest when you’re ready.</p>
            </div>
            <div className="rcd-svc-grid rcd-svc-grid--image fx-stagger">
              {SERVICES.map((s) => (
                <article key={s.title} className="rcd-svc-card">
                  <div className="rcd-svc-card-img">
                    <Image
                      src={s.img}
                      alt={s.alt}
                      width={640}
                      height={400}
                      sizes="(max-width: 540px) 100vw, (max-width: 1100px) 50vw, 25vw"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div className="rcd-svc-card-inner">
                    <span className="rcd-svc-card-ico">{s.icon}</span>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                    <div className="rcd-svc-card-links">
                      {s.links.map((l) =>
                        l.href.startsWith("#") ? (
                          <a key={l.href} href={l.href}>{l.label}<Arrow /></a>
                        ) : (
                          <Link key={l.href} href={l.href}>{l.label}<Arrow /></Link>
                        ),
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 4. VIDEO ============ */}
        <section id="video" className="rcd-home-sec light bg-white">
          <div className="container">
            <div className="rcd-home-sec-head fx-reveal">
              <div className="label">Watch · 2 Min</div>
              <h2>How customers find you and choose you</h2>
              <p>Four things working together: your website, SEO and AI search, ads, and AI that answers.</p>
            </div>
          </div>
          <div className="rcd-hook-video-wrap rcd-hook-video-wrap--wide">
            <InViewVideo
              src={FOUR_THINGS_VIDEO.src}
              poster={FOUR_THINGS_VIDEO.poster}
              captions={FOUR_THINGS_VIDEO.captions}
              label="How customers find you and choose you"
              className="rcd-hook-video--feature"
            />
          </div>
          <div className="rcd-home-video-cta">
            <Button href="#contact" size="lg" arrow className="fx-shine">Show me my options</Button>
          </div>
        </section>

        {/* ============ 5. WHY US ============ */}
        <section className="rcd-home-sec dark bg-deeper">
          <div className="rcd-why-grid fx-reveal">
            <div className="rcd-why-copy fx-reveal">
              <h2>You should know what you’re paying for.</h2>
              <p>
                We’ve watched too many good businesses sign with a big agency, get passed from one account manager to the
                next, and pay every month without knowing what they got. We started River City Digital to do the
                opposite.
              </p>
            </div>
            <div className="rcd-why-stack fx-stagger">
              {WHY.map((w) => (
                <div key={w.t} className="rcd-why-tile fx-reveal">
                  <h3>{w.t}</h3>
                  <p>{w.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 6. NUMBERS ============ */}
        <section className="rcd-home-sec light tex-grain" style={{ paddingTop: 80, paddingBottom: 80 }}>
          <div className="rcd-stats-grid rcd-stats-grid--4 fx-stagger">
            <div className="rcd-stat-cell fx-reveal">
              <div className="num">{rating}</div>
              <span className="rule" />
              <div className="lbl">Google rating</div>
            </div>
            <div className="rcd-stat-cell fx-reveal">
              <div className="num">5+</div>
              <span className="rule" />
              <div className="lbl">States with clients</div>
            </div>
            <div className="rcd-stat-cell fx-reveal">
              <div className="num num--words">Every 2 weeks</div>
              <span className="rule" />
              <div className="lbl">We go over your results</div>
            </div>
            <div className="rcd-stat-cell fx-reveal">
              <div className="num">0</div>
              <span className="rule" />
              <div className="lbl">Contracts</div>
            </div>
          </div>
        </section>

        {/* ============ 7. COMPARISON ============ */}
        <section className="rcd-home-sec dark bg-deeper">
          <div className="container">
            <div className="rcd-home-sec-head fx-reveal">
              <h2>River City Digital vs. the big agencies</h2>
            </div>
            <div className="rcd-cmp-wrap fx-reveal">
              <div className="rcd-cmp" role="table" aria-label="River City Digital compared with big agencies">
                <div className="rcd-cmp-row head" role="row">
                  <div className="rcd-cmp-cell" role="columnheader"><span className="sr-only">What to compare</span></div>
                  <div className="rcd-cmp-cell without" role="columnheader">Big agencies</div>
                  <div className="rcd-cmp-cell with" role="columnheader">River City Digital</div>
                </div>
                {COMPARISON.map((c) => (
                  <div key={c.row} className="rcd-cmp-row" role="row">
                    <div className="rcd-cmp-cell label" role="rowheader">{c.row}</div>
                    <div className="rcd-cmp-cell without" role="cell">{c.without}</div>
                    <div className="rcd-cmp-cell with" role="cell">
                      <Check />
                      <span>{c.with}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ 8. PROCESS ============ */}
        <section className="rcd-home-sec light">
          <div className="container">
            <div className="rcd-home-sec-head fx-reveal">
              <h2>How it works</h2>
            </div>
            <div className="rcd-process fx-stagger">
              {PROCESS.map((p, i) => (
                <article key={p.title} className="rcd-process-card fx-reveal">
                  <div className="rcd-process-card-img">
                    <Image
                      src={p.img}
                      alt={p.alt}
                      width={480}
                      height={320}
                      sizes="(max-width: 1100px) 50vw, 25vw"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div className="rcd-process-card-body">
                    <div className="rcd-process-num">Step {i + 1}</div>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 9. REVIEWS ============ */}
        <section id="testimonials" className="rcd-home-sec dark bg-deeper">
          <div className="container">
            <div className="rcd-home-sec-head fx-reveal">
              <h2>What our clients say</h2>
            </div>
            <div className="rcd-home-reviews fx-reveal">
              <ReviewsCarousel tone="dark" reviews={ALL_REVIEWS} />
            </div>
          </div>
        </section>

        {/* ============ 10. WHERE WE WORK ============ */}
        <section className="rcd-home-sec light bg-white rcd-home-where" aria-labelledby="where-title">
          <div className="container">
            <div className="rcd-home-sec-head fx-reveal">
              <h2 id="where-title">Where we work</h2>
              <p>We’re based in St. Louis and work with businesses across the St. Louis area and in 5+ states.</p>
              <p className="rcd-home-where-links">
                <Link href="/marketing-agency-chesterfield-mo">
                  Marketing agency in Chesterfield <span aria-hidden="true">→</span>
                </Link>
                <Link href="/marketing-agency-st-charles-mo">
                  Marketing agency in St. Charles <span aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* ============ 11. FAQ ============ */}
        <section id="faq" className="rcd-home-sec light tex-grain">
          <div className="container">
            <div className="rcd-home-sec-head fx-reveal">
              <h2>Questions we hear a lot</h2>
            </div>
            <div className="rcd-home-faq-wrap fx-reveal">
              <Faq items={HOME_FAQS} />
              <p className="rcd-home-faq-all">
                <Link href="/faq">See all FAQs <span aria-hidden="true">&rarr;</span></Link>
              </p>
            </div>
          </div>
        </section>

        {/* ============ 12. CLOSING + FORM ============ */}
        <section id="contact" className="rcd-home-sec bg-cream rcd-home-contact tex-grain">
          <div className="rcd-home-contact-grid fx-reveal">
            <div>
              <h2>Let’s find out what’s costing you calls.</h2>
              <p className="rcd-home-contact-lede">
                Tell us a little about your business. We’ll look at how customers find you today and show you your
                options.
              </p>
            </div>
            <ContactForm
              variant="home"
              afterSubmit={
                <>
                  Or call <CallLink context="home-form" icon={false} />. We usually reply the same day.
                </>
              }
            />
          </div>
        </section>
      </main>

      <Footer />
      <ScrollReveal />
      <MobileStickyCta href="#contact" label="Show me my options" hideNearId="contact" />
    </>
  );
}
