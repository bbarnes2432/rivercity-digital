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
import { getGoogleReviews, PROFILE_URL } from "@/lib/google-reviews";
import { reviewsFor, type CityReviewAuthor } from "@/lib/city-reviews";
import "../reviews/reviews.css";
import "../HookVideo.css";
import "./city.css";

/* Building blocks for the six city pages' conversion layout (Trello
 * iPRDKjv8). They reuse the homepage's pieces: the same cards, teal icon
 * tiles, navy / cream / white surfaces and type. Copy always comes from the
 * page; these only lay it out. */

type Mode = "letterhead" | "working" | "sunken" | "civic" | "civic-deep";

/* ---------- Mono kicker + heading ---------- */

export function Kicker({ children }: { children?: ReactNode }) {
  if (!children) return null;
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
  /** Leave out for a heading with no label above it. */
  kicker?: string;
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
  kicker?: string;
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
  /** Icon tile; numbered cards pass `n` instead. */
  icon?: LucideIcon;
  /** Card number shown in place of the icon, e.g. "01". */
  n?: string;
  t: string;
  /** HTML string (existing copy with links) or JSX. */
  d: string | ReactNode;
  /** Short points under the text. */
  list?: string[];
  /** One link at the bottom of the card. */
  link?: { href: string; label: string };
  /** Makes the card's heading the link instead. */
  href?: string;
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
  kicker?: string;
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
              <li key={it.t} className={`city-card${it.n ? " city-card--numbered" : ""}`}>
                {it.n ? (
                  <span className="city-card-n" aria-hidden="true">{it.n}</span>
                ) : Icon ? (
                  <span className="city-card-ico" aria-hidden="true"><Icon size={22} strokeWidth={1.8} /></span>
                ) : null}
                <h3>
                  {it.href ? (
                    <Link href={it.href} className="city-card-title-link">
                      {it.t.replace(/\.$/, "")}
                      <span aria-hidden="true"> →</span>
                    </Link>
                  ) : (
                    it.t.replace(/\.$/, "")
                  )}
                </h3>
                <Body d={it.d} />
                {it.list && (
                  <ul className="city-card-list">
                    {it.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
                {it.link && (
                  <Link href={it.link.href} className="city-card-link">
                    {it.link.label}
                    <span aria-hidden="true"> →</span>
                  </Link>
                )}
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
  layout = "stacked",
}: {
  id?: string;
  kicker?: string;
  title?: string;
  lede?: string;
  /** "split": video on the left, text on the right on desktop; stacked on phones. */
  layout?: "stacked" | "split";
}) {
  const video = (
    <HookVideo
      src={VSL.src}
      previewSrc={VSL.preview}
      poster={VSL.poster}
      ctaLabel="Play the video, with sound"
      ctaSub=""
      preload="none"
      className="rcd-hook-video--feature"
    />
  );
  if (layout === "split") {
    return (
      <Section mode="civic-deep" id={id} className="city-video city-video--split" ariaLabelledby={`${id}-title`}>
        <Container>
          <div className="city-video-split">
            <div className="city-video-split-media fx-reveal">{video}</div>
            <CityHead id={`${id}-title`} kicker={kicker} title={title} lede={lede} />
          </div>
        </Container>
      </Section>
    );
  }
  return (
    <Section mode="civic-deep" id={id} className="city-video" ariaLabelledby={`${id}-title`}>
      <Container>
        <CityHead id={`${id}-title`} kicker={kicker} title={title} lede={lede} align="center" />
      </Container>
      <div className="city-video-frame fx-reveal">{video}</div>
    </Section>
  );
}

/* ---------- Google reviews ----------
 * Each city page shows only its own named reviews, full text, name and stars
 * (Trello SAGnZeN8, Brandon's Dec 20 comment). No review appears on more than
 * one city page, and there's no review-star schema. A review whose exact text
 * we don't have yet doesn't render; with none left, the section is skipped. */

const REVIEW_MONTH = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

function GoogleMark() {
  return (
    <svg className="rv-g" width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

export async function CityReviews({
  id = "reviews",
  kicker = "Google reviews",
  title = "What our clients say.",
  mode = "letterhead",
  authors,
  bare = false,
}: {
  id?: string;
  kicker?: string;
  title?: string;
  mode?: Mode;
  /** This page's reviewers, from Brandon's list. */
  authors: CityReviewAuthor[];
  /** No heading: the review belongs to the section above it. */
  bare?: boolean;
}) {
  const reviews = reviewsFor(authors);
  if (reviews.length === 0) return null;
  const live = await getGoogleReviews();
  const rating = (live?.rating ?? 5).toFixed(1);
  const profileUrl = live?.profileUrl ?? PROFILE_URL;
  const dark = mode === "civic" || mode === "civic-deep";

  return (
    <Section mode={mode} id={id} className="city-reviews" ariaLabelledby={bare ? undefined : `${id}-title`} ariaLabel={bare ? "Google review" : undefined}>
      <Container>
        {!bare && <CityHead id={`${id}-title`} kicker={kicker} title={title} />}
        <div className={`rv city-rv${dark ? " rv--dark" : ""}`}>
          <a className="rv-summary" href={profileUrl} target="_blank" rel="noopener noreferrer">
            <GoogleMark />
            <span className="rv-stars" aria-hidden="true">★★★★★</span>
            <span className="rv-summary-text">{rating} from Google reviews</span>
            <span className="rv-summary-arr" aria-hidden="true">→</span>
          </a>
          <ul className={`city-rv-list city-rv-list--${reviews.length} fx-stagger`}>
            {reviews.map((r) => (
              <li key={r.author}>
                <figure className="rv-card city-rv-card">
                  <div className="rv-card-top">
                    <span className="rv-stars" role="img" aria-label={`${r.rating} out of 5 stars`}>
                      {"★★★★★".slice(0, Math.round(r.rating))}
                    </span>
                    <GoogleMark />
                  </div>
                  <blockquote className="rv-card-text city-rv-text">
                    {r.text.split(/\n\n+/).map((p) => (
                      <p key={p.slice(0, 32)}>{p}</p>
                    ))}
                  </blockquote>
                  <figcaption className="rv-card-meta">
                    <strong>{r.author}</strong>
                    {r.publishTime && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <time dateTime={r.publishTime}>{REVIEW_MONTH.format(new Date(r.publishTime))}</time>
                      </>
                    )}
                    <a className="rv-card-link" href={r.url ?? profileUrl} target="_blank" rel="noopener noreferrer">
                      Read on Google<span className="sr-only">: review by {r.author}</span>
                    </a>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="rv-attribution">Reviews from Google Maps</p>
        </div>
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
  kicker?: string;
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
  points = [],
  rows,
}: {
  id?: string;
  title: string;
  points?: { t: string; d: ReactNode }[];
  /** Page-specific "Big agency / Us" pairs; replace both columns when given. */
  rows?: { them: string; us: string }[];
}) {
  const them = rows ? rows.map((r) => r.them) : BIG_AGENCY;
  return (
    <Section mode="civic" id={id} className="city-compare-section" ariaLabelledby={`${id}-title`}>
      <Container>
        <CityHead id={`${id}-title`} kicker="The difference" title={title} />
        <div className="city-compare fx-stagger">
          <div className="city-compare-card city-compare-card--them">
            <h3>A big agency</h3>
            <ul>
              {them.map((t) => (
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
              {rows
                ? rows.map((r) => (
                    <li key={r.us}>
                      <Check className="city-compare-ico" size={18} strokeWidth={2.6} aria-hidden="true" />
                      <span>{r.us}</span>
                    </li>
                  ))
                : points.map((p) => (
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
  id = "closing",
  kicker = "Next step",
  title,
  lede,
  cta = "Show me my options",
  href = "#options",
  context,
  steps,
  note,
  after,
  book = false,
  callButton = true,
  callPrefix,
}: {
  id?: string;
  kicker?: string;
  title: string;
  lede?: string;
  cta?: string;
  /** Where the button goes. City pages with the form use #options. */
  href?: string;
  context: string;
  /** Numbered "what happens next" steps above the buttons. */
  steps?: string[];
  /** A short line right under the buttons. */
  note?: ReactNode;
  after?: ReactNode;
  /** Adds "Prefer to talk? Pick a time" (the booking link). */
  book?: boolean;
  /** Set false when the page puts the number in `note` instead of a second button. */
  callButton?: boolean;
  /** Wording before the phone number, e.g. "Call ". */
  callPrefix?: string;
}) {
  return (
    <Section mode="civic-deep" id={id} className="rcd-cta-band section--bg-pop-river city-closing" ariaLabelledby={`${id}-title`}>
      <Container>
        <div className="rcd-cta-inner">
          <Kicker>{kicker}</Kicker>
          <h2 id={`${id}-title`} className="t-display-2 stc-closing-title">{title}</h2>
          {lede && <p className="t-lede">{lede}</p>}
          {steps && (
            <ol className="city-next city-closing-steps">
              {steps.map((t, i) => (
                <li key={t}>
                  <span className="city-next-n" aria-hidden="true">{i + 1}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          )}
          <div className="rcd-cta-actions stc-closing-actions">
            <Button href={href} size="lg" arrow>{cta}</Button>
            {book && (
              <BookCallLink context={context} className="btn btn-ghost btn-lg">
                Prefer to talk? Pick a time <span aria-hidden="true">→</span>
              </BookCallLink>
            )}
            {callButton && (
              <CallLink context={context} numberPrefix={callPrefix} className="btn btn-ghost btn-lg stc-closing-call" />
            )}
          </div>
          {note && <p className="city-closing-note">{note}</p>}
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

/* ---------- "Nearby areas we serve": one line near the bottom of every city page ----------
 * Brandon's Dec 20 neighbor links (Trello SAGnZeN8). Each entry can carry a
 * short lead-in, e.g. "Serving O'Fallon?". */

export function NearbyAreas({ links }: { links: { lead?: string; href: string; label: string }[] }) {
  return (
    <Section mode="letterhead" pad="tight" className="city-nearby" ariaLabel="Nearby areas we serve">
      <Container>
        <div className="city-nearby-row">
          <p className="city-nearby-label">Nearby areas we serve</p>
          <ul className="city-nearby-links">
            {links.map((l) => (
              <li key={l.href}>
                {l.lead && <>{l.lead}{" "}</>}
                <Link href={l.href}>
                  {l.label}
                  <span aria-hidden="true"> →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- A boxed aside: bold title, a line, then points ---------- */

export function CityBox({
  title,
  lede,
  items,
  ordered = false,
}: {
  title: string;
  lede?: string;
  items: ReactNode[];
  /** Numbered list (navy circles) instead of check marks. */
  ordered?: boolean;
}) {
  return (
    <aside className="city-box fx-reveal" aria-label={title}>
      <p className="city-box-title">{title}</p>
      {lede && <p className="city-box-lede">{lede}</p>}
      {ordered ? (
        <ol className="city-next city-box-list">
          {items.map((t, i) => (
            <li key={i}>
              <span className="city-next-n" aria-hidden="true">{i + 1}</span>
              <span>{t}</span>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="city-box-checks">
          {items.map((t, i) => (
            <li key={i}>
              <Check className="city-box-ico" size={18} strokeWidth={2.6} aria-hidden="true" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

/* ---------- Town chips (no descriptions) ---------- */

export function CityChips({
  id = "service-area",
  kicker = "Where we work",
  title,
  lede,
  towns,
  after,
}: {
  id?: string;
  kicker?: string;
  title: string;
  lede?: ReactNode;
  towns: string[];
  after?: ReactNode;
}) {
  return (
    <Section mode="sunken" id={id} className="city-chips-section" ariaLabelledby={`${id}-title`}>
      <Container>
        <div className="fx-reveal">
          <Kicker>{kicker}</Kicker>
          <h2 id={`${id}-title`} className="t-h2 city-title">{title}</h2>
          {lede && <p className="city-lede">{lede}</p>}
        </div>
        <ul className="city-chips fx-stagger" aria-label="Towns we serve">
          {towns.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {after}
      </Container>
    </Section>
  );
}
