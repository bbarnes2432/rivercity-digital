import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Section from "../Section";
import Container from "../Container";
import Button from "../Button";
import Breadcrumbs from "../Breadcrumbs";
import CallLink from "../CallLink";
import ProofStrip from "../ProofStrip";
import { Kicker } from "../city/City";
import { TOWNS, plainText, type Town } from "./towns";

/* Shared building blocks for the two St. Charles landing pages. They follow
 * the /service-areas look (pop-art hero, town ticker, town cards) and the
 * site's navy / teal / cream tokens. Copy always comes from the page. */

/* ---------- Hero ---------- */

type HeroProps = {
  kicker: string;
  title: string;
  lede: string;
  tagline: string;
  crumb: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
};

export function StcHero({ kicker, title, lede, tagline, crumb, primary, secondary }: HeroProps) {
  return (
    <header className="rcd-hero stc-hero fx-parallax-hero" data-mode="civic-deep">
      <div className="rcd-hero-bg">
        <Image
          src="/assets/hero-pop-st-charles.webp"
          alt="Pop-art illustration of historic Main Street in St. Charles, Missouri: red-brick storefronts with iron balconies and gas lamps along a brick street that ends at the Missouri River at sunset"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 60%" }}
        />
      </div>
      <Container>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Service Areas", href: "/service-areas" },
            { label: crumb },
          ]}
        />
        <div className="rcd-hero-inner stc-hero-inner">
          <div className="rcd-hero-copy">
            <p className="stc-kicker fx-blur-in">{kicker}</p>
            <h1 className="t-display-1 stc-hero-title fx-blur-in">{title}</h1>
            <p className="rcd-hero-lede stc-hero-lede fx-blur-in">{lede}</p>
            <p className="rcd-hero-tagline fx-blur-in">{tagline}</p>
            <div className="rcd-hero-actions fx-blur-in">
              <Button href={primary.href} size="lg" arrow className="fx-shine">{primary.label}</Button>
              <Button href={secondary.href} size="lg" variant="ghost">{secondary.label}</Button>
            </div>
            <ProofStrip tone="dark" className="city-hero-proof fx-blur-in" />
          </div>
        </div>
      </Container>
    </header>
  );
}

/* ---------- Jump links under the hero ---------- */

export function StcJumpNav({ links }: { links: { href: string; label: string }[] }) {
  return (
    <nav className="stc-jump" aria-label="On this page">
      <Container>
        <div className="stc-jump-inner">
          <p className="stc-jump-label">On this page</p>
          <ul className="stc-jump-list">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>
                  {l.label}
                  <span className="stc-jump-arr" aria-hidden="true">&darr;</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </nav>
  );
}

/* ---------- Intro ---------- */

