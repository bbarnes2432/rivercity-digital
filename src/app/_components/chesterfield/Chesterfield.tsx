import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Section from "../Section";
import Container from "../Container";
import Button from "../Button";
import Breadcrumbs from "../Breadcrumbs";
import CallLink from "../CallLink";
import ProofStrip, { type ProofItem } from "../ProofStrip";
import BookCallLink from "../BookCallLink";
import { Kicker } from "../city/City";
import { plainText } from "../st-charles/towns";
import { TOWNS, type Town } from "./towns";
import Pillars, { type Pillar } from "./Pillars";

/* Building blocks for the two Chesterfield landing pages. They sit on the
 * St. Charles look (pop-art hero, town ticker, town cards; st-charles.css)
 * and add only what Brandon's Chesterfield cards ask for: a proof strip,
 * bold lead-in point lists, jump links and a three-up work row
 * (chesterfield.css). Copy always comes from the page. */

/* ---------- Hero ---------- */

type HeroProps = {
  title: string;
  /** Short line right under the H1. */
  sub?: string;
  lede: ReactNode;
  crumb: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
  /** Second button is the booking link, "Prefer to talk? Pick a time". The value is its tracking context. */
  book?: string;
  /** A short line under the buttons, e.g. "No contracts. Same-day reply." */
  note?: string;
  proof?: ProofItem[];
  /** Defaults to Chesterfield. The Troy and Wentzville pages pass their own. */
  kicker?: string;
  image?: { src: string; alt: string; position?: string };
};

const CHF_IMAGE = {
  src: "/assets/hero-pop-chesterfield.webp",
  alt: "Pop-art illustration of Chesterfield Valley at sunset, seen from the wooded limestone bluffs: a highway, low office and shopping buildings, an airfield and farm fields on the flat river bottoms, with the Missouri River curving past",
  position: "center 55%",
};

export function ChfHero({
  title,
  sub,
  lede,
  crumb,
  primary,
  secondary,
  book,
  note,
  proof,
  kicker = "Chesterfield & West County",
  image = CHF_IMAGE,
}: HeroProps) {
  return (
    <header className="rcd-hero stc-hero chf-hero fx-parallax-hero" data-mode="civic-deep">
      <div className="rcd-hero-bg">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: image.position ?? "center 55%" }}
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
            {kicker && <p className="stc-kicker fx-blur-in">{kicker}</p>}
            <h1 className="t-display-1 stc-hero-title chf-hero-title fx-blur-in">{title}</h1>
            {sub && <p className="rcd-hero-tagline chf-hero-sub fx-blur-in">{sub}</p>}
            <p className="rcd-hero-lede stc-hero-lede chf-hero-lede fx-blur-in">{lede}</p>
            <div className="rcd-hero-actions fx-blur-in">
              <Button href={primary.href} size="lg" arrow className="fx-shine">{primary.label}</Button>
              {secondary && <Button href={secondary.href} size="lg" variant="ghost">{secondary.label}</Button>}
              {book && (
                <BookCallLink context={book} className="btn btn-ghost btn-lg">
                  Prefer to talk? Pick a time <span aria-hidden="true">→</span>
                </BookCallLink>
              )}
            </div>
            {note && <p className="chf-hero-note fx-blur-in">{note}</p>}
            <ProofStrip tone="dark" items={proof} className="city-hero-proof fx-blur-in" />
          </div>
        </div>
      </Container>
    </header>
  );
}

/* ---------- Intro: headline on the left, short paragraphs on the right ---------- */

