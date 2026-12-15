import type { Metadata } from "next";
import Image from "next/image";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import Section from "../_components/Section";
import Container from "../_components/Container";
import SectionHeader from "../_components/SectionHeader";
import Button from "../_components/Button";
import Breadcrumbs from "../_components/Breadcrumbs";
import ScrollReveal from "../_components/ScrollReveal";
import InlineContactSection from "../_components/InlineContactSection";
import MobileStickyCta from "../_components/MobileStickyCta";
import ReviewsCarousel from "../_components/reviews/ReviewsCarousel";

export const metadata: Metadata = {
  title: { absolute: "About River City Digital | Family-Owned Marketing Agency" },
  description:
    "Learn how River City Digital Co. delivers personalized digital marketing, website design, and SEO solutions for local businesses. Find out what sets the team apart today!",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — River City Digital",
    description: "A family-owned marketing agency. The same person who picks up the phone is the one writing your schema.",
    url: "/about",
  },
};

/* Copy is Trello bnHS8I26 verbatim. No personal names on this page. */
const LETTER = [
  "I’ve spent nearly two decades in sales, and I’ve watched a lot of business owners get let down by their marketing. They talk to someone great on the first call, sign on, and then never hear from that person again. Their questions go into a ticket queue, the reports don’t make sense, and they’re left wondering what they’re actually paying for.",
  "I started River City Digital to do the exact opposite.",
  "We’re intentionally small: a family-owned team and a few trusted partners. You talk to the people doing the work, from the first call to launch and long after. We build every website from scratch, we tell you the truth about what’s working, and you own everything we build. Once your marketing is running, we meet with you every two weeks to go over the results and what’s next. And there are no contracts. You stay because it’s working.",
  "We’re business owners too. We know what it’s like to watch every dollar and wonder if your marketing is paying off. So whether it’s your website, your search rankings, your ads, or the systems behind your business, we look at all of it through one lens: what actually helps your business grow.",
  "My faith is at the center of all of it. My mission is simple: show people what business looks like when it’s done the right way.",
  "Thanks for being here. I’d love to hear about your business.",
];

const SAY = [
  "You know you made it when you’re the answer other people give.",
  "Be delusional enough to believe you can. Be disciplined enough to prove it.",
  "You didn’t come this far to only come this far.",
  "Keep pushing!",
  "I do it anyways.",
];

const STEAL: [string, string][] = [
  ["Volume negates luck.", "Alex Hormozi"],
  ["One of life’s hardest decisions is giving up the sure thing for the best thing.", "Alex Hormozi"],
  ["Your brand is what other people say about you when you’re not in the room.", "attributed to Jeff Bezos"],
  ["The plans of the diligent lead to profit as surely as haste leads to poverty.", "Proverbs 21:5"],
  ["Whoever walks in integrity walks securely, but whoever takes crooked paths will be found out.", "Proverbs 10:9"],
];

export default function AboutPage() {
  return (
    <>
      <Nav overlayMode="light-on-dark" />

      <main id="main">
        {/* Hero — pop-art Arch as the dark-overlaid background */}
        <header className="rcd-hero fx-parallax-hero" data-mode="civic-deep" data-mood="quiet">
          <div className="rcd-hero-bg">
            <Image
              src="/assets/hero-pop-arch.webp"
              alt="A bold pop-art illustration of a city skyline at sunset"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
          </div>
          <div className="rcd-hero-grain" aria-hidden="true" />

          <Container>
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
            <div className="rcd-hero-inner" style={{ marginTop: 32 }}>
              <div className="rcd-hero-copy">
                <p className="t-eyebrow rcd-hero-eyebrow fx-blur-in">About River City Digital</p>
                <h1 className="t-display-1 fx-blur-in">A small team with a big why.</h1>
                <p className="rcd-hero-tagline fx-blur-in">Family-owned. No contracts. No handoffs.</p>
                <div className="rcd-hero-actions fx-blur-in">
                  <Button href="/contact" size="lg" arrow className="fx-shine">Show me my options</Button>
                  <Button href="/work" size="lg" variant="ghost">See the work</Button>
                </div>
              </div>
            </div>
          </Container>
        </header>

        {/* Letter from the owner */}
        <Section mode="letterhead" className="tex-rules">
          <Container>
            <div className="rcd-about-letter fx-reveal" style={{ maxWidth: 720, margin: "0 auto" }}>
              <p className="rcd-about-letter-meta">FAMILY-OWNED · 04.2026</p>
              <h2 className="t-h2" style={{ marginBottom: 32 }}>A letter from the owner.</h2>
              {LETTER.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
              <div className="rcd-about-letter-sign">
                <strong>— Founder, River City Digital Co.</strong>
              </div>
            </div>
          </Container>
        </Section>

        {/* The Shelf: what we say, what we steal (Trello bnHS8I26) */}
        <Section mode="working">
          <Container narrow>
            <SectionHeader
              eyebrow="The shelf"
              title="What we say. What we steal."
              lede="A few lines we live by, and a few we borrowed from people smarter than us."
              align="left"
            />
            <div className="rcd-pulls rcd-pulls--quotes fx-reveal" style={{ marginTop: 32 }}>
              <div className="rcd-pull">
                <h3>What we say</h3>
                <ul>
                  {SAY.map((q) => (
                    <li key={q}><q>{q}</q></li>
                  ))}
                </ul>
              </div>
              <div className="rcd-pull">
                <h3>What we steal</h3>
                <ul>
                  {STEAL.map(([q, who]) => (
                    <li key={q}>
                      <q>{q}</q>
                      <span className="rcd-pull-who">— {who}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </Section>

        {/* Reviews replace "The standard" */}
        <Section mode="sunken" className="rcd-about-reviews">
          <Container>
            <SectionHeader
              eyebrow="In their words"
              title="Don&rsquo;t take our word for it."
              align="left"
            />
            <div className="fx-reveal">
              <ReviewsCarousel linkLabel={(r) => `${r} on Google`} />
            </div>
          </Container>
        </Section>

        {/* A paid click can land here from an ad sitelink, so the page
            has to be able to close rather than punting to /contact. */}
        <InlineContactSection
          id="start"
          eyebrow="Your options"
          title="Tell us what you&rsquo;re working with."
          context="about-form"
        />

      </main>

      <MobileStickyCta href="#start" label="Show me my options" hideNearId="start" />

      <Footer />
      <ScrollReveal />
    </>
  );
}
