import type { Metadata } from "next";
import Link from "next/link";
import { Lora, Poppins } from "next/font/google";
import "./styles/home-v2.css";
import { getGoogleReviews } from "@/lib/google-reviews";
import CallLink from "./_components/CallLink";
import BookCallLink from "./_components/BookCallLink";
import HomeHeader from "./_components/home-v2/HomeHeader";
import InkCanvas from "./_components/home-v2/InkCanvas";
import WorkShowcase from "./_components/home-v2/WorkShowcase";
import ReviewRows from "./_components/home-v2/ReviewRows";
import RiverThread from "./_components/home-v2/RiverThread";
import { SERVICES, STEPS } from "./_components/home-v2/data";

/* New homepage (Trello FRefQ7Ze), built from Brandon's homepage direction
 * canvas with his Dec 1 hero direction. Preview only until he signs off. */

const lora = Lora({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], display: "swap", variable: "--font-lora" });
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], display: "swap", variable: "--font-poppins" });

export const metadata: Metadata = {
  // Exactly as specified on Trello HOzUi2fG.
  title: { absolute: "Website Design, SEO & AI Search Agency | River City Digital" },
  description:
    "Custom websites, SEO and AI search from a family-owned marketing agency. Get found on Google, Google Maps and ChatGPT.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "River City Digital — Found. Chosen. Never passed around.",
    description: "Custom websites, SEO and AI search from a family-owned marketing agency.",
    url: "/",
    type: "website",
  },
};

const FALLBACK_RATING = "5.0";

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7" /><path d="M8 7h9v9" />
  </svg>
);

/* Panel illustrations. Each is labeled where it shows a made-up business. */
function WebsitesArt() {
  return (
    <div className="rh-art rh-art--browser">
      <div className="rh-browser-bar" aria-hidden="true"><i /><i /><i /></div>
      <div className="rh-browser-view">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="rh-cyc rh-cyc--1" src="/assets/portfolio-seth-anthony.webp" alt="Seth Anthony website" loading="lazy" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="rh-cyc rh-cyc--2" src="/assets/portfolio-lindas-cheesecakes.webp" alt="Linda’s Specialty Cheesecakes website" loading="lazy" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="rh-cyc rh-cyc--3" src="/assets/portfolio-wellness-collective.webp" alt="The Wellness Collective website" loading="lazy" />
      </div>
    </div>
  );
}

function LocalArt() {
  return (
    <div className="rh-art rh-art--paper" aria-hidden="true">
      <div className="rh-art-label">Google</div>
      <div className="rh-search">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5D6B80" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
        <span className="rh-type">roofer near me open now</span>
      </div>
      <div className="rh-maps rh-in rh-in--1">
        <div className="rh-maps-map"><i className="rh-maps-pin" /></div>
        <div className="rh-maps-row rh-maps-row--top"><b>Your Business</b><span>★★★★★ · Roofing · Open now</span><em>Call</em></div>
        <div className="rh-maps-row"><b>Another Roofer</b><span>★★★★☆ · Roofing</span></div>
      </div>
      <div className="rh-art-note">Illustration</div>
    </div>
  );
}

function AiArt() {
  return (
    <div className="rh-art rh-art--paper" aria-hidden="true">
      <div className="rh-art-label">ChatGPT</div>
      <div className="rh-chat-ask rh-ask">Who’s a family-owned roofer near me with good reviews?</div>
      <div className="rh-chat-think"><i /><i /><i /></div>
      <div className="rh-chat-ans rh-ans"><b>Your Business</b> is a family-owned roofer with strong reviews. The owner answers the phone.<small>Source · yourbusiness.com</small></div>
      <div className="rh-art-note">Illustration</div>
    </div>
  );
}

function AdsArt() {
  return (
    <div className="rh-art rh-art--navy" aria-hidden="true">
      <div className="rh-bars"><i /><i /><i /><i /><i /><i /></div>
      <div className="rh-adcard"><small><b>Sponsored</b> · yourbusiness.com</small>Same-day service. Book online.</div>
      <div className="rh-toasts">
        <div className="rh-toast rh-toast--1"><span className="rh-toast-dot">☎</span><span><b>Incoming call</b> · from Google Ads</span></div>
        <div className="rh-toast rh-toast--2"><span className="rh-toast-dot">✓</span><span><b>Quote request</b> · from Facebook</span></div>
        <div className="rh-toast rh-toast--3"><span className="rh-toast-dot">✓</span><span><b>Booked online</b> · from Instagram</span></div>
      </div>
      <div className="rh-art-note">Illustration</div>
    </div>
  );
}

const ART = [WebsitesArt, LocalArt, AiArt, AdsArt];

