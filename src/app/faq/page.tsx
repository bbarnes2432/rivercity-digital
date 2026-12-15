import type { Metadata } from "next";
import Image from "next/image";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import Section from "../_components/Section";
import Container from "../_components/Container";
import Breadcrumbs from "../_components/Breadcrumbs";
import ScrollReveal from "../_components/ScrollReveal";
import Faq, { faqLd } from "../_components/Faq";
import InlineContactSection from "../_components/InlineContactSection";
import MobileStickyCta from "../_components/MobileStickyCta";
import { FAQ_GROUPS } from "./_data";
import "../styles/inner.css";
import "./faq.css";

/* Trello bnHS8I26: every FAQ in three groups, answers in the HTML, one
 * FAQPage schema for everything shown, ending with the shared contact form.
 * Linked from the footer and the homepage, not the main menu. */

export const metadata: Metadata = {
  title: { absolute: "Frequently Asked Questions | River City Digital" },
  description:
    "Answers about working with River City Digital Co.: contracts, timelines, how we build websites, SEO and AI search.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "Frequently Asked Questions | River City Digital",
    url: "/faq",
  },
};

const FAQ_LD = faqLd(FAQ_GROUPS.flatMap((g) => g.items));

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />
      <Nav overlayMode="light-on-dark" />

      <main id="main">
        <header className="rcd-hero" data-mode="civic-deep">
          <div className="rcd-hero-bg" style={{ opacity: 0.4 }}>
            <Image
              src="/assets/hero-skyline.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
          </div>
          <div className="rcd-hero-grain" aria-hidden="true" />
          <Container>
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
            <div className="rcd-hero-inner" style={{ marginTop: 32 }}>
              <div className="rcd-hero-copy">
                <p className="t-eyebrow rcd-hero-eyebrow fx-blur-in">FAQ</p>
                <h1 className="t-display-1 fx-blur-in">Frequently asked questions</h1>
                <p className="rcd-hero-lede fx-blur-in">
                  How we work, what we build and what to expect from SEO and AI search.
                </p>
                <nav className="faq-jump fx-blur-in" aria-label="FAQ topics">
                  {FAQ_GROUPS.map((g) => (
                    <a key={g.id} href={`#${g.id}`}>{g.title}</a>
                  ))}
                </nav>
              </div>
            </div>
          </Container>
        </header>

        <Section mode="letterhead" className="faq-groups">
          <Container>
            {FAQ_GROUPS.map((g) => (
              <section key={g.id} id={g.id} className="faq-group fx-reveal" aria-labelledby={`${g.id}-title`}>
                <h2 id={`${g.id}-title`} className="t-h2 faq-group-title">{g.title}</h2>
                <Faq items={g.items} />
              </section>
            ))}
          </Container>
        </Section>

        <InlineContactSection
          id="start"
          eyebrow="Still have a question?"
          title="Ask us directly."
          lede="Tell us a little about your business. We'll reply the same day, most days, and lay out your options."
          context="faq-form"
        />
      </main>

      <MobileStickyCta href="#start" label="Show me my options" hideNearId="start" />
      <Footer />
      <ScrollReveal />
    </>
  );
}