/* `leadCount` paragraphs go in the large left column, the rest on the right. */
export function StcIntro({ paragraphs, leadCount = 1 }: { paragraphs: ReactNode[]; leadCount?: number }) {
  const lead = paragraphs.slice(0, leadCount);
  const rest = paragraphs.slice(leadCount);
  return (
    <Section mode="letterhead" className="stc-intro">
      <Container>
        <div className="stc-intro-grid fx-reveal">
          <div className="stc-intro-lead-wrap">
            {lead.map((p, i) => (
              <p key={i} className="stc-intro-lead">{p}</p>
            ))}
          </div>
          <div className="stc-intro-rest">
            {rest.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- What's included: a ruled spec list, not an icon-card grid ---------- */

type SpecItem = { t: string; d: string };

export function StcSpec({
  id,
  title,
  items,
  aside,
  after,
}: {
  id?: string;
  title: string;
  items: SpecItem[];
  aside?: ReactNode;
  /** Full-width content under the list, such as a screenshot. */
  after?: ReactNode;
}) {
  return (
    <Section mode="working" id={id} className="stc-spec-section" ariaLabelledby={id ? `${id}-title` : undefined}>
      <Container>
        <div className={`stc-spec${aside ? " stc-spec--with-aside" : ""}`}>
          <div className="stc-spec-head">
            <h2 id={id ? `${id}-title` : undefined} className="t-h2 stc-spec-title">{title}</h2>
            {aside}
          </div>
          <dl className="stc-spec-list fx-stagger">
            {items.map((it) => (
              <div key={it.t} className="stc-spec-row">
                <dt>{it.t}</dt>
                <dd dangerouslySetInnerHTML={{ __html: it.d }} />
              </div>
            ))}
          </dl>
        </div>
        {after}
      </Container>
    </Section>
  );
}

/* ---------- Local section with town cards ---------- */

export function StcLocal({
  title,
  paragraphs,
  note,
  noteLabel,
  kicker = "Where we work",
  towns = TOWNS,
  links = {},
  showSearches = true,
  after,
}: {
  title: string;
  paragraphs: ReactNode[];
  note: "web" | "seo";
  noteLabel: string;
  kicker?: string;
  towns?: Town[];
  /** Links to other city pages, by town id, shown at the bottom of that card. */
  links?: Record<string, { href: string; label: string }[]>;
  showSearches?: boolean;
  /** A line under the cards, e.g. links to related city pages. */
  after?: ReactNode;
}) {
  return (
    <Section mode="sunken" id="service-area" className="stc-local" ariaLabelledby="stc-local-title">
      <Container>
        <div className="stc-local-copy fx-reveal">
          <Kicker>{kicker}</Kicker>
          <h2 id="stc-local-title" className="t-h2">{title}</h2>
          {paragraphs.map((p, i) => (
            <p key={i} className="t-lede">{p}</p>
          ))}
        </div>
        <div className="stc-town-grid fx-stagger">
          {towns.map((t) => (
            <article key={t.id} id={t.id} className="rcd-area-card stc-town-card">
              <header className="rcd-area-card-head">
                <h3>{t.name}</h3>
                <span className="rcd-area-pin" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
              </header>
              <p className="rcd-area-blurb">{t.blurb}</p>
              <p className="rcd-area-vibe">
                <span className="stc-town-note-label">{noteLabel}</span> {t[note]}
              </p>
              {showSearches && (
                <div className="rcd-area-queries">
                  <p className="t-mono stc-town-queries-label">Example local searches</p>
                  <ul>
                    {t.searches.map((q) => (
                      <li key={q}>&ldquo;{q}&rdquo;</li>
                    ))}
                  </ul>
                </div>
              )}
              {links[t.id] && (
                <p className="city-town-link city-town-links">
                  {links[t.id].map((l) => (
                    <Link key={l.href} href={l.href}>
                      {l.label}
                      <span aria-hidden="true"> →</span>
                    </Link>
                  ))}
                </p>
              )}
            </article>
          ))}
        </div>
        {after}
      </Container>
    </Section>
  );
}

/* ---------- Process / timeline ---------- */

type Step = { label?: string; t: string; d: string };

export function StcSteps({ id, title, steps }: { id?: string; title: string; steps: Step[] }) {
  return (
    <Section mode="working" id={id} className="stc-steps-section" ariaLabelledby="stc-steps-title">
      <Container>
        <h2 id="stc-steps-title" className="t-h2 stc-steps-title fx-reveal">{title}</h2>
        <ol className="stc-steps fx-stagger">
          {steps.map((s, i) => (
            <li key={s.t} className="stc-step">
              <span className="stc-step-marker" aria-hidden="true">{i + 1}</span>
              {s.label && <p className="stc-step-label">{s.label}</p>}
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

/* ---------- FAQ with in-answer links, plus FAQPage schema ---------- */

export type FaqItem = { q: string; a: string };

export function faqPageLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: plainText(f.q),
      acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
    })),
  };
}

export function StcFaq({
  title,
  items,
  after,
}: {
  title: string;
  items: FaqItem[];
  /** One line under the FAQs, e.g. a link to a nearby city page. */
  after?: ReactNode;
}) {
  return (
    <Section mode="working" id="faq" className="stc-faq-section" ariaLabelledby="stc-faq-title">
      <Container>
        <div className="stc-faq-grid">
          <div className="fx-reveal">
            <Kicker>FAQ</Kicker>
            <h2 id="stc-faq-title" className="t-h2">{title}</h2>
          </div>
          <div className="rcd-faq stc-faq">
            {items.map((item) => (
              <details className="rcd-faq-item" key={item.q}>
                <summary>
                  <h3 className="rcd-faq-q">{item.q}</h3>
                  <span className="rcd-faq-icon" aria-hidden="true" />
                </summary>
                <div className="rcd-faq-a">
                  <p dangerouslySetInnerHTML={{ __html: item.a }} />
                </div>
              </details>
            ))}
          </div>
        </div>
        {after && <p className="stc-faq-after">{after}</p>}
      </Container>
    </Section>
  );
}

/* ---------- Closing CTA with the tracked phone number ---------- */

export function StcClosing({
  title,
  lede,
  context,
  after,
}: {
  title: string;
  lede: string;
  context: string;
  /** Optional line under the buttons. */
  after?: ReactNode;
}) {
  return (
    <Section mode="civic-deep" id="closing" className="rcd-cta-band section--bg-pop-river">
      <Container>
        <div className="rcd-cta-inner">
          <h2 className="t-display-2 stc-closing-title">{title}</h2>
          <p className="t-lede">{lede}</p>
          <div className="rcd-cta-actions stc-closing-actions">
            <Button href="#options" size="lg" arrow>Show me my options</Button>
            <CallLink context={context} className="btn btn-ghost btn-lg stc-closing-call" />
          </div>
          {after && <p className="stc-closing-after">{after}</p>}
        </div>
      </Container>
    </Section>
  );
}
