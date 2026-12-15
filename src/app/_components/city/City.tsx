import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Check, X } from "lucide-react";
import Section from "../Section";
import Container from "../Container";
import Button from "../Button";
import CallLink from "../CallLink";
import BookCallLink from "../BookCallLink";
import ContactForm from "../contact-form";
import HookVideo from "../HookVideo";
import ProofStrip from "../ProofStrip";
import ReviewsCarousel from "../reviews/ReviewsCarousel";
import "../HookVideo.css";
import "./city.css";

/* Building blocks for the six city pages' conversion layout (Trello
 * iPRDKjv8). They reuse the homepage's pieces: the same cards, teal icon
 * tiles, navy / cream / white surfaces and type. Copy always comes from the
 * page; these only lay it out. */

type Mode = "letterhead" | "working" | "sunken" | "civic" | "civic-deep";

/* ---------- Mono kicker + heading ---------- */

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="city-kicker">{children}</p>;
}

export function CityHead({
  id,
  kicker,
  title,
  lede,
  align = "left",
}: {
  id: string;
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <header className={`city-head city-head--${align} fx-reveal`}>
      <Kicker>{kicker}</Kicker>
      <h2 id={id} className="t-h2 city-title">{title}</h2>
      {lede && <p className="city-lede">{lede}</p>}
    </header>
  );
}

/* ---------- Local intro: copy on one side, a mockup or graphic on the other ---------- */

export function CityIntro({
  id = "intro",
  kicker,
  title,
  lead,
  paragraphs,
  aside,
}: {
  id?: string;
  kicker: string;
  /** The section heading, when the page has one. */
  title?: string;
  /** Larger opening paragraphs (used when the page has no heading). */
  lead?: ReactNode[];
  paragraphs: ReactNode[];
  aside: ReactNode;
}) {
  return (
    <Section mode="working" id={id} className="city-intro" ariaLabelledby={title ? `${id}-title` : undefined}>
      <Container>
        <div className="city-intro-grid">
          <div className="city-intro-copy fx-reveal">
            <Kicker>{kicker}</Kicker>
            {title && <h2 id={`${id}-title`} className="t-h2 city-title">{title}</h2>}
            {lead?.map((p, i) => (
              <p key={i} className="city-intro-lead">{p}</p>
            ))}
            <span className="city-rule" aria-hidden="true" />
            {paragraphs.map((p, i) => (
              <p key={i} className="city-intro-p">{p}</p>
            ))}
          </div>
          <div className="city-intro-aside">{aside}</div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Laptop + phone showing a real client site ---------- */

export function DeviceMockup({
  laptop,
  phone,
  caption,
}: {
  laptop: { src: string; alt: string; width: number; height: number };
  phone: { src: string; alt: string };
  caption: ReactNode;
}) {
  return (
    <figure className="city-devices fx-reveal">
      <div className="city-laptop">
        <div className="city-laptop-screen">
          <Image src={laptop.src} alt={laptop.alt} width={laptop.width} height={laptop.height} sizes="(max-width: 959px) 90vw, 560px" />
        </div>
        <div className="city-laptop-base" aria-hidden="true" />
      </div>
      <div className="city-phone">
        <div className="city-phone-screen">
          <Image src={phone.src} alt={phone.alt} width={585} height={1266} sizes="160px" />
        </div>
      </div>
      <figcaption className="city-devices-cap">{caption}</figcaption>
    </figure>
  );
}

/* ---------- Icon cards ---------- */

export type IconItem = {
  icon: LucideIcon;
  t: string;
  /** HTML string (existing copy with links) or JSX. */
  d: string | ReactNode;
};

function Body({ d }: { d: string | ReactNode }) {
  return typeof d === "string" ? <p dangerouslySetInnerHTML={{ __html: d }} /> : <p>{d}</p>;
}

export function IconCards({
  id,
  kicker,
  title,
  lede,
  items,
  mode = "letterhead",
  aside,
  after,
}: {
  id: string;
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  items: IconItem[];
  mode?: Mode;
  /** Optional graphic beside the heading. */
  aside?: ReactNode;
  /** Full-width content under the cards. */
  after?: ReactNode;
}) {
  const n = items.length;
  return (
    <Section mode={mode} id={id} className="city-cards-section" ariaLabelledby={`${id}-title`}>
      <Container>
        <CityHead id={`${id}-title`} kicker={kicker} title={title} lede={lede} />
        {aside}
        <ul className={`city-cards city-cards--${n} fx-stagger`}>
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <li key={it.t} className="city-card">
                <span className="city-card-ico" aria-hidden="true"><Icon size={22} strokeWidth={1.8} /></span>
                <h3>{it.t.replace(/\.$/, "")}</h3>
                <Body d={it.d} />
              </li>
            );
          })}
        </ul>
        {after}
      </Container>
    </Section>
  );
}

/* ---------- Website video: large, dark, muted preview on scroll ---------- */

export const VSL = {
  src: "/assets/vsl/river-city-st-louis-vsl.mp4",
  preview: "/assets/vsl/river-city-st-louis-vsl-preview.mp4",
  poster: "/assets/vsl/river-city-st-louis-vsl-poster.jpg",
};

export function VideoFeature({
  id = "video",
  kicker = "Watch",
  title = "See how we build your new website.",
  lede,
}: {
  id?: string;
  kicker?: string;
  title?: string;
  lede?: string;
}) {
  return (
    <Section mode="civic-deep" id={id} className="city-video" ariaLabelledby={`${id}-title`}>
      <Container>
        <CityHead id={`${id}-title`} kicker={kicker} title={title} lede={lede} align="center" />
      </Container>
      <div className="city-video-frame fx-reveal">
        <HookVideo
          src={VSL.src}
          previewSrc={VSL.preview}
          poster={VSL.poster}
          ctaLabel="Play the video, with sound"
          ctaSub=""
          preload="none"
          className="rcd-hook-video--feature"
        />
      </div>
    </Section>
  );
}

