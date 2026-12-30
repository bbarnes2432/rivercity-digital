import type { ReactNode } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import Section from "../Section";
import Container from "../Container";
import Button from "../Button";
import InViewVideo from "../InViewVideo";
import { CityHead } from "../city/City";
import type { SiteVideo } from "@/lib/videos";
import "./blocks.css";

/* Blocks shared by the St. Charles and Chesterfield hubs and
 * /ai-search-visibility (Brandon's Dec 30 2026 build document). They sit on
 * the city pages' look (city.css) and only lay out copy the page passes in. */

type Mode = "letterhead" | "working" | "sunken" | "civic" | "civic-deep";

/* ---------- Check-mark list ---------- */

export function CheckList({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`bl-checks${className ? " " + className : ""}`}>
      {items.map((t, i) => (
        <li key={i}>
          <Check size={20} strokeWidth={2.6} aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Heading and copy on the left, something beside it on the right ---------- */

export function Split({
  id,
  title,
  children,
  aside,
  mode = "working",
  align = "start",
}: {
  id: string;
  title: ReactNode;
  children: ReactNode;
  aside: ReactNode;
  mode?: Mode;
  align?: "start" | "center";
}) {
  return (
    <Section mode={mode} id={id} className="bl-split-section" ariaLabelledby={`${id}-title`}>
      <Container>
        <div className={`bl-split bl-split--${align}`}>
          <div className="bl-split-copy fx-reveal">
            <h2 id={`${id}-title`} className="t-h2 city-title">{title}</h2>
            {children}
          </div>
          <div className="bl-split-aside fx-reveal">{aside}</div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Things people type into ChatGPT ---------- */

export function PromptList({ items }: { items: string[] }) {
  return (
    <ul className="bl-prompts">
      {items.map((t) => (
        <li key={t}>“{t}”</li>
      ))}
    </ul>
  );
}

/* ---------- Voiceover video with the button directly under the player ---------- */

export function CtaVideo({
  id,
  kicker,
  title,
  line,
  video,
  label,
  cta,
  children,
  mode = "civic-deep",
}: {
  id: string;
  /** Small label above the heading. */
  kicker?: string;
  title: string;
  line: string;
  video: SiteVideo;
  /** Accessible name of the video. Defaults to the heading. */
  label?: string;
  cta: { href: string; label: string };
  /** Under the button: a short line, a link or the script. */
  children?: ReactNode;
  mode?: Mode;
}) {
  return (
    <Section mode={mode} id={id} className="city-video bl-video" ariaLabelledby={`${id}-title`}>
      <Container>
        <CityHead id={`${id}-title`} kicker={kicker} title={title} lede={line} align="center" />
      </Container>
      <div className="city-video-frame fx-reveal">
        <InViewVideo
          src={video.src}
          poster={video.poster}
          captions={video.captions}
          label={label ?? title}
          className="rcd-hook-video--feature"
        />
      </div>
      <Container>
        <div className="bl-video-under">
          <Button href={cta.href} size="lg" arrow>{cta.label}</Button>
          {children}
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Two-or-more-column text table ---------- */

export function TextTable({
  head,
  rows,
  caption,
  className,
}: {
  head: string[];
  rows: ReactNode[][];
  /** Read by screen readers only. */
  caption: string;
  className?: string;
}) {
  return (
    <div className={`bl-table-wrap${className ? " " + className : ""}`}>
      <table className="bl-table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) =>
                j === 0 ? (
                  <th key={j} scope="row">{c}</th>
                ) : (
                  <td key={j}>{c}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Text link with an arrow ---------- */

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="bl-link">
      {children}
      <span aria-hidden="true"> →</span>
    </Link>
  );
}