export function ChfIntro({
  title,
  paragraphs,
  id = "chf-intro",
  mode = "letterhead",
  children,
}: {
  title: string;
  paragraphs: ReactNode[];
  id?: string;
  mode?: "letterhead" | "working" | "sunken" | "civic";
  /** Extra content under the paragraphs, e.g. a list or a link. */
  children?: ReactNode;
}) {
  return (
    <Section mode={mode} id={id} className="chf-intro" ariaLabelledby={`${id}-title`}>
      <Container>
        <div className="chf-intro-grid fx-reveal">
          <h2 id={`${id}-title`} className="t-h2 chf-intro-title">{title}</h2>
          <div className="chf-intro-body">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {children}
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
  towns = TOWNS,
  after,
  kicker = "Where we work",
  links = {},
}: {
  title: string;
  lede?: ReactNode;
  note: "web" | "seo";
  noteLabel: string;
  /** Defaults to the eight West County towns. */
  towns?: Town[];
  /** Link lines under the copy, e.g. to the neighbouring city pages. */
  after?: ReactNode;
  kicker?: string;
  /** Links to other city pages, by town id, shown at the bottom of that card. */
  links?: Record<string, { href: string; label: string }[]>;
}) {
  return (
    <Section mode="sunken" id="service-area" className="stc-local chf-local" ariaLabelledby="chf-local-title">
      <Container>
        <div className="stc-local-copy chf-local-copy fx-reveal">
          <Kicker>{kicker}</Kicker>
          <h2 id="chf-local-title" className="t-h2">{title}</h2>
          {lede && <p className="t-lede">{lede}</p>}
          {after}
        </div>
        <p className="chf-town-swipe" aria-hidden="true">Swipe for more towns →</p>
        <div className="stc-town-grid chf-town-grid fx-stagger">
          {towns.map((t) => (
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

export function ChfWork({ title, cards, kicker = "Recent work" }: { title: string; cards: WorkCard[]; kicker?: string }) {
  return (
    <Section mode="letterhead" id="work" className="chf-work" ariaLabelledby="chf-work-title">
      <Container>
        <div className="chf-work-head fx-reveal">
          <div>
            <Kicker>{kicker}</Kicker>
            <h2 id="chf-work-title" className="t-h2">{title}</h2>
          </div>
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
  kicker = "FAQ",
}: {
  title: string;
  items: ChfFaqItem[];
  /** Pass "" for no label above the heading. */
  kicker?: string;
  /** One line under the FAQs, just above the closing call to action. */
  after?: ReactNode;
}) {
  return (
    <Section mode="working" id="faq" className="stc-faq-section chf-faq-section" ariaLabelledby="chf-faq-title">
      <Container>
        <div className="stc-faq-grid">
          <div className="fx-reveal">
            <Kicker>{kicker}</Kicker>
            <h2 id="chf-faq-title" className="t-h2">{title}</h2>
          </div>
          <div className="rcd-faq stc-faq chf-faq">
            {items.map((item) => (
              <details className="rcd-faq-item" key={item.q}>
                <summary>
                  <h3 className="rcd-faq-q">{item.q}</h3>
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

/* ---------- Bold lead-in list (shared by the sections below) ---------- */

export type LeadItem = { t: string; d: ReactNode };

function LeadList({ items }: { items: LeadItem[] }) {
  return (
    <ul className="chf-lead-list">
      {items.map((m) => (
        <li key={m.t}>
          <strong>{m.t}</strong> {m.d}
        </li>
      ))}
    </ul>
  );
}

/* ---------- Websites: copy and bullets on the left, real client work on the right ----------
 * Added for the Troy and Wentzville pages (Trello WX9ln707, 4eVRvs4V), which
 * cover web design and SEO on one page. Only clients already on /work. */

export type ClientShot = {
  slug: string;
  name: string;
  where: string;
  img: string;
  alt: string;
  width: number;
  height: number;
};

export function ChfWebsites({
  id = "websites",
  title,
  intro,
  items,
  clients,
  link,
}: {
  id?: string;
  title: string;
  intro: string;
  items: LeadItem[];
  clients: ClientShot[];
  link: { href: string; label: string };
}) {
  return (
    <Section mode="sunken" id={id} className="chf-web" ariaLabelledby={`${id}-title`}>
      <Container>
        <div className="chf-web-grid">
          <div className="chf-web-copy fx-reveal">
            <h2 id={`${id}-title`} className="t-h2">{title}</h2>
            <p className="chf-web-intro">{intro}</p>
            <LeadList items={items} />
            <Link href={link.href} className="stc-text-link chf-web-link">
              {link.label}
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
          <ul className="chf-web-shots fx-stagger" aria-label="Websites we built for local businesses">
            {clients.map((c) => (
              <li key={c.slug}>
                <Link href={`/work/${c.slug}`} className="stc-more-card chf-web-shot">
                  <div className="stc-more-img">
                    <Image src={c.img} alt={c.alt} width={c.width} height={c.height} sizes="(max-width: 959px) 100vw, 40vw" />
                  </div>
                  <p className="stc-more-meta">{c.where}</p>
                  <h3>{c.name}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Maps and AI: bold lead-in list beside the made-up example ---------- */

export function ChfMaps({
  id = "maps-ai",
  title,
  intro,
  items,
  example,
}: {
  id?: string;
  title: string;
  intro?: string;
  items: LeadItem[];
  example: ReactNode;
}) {
  return (
    <Section mode="letterhead" id={id} className="chf-maps chf-maps--city" ariaLabelledby={`${id}-title`}>
      <Container>
        <div className="chf-maps-grid">
          <div className="chf-maps-copy fx-reveal">
            <Kicker>Maps and AI</Kicker>
            <h2 id={`${id}-title`} className="t-h2">{title}</h2>
            {intro && <p className="chf-maps-intro">{intro}</p>}
            <LeadList items={items} />
          </div>
          {example}
        </div>
      </Container>
    </Section>
  );
}

/* ---------- How we do SEO: heading, the 4 pillars, "All four, every month" ---------- */

export function ChfHow({
  sub,
  headLine,
  paragraphs,
  pillars,
  exampleLabel,
  mode = "working",
  layout = "tabs",
  title = "How we do SEO: the 4 pillars.",
  kicker = "How we work",
  after,
  video,
}: {
  sub?: string;
  title?: string;
  /** Pass "" for no label above the heading. */
  kicker?: string;
  /** Under the "All four, every month" block, e.g. a link. */
  after?: ReactNode;
  /** Between the heading and the pillars, full width. */
  video?: ReactNode;
  /** One line right under the heading. */
  headLine?: string;
  paragraphs: string[];
  pillars: Pillar[];
  exampleLabel: string;
  mode?: "working" | "letterhead";
  /** "grid": 2x2 on desktop instead of tabs (phones always stack). */
  layout?: "tabs" | "grid";
}) {
  return (
    <Section mode={mode} id="how" className="chf-how" ariaLabelledby="chf-how-title">
      <Container>
        <div className="chf-how-head fx-reveal">
          <div>
            <Kicker>{kicker}</Kicker>
            <h2 id="chf-how-title" className="t-h2">{title}</h2>
            {headLine && <p className="chf-how-headline">{headLine}</p>}
          </div>
          <div className="chf-how-copy">
            {sub && <p className="chf-how-sub">{sub}</p>}
            {paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </div>
      </Container>

      {video}

      <Container>
        <Pillars pillars={pillars} exampleLabel={exampleLabel} layout={layout} />

        <div className="chf-all-four fx-reveal">
          <p className="chf-all-four-label">All four, every month</p>
          <p className="chf-all-four-text">
            The pillars only work together. That&rsquo;s why we work on all four every month, plus your Google
            Business Profile and reviews, which is what shows up in the map results.
          </p>
          <Link href="/notes/4-pillars-of-local-seo" className="stc-text-link chf-all-four-link">
            Read: The 4 pillars of local SEO<span aria-hidden="true"> →</span>
          </Link>
        </div>
        {after}
      </Container>
    </Section>
  );
}