export default async function HomePage() {
  const reviews = await getGoogleReviews();
  const rating = reviews ? reviews.rating.toFixed(1) : FALLBACK_RATING;

  return (
    <div className={`rh ${lora.variable} ${poppins.variable}`}>
      <RiverThread />
      <HomeHeader />

      <main id="main">
        {/* ============ HERO ============ */}
        <section className="rh-hero" aria-labelledby="rh-hero-title">
          <InkCanvas />
          <div className="rh-hero-grain" aria-hidden="true" />
          <div className="rh-hero-inner">
            <div className="rh-hero-top">
              <p className="rh-hero-kicker">A family-owned marketing agency</p>
              <p className="rh-hero-mono">Websites <i>/</i> SEO &amp; AI search <i>/</i> Ads <i>/</i> Social</p>
            </div>
            <h1 id="rh-hero-title" className="rh-hero-title">
              <span className="rh-hero-l1">Found. Chosen.</span>
              <span className="rh-hero-l2">Never passed around<em>.</em></span>
            </h1>
            <div className="rh-hero-foot">
              <p className="rh-hero-lede">
                We help small businesses get found on Google and AI search, win the customer with a website that works,
                and stay top of mind with ads and social. One family-owned team, and you work directly with the people
                doing the work.
              </p>
              <div className="rh-hero-actions" data-thread="0.5,1.3">
                <BookCallLink context="home-hero" className="rh-cta">
                  <span>Book a free call</span>
                  <span className="rh-cta-box"><Arrow /></span>
                </BookCallLink>
                <a className="rh-hero-work" href="#work">
                  <span className="rh-hero-work-ring" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14" /><path d="m6 13 6 6 6-6" /></svg>
                  </span>
                  See our work
                </a>
              </div>
            </div>
            <p className="rh-hero-proof">
              <span><b>{rating}</b> on Google</span>
              <span>Family-owned</span>
              <span>Clients in 5+ states</span>
            </p>
          </div>
        </section>

        {/* ============ SERVICES ============ */}
        <section id="services" className="rh-sec rh-light rh-services" data-tone="light" aria-labelledby="rh-services-title">
          <svg className="rh-edge rh-edge--top" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0 H1440 V46 C1400 40 1260 70 1060 112 C860 150 640 58 420 22 S120 40 0 72 Z" fill="#0C1628" />
            <path d="M1440 46 C1400 40 1260 70 1060 112 C860 150 640 58 420 22 S120 40 0 72" fill="none" stroke="#3A9FAB" strokeWidth="2" />
          </svg>
          <div className="rh-wrap">
            <div className="rh-sec-head">
              <div>
                <h2 id="rh-services-title" className="rh-h2">One team for everything<span>that gets you found.</span></h2>
              </div>
              <p className="rh-sec-lede">Pick one service or the whole plan. Every panel opens its full page.</p>
            </div>
            <div className="rh-panels">
              {SERVICES.map((s, i) => {
                const Art = ART[i];
                return (
                  <article key={s.href} className="rh-panel">
                    <Art />
                    <div className="rh-panel-body">
                      <h3><Link href={s.href}>{s.title}</Link></h3>
                      <p>{s.desc}</p>
                      <p className="rh-panel-tags">{s.tags.join(" · ")}</p>
                      <span className="rh-panel-go" aria-hidden="true">Explore {s.title.replace(/^(Website|Local|Digital)/, (w) => w.toLowerCase())} →</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
          <div className="rh-thread-pt" data-thread="0.975,0.1" aria-hidden="true" />
          <div className="rh-thread-pt" data-thread="0.975,0.97" aria-hidden="true" />
        </section>

        {/* ============ WORK ============ */}
        <section id="work" className="rh-work" aria-label="Our work">
          <svg className="rh-edge" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 72 C200 22 420 22 640 58 S1060 112 1260 70 S1400 40 1440 46 V120 H0 Z" fill="#14233D" />
            <path d="M0 72 C200 22 420 22 640 58 S1060 112 1260 70 S1400 40 1440 46" fill="none" stroke="#3A9FAB" strokeWidth="2" />
          </svg>
          <div className="rh-thread-pt" data-thread="0.975,0.02" aria-hidden="true" />
          <WorkShowcase />
          <svg className="rh-edge rh-edge--paper" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0 H1440 V62 C1240 102 1020 106 800 68 S380 18 180 54 S40 78 0 72 Z" fill="#14233D" />
            <path d="M0 72 C40 78 180 54 180 54 S580 18 800 68 S1240 102 1440 62" fill="none" stroke="#3A9FAB" strokeWidth="2" />
          </svg>
        </section>

        {/* ============ HOW WE WORK ============ */}
        <section id="how" className="rh-sec rh-light rh-how" data-tone="light" aria-labelledby="rh-how-title">
          <div className="rh-wrap rh-how-grid">
            <div className="rh-how-copy">
              <h2 id="rh-how-title" className="rh-h2">No handoffs.<span>No guessing.</span></h2>
              <p className="rh-sec-lede">
                You’ll always know what we’re working on, why it matters, and what happens next. We agree on the plan
                before the work begins.
              </p>
              <Link href="/about" className="rh-ghost rh-ghost--dark">About us <span aria-hidden="true">→</span></Link>
            </div>
            <ol className="rh-steps">
              <li className="rh-thread-mark rh-thread-mark--far" data-thread="0,0" aria-hidden="true" />
              <li className="rh-thread-mark rh-thread-mark--in" data-thread="0,0" aria-hidden="true" />
              <li className="rh-thread-mark rh-thread-mark--near" data-thread="0,0" aria-hidden="true" />
              {STEPS.map((s) => (
                <li key={s.n} className="rh-step">
                  <span className="rh-step-dot" data-thread="0.5,0.5" data-thread-dot aria-hidden="true">{s.n}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
              <li className="rh-thread-mark rh-thread-mark--out" data-thread="0,0" aria-hidden="true" />
            </ol>
          </div>
          <svg className="rh-edge rh-edge--bottom" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 70 C200 30 420 110 680 80 S1180 20 1440 60 V120 H0 Z" fill="#0E1A2E" />
            <path d="M0 70 C200 30 420 110 680 80 S1180 20 1440 60" fill="none" stroke="#3A9FAB" strokeWidth="2" />
          </svg>
        </section>

        {/* ============ REVIEWS ============ */}
        <section className="rh-reviews" aria-labelledby="rh-reviews-title">
          <div className="rh-wrap rh-sec-head">
            <div>
              <h2 id="rh-reviews-title" className="rh-h2">What clients say.<span>Straight from Google.</span></h2>
            </div>
            <a className="rh-rating" href={reviews?.profileUrl ?? "https://www.google.com/maps/place/River+City+Digital+Co./"} target="_blank" rel="noopener noreferrer">
              <svg width="30" height="30" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" /><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" /><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" /><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" /></svg>
              <span>
                <b>{rating} <span className="rh-rating-stars" aria-hidden="true">★★★★★</span></b>
                <small>{reviews ? `${reviews.count} reviews on Google` : "Read our reviews on Google"}</small>
              </span>
            </a>
          </div>
          <ReviewRows />
          <p className="rh-wrap rh-reviews-note">Excerpts from our Google reviews, word for word.</p>
        </section>

        {/* ============ FINAL CTA ============ */}
        <section id="contact" className="rh-final" aria-labelledby="rh-final-title">
          <svg className="rh-final-lines" viewBox="0 0 1440 520" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-20 380 C220 320 380 460 640 420 S1060 280 1460 340" />
            <path d="M-20 430 C260 380 420 500 700 470 S1100 330 1460 400" />
            <path d="M-20 480 C300 440 460 540 760 520 S1140 390 1460 460" />
          </svg>
          <div className="rh-wrap rh-final-inner">
            <h2 id="rh-final-title" className="rh-h2 rh-h2--xl">Ready to be the one they find?<span>Start with a free call.</span></h2>
            <p className="rh-final-lede">15 minutes. No pressure, no pitch. Just a real conversation about your business.</p>
            <div className="rh-final-actions">
              <BookCallLink context="home-final" className="rh-cta">
                <span>Book a free call</span>
                <span className="rh-cta-box"><Arrow /></span>
              </BookCallLink>
              <CallLink context="home-final" className="rh-ghost" numberPrefix="Call " icon={false} />
            </div>
            <p className="rh-final-more">
              Rather write? <Link href="/contact">Send us a message</Link>
              <span aria-hidden="true"> · </span>
              <Link href="/service-areas">See our service areas →</Link>
            </p>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="rh-footer">
        <div className="rh-wrap rh-footer-grid">
          <div className="rh-footer-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-white.svg" alt="River City Digital" width={200} height={32} />
            <p className="rh-footer-line">Found. Chosen. Never passed around.</p>
            <p>Family-owned marketing agency. You work directly with the people doing the work.</p>
          </div>
          <nav className="rh-footer-col" aria-label="Services">
            <b>Services</b>
            {SERVICES.map((s) => <Link key={s.href} href={s.href}>{s.title}</Link>)}
          </nav>
          <nav className="rh-footer-col" aria-label="Company">
            <b>Company</b>
            <Link href="/about">About</Link>
            <Link href="/work">Work</Link>
            <Link href="/notes">Field notes</Link>
            <Link href="/service-areas">Service areas</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div className="rh-footer-col">
            <b>Talk to us</b>
            <CallLink context="home-footer" icon={false} />
            <a href="mailto:hello@rivercitydigitalco.com">hello@rivercitydigitalco.com</a>
            <BookCallLink context="home-footer">Book a free call</BookCallLink>
          </div>
        </div>
        <div className="rh-wrap rh-footer-bottom">
          <span>© {new Date().getFullYear()} River City Digital Co.</span>
          <span><Link href="/privacy-policy">Privacy</Link><Link href="/terms-of-use">Terms</Link></span>
        </div>
      </footer>
    </div>
  );
}