/* ---------- Google reviews ---------- */

export function CityReviews({
  id = "reviews",
  kicker = "Google reviews",
  title = "What our clients say.",
  mode = "letterhead",
}: {
  id?: string;
  kicker?: string;
  title?: string;
  mode?: Mode;
}) {
  return (
    <Section mode={mode} id={id} className="city-reviews" ariaLabelledby={`${id}-title`}>
      <Container>
        <CityHead id={`${id}-title`} kicker={kicker} title={title} />
        <ReviewsCarousel tone={mode === "civic" || mode === "civic-deep" ? "dark" : "light"} />
      </Container>
    </Section>
  );
}

/* ---------- Step cards (process, first 90 days) ---------- */

export type StepItem = { icon: LucideIcon; t: string; d: string; label?: string };

export function StepCards({
  id,
  kicker,
  title,
  steps,
  mode = "working",
}: {
  id: string;
  kicker: string;
  title: ReactNode;
  steps: StepItem[];
  mode?: Mode;
}) {
  return (
    <Section mode={mode} id={id} className="city-steps-section" ariaLabelledby={`${id}-title`}>
      <Container>
        <CityHead id={`${id}-title`} kicker={kicker} title={title} />
        <ol className="city-steps fx-stagger">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.t} className={`city-step${i === steps.length - 1 ? " city-step--last" : ""}`}>
                <div className="city-step-top">
                  <span className="city-step-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <Icon className="city-step-ico" size={26} strokeWidth={1.6} aria-hidden="true" />
                </div>
                {s.label && <p className="city-step-label">{s.label}</p>}
                <h3>{s.t.replace(/\.$/, "")}</h3>
                <p>{s.d}</p>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}

/* ---------- The opposite of a big agency: side-by-side comparison ---------- */

const BIG_AGENCY = [
  "Passed between account managers and call centers.",
  "Locked into a 6 to 12 month contract.",
  "They own the template and the login.",
  "Built for looks, found by nobody.",
];

export function AgencyCompare({
  id = "agency",
  title,
  points,
}: {
  id?: string;
  title: string;
  points: { t: string; d: ReactNode }[];
}) {
  return (
    <Section mode="civic" id={id} className="city-compare-section" ariaLabelledby={`${id}-title`}>
      <Container>
        <CityHead id={`${id}-title`} kicker="The difference" title={title} />
        <div className="city-compare fx-stagger">
          <div className="city-compare-card city-compare-card--them">
            <h3>A big agency</h3>
            <ul>
              {BIG_AGENCY.map((t) => (
                <li key={t}>
                  <X className="city-compare-ico" size={18} strokeWidth={2.4} aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="city-compare-card city-compare-card--us">
            <h3>River City Digital</h3>
            <ul>
              {points.map((p) => (
                <li key={p.t}>
                  <Check className="city-compare-ico" size={18} strokeWidth={2.6} aria-hidden="true" />
                  <span>
                    <strong>{p.t}</strong> {p.d}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Closing band: "Show me my options" scrolls to the form ---------- */

export function CityClosing({
  title,
  lede,
  cta = "Show me my options",
  context,
  after,
}: {
  title: string;
  lede: string;
  cta?: string;
  context: string;
  after?: ReactNode;
}) {
  return (
    <Section mode="civic-deep" id="closing" className="rcd-cta-band section--bg-pop-river city-closing">
      <Container>
        <div className="rcd-cta-inner">
          <Kicker>Next step</Kicker>
          <h2 className="t-display-2 stc-closing-title">{title}</h2>
          <p className="t-lede">{lede}</p>
          <div className="rcd-cta-actions stc-closing-actions">
            <Button href="#options" size="lg" arrow>{cta}</Button>
            <CallLink context={context} className="btn btn-ghost btn-lg stc-closing-call" />
          </div>
          {after && <p className="stc-closing-after">{after}</p>}
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Your options + the shared contact form (#options) ---------- */

const NEXT = [
  "We reply the same day.",
  "A quick call about your goals.",
  "We lay out your options.",
];

export function OptionsSection({
  town,
  service,
  context,
}: {
  town: string;
  /** Pre-selects the form's service dropdown. Must match one of its options. */
  service: "New website" | "Local SEO";
  context: string;
}) {
  return (
    <Section mode="letterhead" id="options" className="city-options tex-grain" ariaLabelledby="options-title">
      <Container>
        <div className="city-options-grid">
          <div className="city-options-copy fx-reveal">
            <Kicker>Your options</Kicker>
            <h2 id="options-title" className="t-h2 city-title">What are your options in {town}?</h2>
            <ol className="city-next">
              {NEXT.map((t, i) => (
                <li key={t}>
                  <span className="city-next-n" aria-hidden="true">{i + 1}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
            <ProofStrip className="city-options-proof" />
            <div className="city-options-direct">
              <BookCallLink context={`${context}-options`} className="city-options-book">
                Prefer to talk? Pick a time <span aria-hidden="true">→</span>
              </BookCallLink>
              <CallLink context={`${context}-options`} className="city-options-call" />
            </div>
          </div>
          <div className="city-options-form fx-reveal">
            <ContactForm defaultService={service} />
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Link line for the towns section ---------- */

export function CityLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <p className="city-links">
      {links.map((l) => (
        <Link key={l.href} href={l.href}>
          {l.label}
          <span aria-hidden="true"> →</span>
        </Link>
      ))}
    </p>
  );
}
