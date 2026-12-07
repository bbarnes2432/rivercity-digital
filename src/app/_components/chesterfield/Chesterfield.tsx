import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Section from "../Section";
import Container from "../Container";
import Button from "../Button";
import Breadcrumbs from "../Breadcrumbs";
import CallLink from "../CallLink";
import { REVIEW_EXCERPTS } from "../../chicago-web-design/review-excerpts";
import { plainText } from "../st-charles/towns";
import { TOWNS } from "./towns";

/* Building blocks for the two Chesterfield landing pages. They sit on the
 * St. Charles look (pop-art hero, town ticker, town cards; st-charles.css)
 * and add only what Brandon's Chesterfield cards ask for: a proof strip,
 * bold lead-in point lists, jump links and a three-up work row
 * (chesterfield.css). Copy always comes from the page. */

/* ---------- Hero ---------- */

type HeroProps = {
  title: string;
  lede: ReactNode;
  crumb: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
};

export function ChfHero({ title, lede, crumb, primary, secondary }: HeroProps) {
  return (
    <header className="rcd-hero stc-hero chf-hero fx-parallax-hero" data-mode="civic-deep">
      <div className="rcd-hero-bg">
        <Image
          src="/assets/hero-pop-chesterfield.webp"
          alt="Pop-art illustration of Chesterfield Valley at sunset, seen from the wooded limestone bluffs: a highway, low office and shopping buildings, an airfield and farm fields on the flat river bottoms, with the Missouri River curving past"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 55%" }}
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
            <p className="stc-kicker fx-blur-in">Chesterfield &amp; West County</p>
            <h1 className="t-display-1 stc-hero-title chf-hero-title fx-blur-in">{title}</h1>
            <p className="rcd-hero-lede stc-hero-lede chf-hero-lede fx-blur-in">{lede}</p>
            <div className="rcd-hero-actions fx-blur-in">
              <Button href={primary.href} size="lg" arrow className="fx-shine">{primary.label}</Button>
              <Button href={secondary.href} size="lg" variant="ghost">{secondary.label}</Button>
            </div>
            <ul className="chf-proof fx-blur-in" aria-label="Why businesses choose River City Digital">
              <li>
                <a href={REVIEW_EXCERPTS.profileUrl} target="_blank" rel="noopener noreferrer">
                  <span className="chf-proof-stars" aria-hidden="true">★★★★★</span>
                  5.0 on Google
                </a>
              </li>
              <li>Clients in 5+ states</li>
              <li>Family-owned</li>
            </ul>
          </div>
        </div>
      </Container>
    </header>
  );
}

/* ---------- Intro: headline on the left, short paragraphs on the right ---------- */

