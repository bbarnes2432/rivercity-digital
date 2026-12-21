import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Section from "../Section";
import Container from "../Container";
import Button from "../Button";
import Breadcrumbs from "../Breadcrumbs";
import ProofStrip from "../ProofStrip";
import { Kicker } from "../city/City";
import type { LeadItem } from "../chesterfield/Chesterfield";
import SearchPhone from "./SearchPhone";
import FeaturedBuildVideo from "./FeaturedBuildVideo";

/* Blocks for /web-design-seo-ofallon-mo (Trello cjfbwxvX). Brandon asked for
 * this page to look and read differently from Wentzville: a split hero with a
 * phone, headline-left / copy-right sections, one large featured build and a
 * horizontal town strip instead of town cards. Everything is built from the
 * existing city, Chesterfield and St. Charles styles; ofallon.css only lays
 * them out. Copy always comes from the page. */

/* ---------- Hero: copy on the left, the "wrong O'Fallon" phone on the right ---------- */

export function OflHero({
  kicker,
  title,
  lede,
  crumb,
  primary,
  secondary,
}: {
  kicker: string;
  title: string;
  lede: string;
  crumb: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
}) {
  return (
    <header className="rcd-hero stc-hero ofl-hero" data-mode="civic-deep">
      {/* The Service Areas illustration, as background only (card). */}
      <div className="rcd-hero-bg">
        <Image
          src="/assets/hero-pop-arch.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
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
        <div className="ofl-hero-grid">
          <div className="ofl-hero-copy">
            <p className="stc-kicker fx-blur-in">{kicker}</p>
            <h1 className="t-display-1 stc-hero-title ofl-hero-title fx-blur-in">{title}</h1>
            <p className="rcd-hero-lede ofl-hero-lede fx-blur-in">{lede}</p>
            <div className="rcd-hero-actions fx-blur-in">
              <Button href={primary.href} size="lg" arrow className="fx-shine">{primary.label}</Button>
              <Button href={secondary.href} size="lg" variant="ghost">{secondary.label}</Button>
            </div>
            <ProofStrip tone="dark" items={["google", "family", "troy"]} className="city-hero-proof fx-blur-in" />
          </div>
          <div className="ofl-hero-aside fx-blur-in">
            <SearchPhone />
          </div>
        </div>
      </Container>
    </header>
  );
}

/* ---------- Headline on the left, short paragraphs and bold lead-in points on the right ---------- */

export function OflSplit({
  id,
  kicker,
  title,
  paragraphs = [],
  items,
  after,
  below,
  mode = "letterhead",
}: {
  id: string;
  kicker: string;
  title: string;
  paragraphs?: ReactNode[];
  items?: LeadItem[];
  /** A link line under the copy. */
  after?: ReactNode;
  /** Full-width content under the two columns (e.g. a screenshot). */
  below?: ReactNode;
  mode?: "letterhead" | "working" | "sunken";
}) {
  return (
    <Section mode={mode} id={id} className="ofl-split" ariaLabelledby={`${id}-title`}>
      <Container>
        <div className="chf-intro-grid ofl-split-grid">
          <div className="fx-reveal">
            <Kicker>{kicker}</Kicker>
            <h2 id={`${id}-title`} className="t-h2 chf-intro-title">{title}</h2>
          </div>
          <div className="chf-intro-body ofl-split-body fx-reveal">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {items && (
              <ul className="chf-lead-list ofl-lead-list">
                {items.map((m) => (
                  <li key={m.t}>
                    <strong>{m.t}</strong>{" "}{m.d}
                  </li>
                ))}
              </ul>
            )}
            {after && <p className="ofl-split-after">{after}</p>}
          </div>
        </div>
        {below}
      </Container>
    </Section>
  );
}

/* ---------- One large featured project: recording left, words right ---------- */

export function OflFeatured({
  id = "featured",
  kicker,
  title,
  text,
  links,
}: {
  id?: string;
  kicker: string;
  title: string;
  text: string;
  links: { href: string; label: string }[];
}) {
  return (
    <Section mode="working" id={id} className="ofl-featured" ariaLabelledby={`${id}-title`}>
      <Container>
        <div className="stc-featured ofl-featured-grid">
          <div className="fx-reveal">
            <FeaturedBuildVideo
              mp4="/assets/work/wellness-collective-hero.mp4"
              webm="/assets/work/wellness-collective-hero.webm"
              poster="/assets/work/wellness-collective-hero-poster.webp"
              url="wellnesscollectivehub.com"
              label="The Wellness Collective website homepage, built by River City Digital."
            />
          </div>
          <div className="stc-featured-body fx-reveal">
            <p className="stc-featured-meta">{kicker}</p>
            <h2 id={`${id}-title`} className="ofl-featured-title">{title}</h2>
            <p>{text}</p>
            <p className="ofl-featured-links">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="stc-text-link">
                  {l.label}
                  <span aria-hidden="true"> →</span>
                </Link>
              ))}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Towns: one horizontal map strip, five pins, one line each ---------- */

export function OflTownStrip({
  id = "towns",
  kicker = "Where we work",
  title,
  towns,
  after,
}: {
  id?: string;
  kicker?: string;
  title: string;
  towns: { name: string; line: string }[];
  after?: ReactNode;
}) {
  return (
    <Section mode="sunken" id={id} className="ofl-towns" ariaLabelledby={`${id}-title`}>
      <Container>
        <div className="fx-reveal">
          <Kicker>{kicker}</Kicker>
          <h2 id={`${id}-title`} className="t-h2 city-title">{title}</h2>
        </div>
        <ol className="ofl-strip fx-stagger">
          {towns.map((t) => (
            <li key={t.name}>
              <span className="ofl-strip-pin" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <h3>{t.name}</h3>
              <p>{t.line}</p>
            </li>
          ))}
        </ol>
        {after && <p className="chf-local-after ofl-towns-after">{after}</p>}
      </Container>
    </Section>
  );
}