export function ChfIntro({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <Section mode="letterhead" className="chf-intro" ariaLabelledby="chf-intro-title">
      <Container>
        <div className="chf-intro-grid fx-reveal">
          <h2 id="chf-intro-title" className="t-h2 chf-intro-title">{title}</h2>
          <div className="chf-intro-body">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Bold lead-in points (the "opposite of a big agency" lists) ---------- */

export type Point = { t: string; d: ReactNode };

export function ChfPoints({
  id,
  title,
  points,
  dark = false,
}: {
  id: string;
  title: string;
  points: Point[];
  dark?: boolean;
}) {
  return (
    <Section
      mode={dark ? "civic" : "working"}
      id={id}
      className="chf-points-section"
      ariaLabelledby={`${id}-title`}
    >
      <Container>
        <h2 id={`${id}-title`} className="t-h2 chf-points-title fx-reveal">{title}</h2>
        <ul className={`chf-points chf-points--${points.length} fx-stagger`}>
          {points.map((p) => (
            <li key={p.t}>
              <p>
                <strong>{p.t}</strong> {p.d}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/* ---------- Jump links (SEO page) ---------- */

export function ChfJumpLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <nav className="chf-jump" aria-label="On this page">
      <Container>
        <div className="chf-jump-row">
          <p className="chf-jump-label">On this page</p>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </nav>
  );
}

/* ---------- Service area: town list line, copy, town cards ---------- */

export function ChfLocal({
  title,
  lede,
  note,
  noteLabel,
}: {
  title: string;
  lede: ReactNode;
  note: "web" | "seo";
  noteLabel: string;
}) {
  return (
    <Section mode="sunken" id="service-area" className="stc-local chf-local" ariaLabelledby="chf-local-title">
      <Container>
        <div className="stc-local-copy chf-local-copy fx-reveal">
          <h2 id="chf-local-title" className="t-h2">{title}</h2>
          <p className="chf-town-line">
            {TOWNS.map((t, i) => (
              <span key={t.id}>
                {i > 0 && <span className="chf-town-dot" aria-hidden="true"> · </span>}
                <a href={`#${t.id}`}>{t.name}</a>
              </span>
            ))}
          </p>
          <p className="t-lede">{lede}</p>
        </div>
        <p className="chf-town-swipe" aria-hidden="true">Swipe for more towns →</p>
        <div className="stc-town-grid chf-town-grid fx-stagger">
          {TOWNS.map((t) => (
            <article key={t.id} id={t.id} className="rcd-area-card stc-town-card chf-town-card">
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
              <div className="rcd-area-queries">
                <p className="t-mono stc-town-queries-label">Example local searches</p>
                <ul>
                  {t.searches.map((q) => (
                    <li key={q}>&ldquo;{q}&rdquo;</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Recent work: three equal cards ---------- */

export type WorkCard = {
  key: string;
  href: string;
  external?: boolean;
  name: string;
  where: string;
  text: string;
  img: string;
  alt: string;
  width: number;
  height: number;
};

export function ChfWork({ title, cards }: { title: string; cards: WorkCard[] }) {
  return (
    <Section mode="letterhead" id="work" className="chf-work" ariaLabelledby="chf-work-title">
      <Container>
        <div className="chf-work-head fx-reveal">
          <h2 id="chf-work-title" className="t-h2">{title}</h2>
          <Link href="/work" className="stc-text-link chf-work-all">
            See all our work<span aria-hidden="true"> →</span>
          </Link>
        </div>
        <ul className="chf-work-grid fx-stagger">
          {cards.map((c) => {
            const inner = (
              <>
                <div className="stc-more-img chf-work-img">
                  <Image src={c.img} alt={c.alt} width={c.width} height={c.height} sizes="(max-width: 760px) 100vw, 33vw" />
                </div>
                <p className="stc-more-meta">{c.where}</p>
                <h3>{c.name}</h3>
                <p className="chf-work-text">{c.text}</p>
              </>
            );
            return (
              <li key={c.key}>
                {c.external ? (
                  <a href={c.href} className="stc-more-card chf-work-card" target="_blank" rel="noopener noreferrer">
                    {inner}
                    <span className="chf-work-visit">Visit the site<span aria-hidden="true"> ↗</span></span>
                  </a>
                ) : (
                  <Link href={c.href} className="stc-more-card chf-work-card">
                    {inner}
                    <span className="chf-work-visit">See the project<span aria-hidden="true"> →</span></span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}

/* ---------- Closing CTA with the tracked phone number ---------- */

export function ChfClosing({
  id,
  title,
  lede,
  cta,
  context,
  after,
}: {
  id: string;
  title: string;
  lede: string;
  cta: string;
  context: string;
  after?: ReactNode;
}) {
  return (
    <Section mode="civic-deep" id={id} className="rcd-cta-band section--bg-pop-river chf-closing">
      <Container>
        <div className="rcd-cta-inner">
          <h2 className="t-display-2 stc-closing-title">{title}</h2>
          <p className="t-lede">{lede}</p>
          <div className="rcd-cta-actions stc-closing-actions">
            <Button href="/contact" size="lg" arrow>{cta}</Button>
            <CallLink context={context} className="btn btn-ghost btn-lg stc-closing-call" />
          </div>
          {after && <p className="chf-closing-after">{after}</p>}
        </div>
      </Container>
    </Section>
  );
}

/* ---------- FAQ accordion; answers may be split into short paragraphs ---------- */

export type ChfFaqItem = { q: string; a: string[] };

export function chfFaqLd(items: ChfFaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: plainText(f.q),
      acceptedAnswer: { "@type": "Answer", text: plainText(f.a.join(" ")) },
    })),
  };
}

export function ChfFaq({
  title,
  items,
  after,
}: {
  title: string;
  items: ChfFaqItem[];
  /** One line under the FAQs, just above the closing call to action. */
  after?: ReactNode;
}) {
  return (
    <Section mode="letterhead" id="faq" className="stc-faq-section chf-faq-section" ariaLabelledby="chf-faq-title">
      <Container>
        <div className="stc-faq-grid">
          <h2 id="chf-faq-title" className="t-h2 fx-reveal">{title}</h2>
          <div className="rcd-faq stc-faq chf-faq">
            {items.map((item) => (
              <details className="rcd-faq-item" key={item.q}>
                <summary>
                  <span className="rcd-faq-q">{item.q}</span>
                  <span className="rcd-faq-icon" aria-hidden="true" />
                </summary>
                <div className="rcd-faq-a">
                  {item.a.map((para) => (
                    <p key={para.slice(0, 32)} dangerouslySetInnerHTML={{ __html: para }} />
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
        {after && <p className="chf-faq-after">{after}</p>}
      </Container>
    </Section>
  );
}
