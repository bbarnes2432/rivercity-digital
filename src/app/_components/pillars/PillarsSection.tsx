import Link from "next/link";
import Section from "../Section";
import Container from "../Container";
import Pillars, { type Pillar } from "./Pillars";

/* Section wrapper for the 4 pillars: heading, the tabs/stack, then a short
 * closing block ("How they work together" / "Plus: ...") and the link to the
 * full Field Note. Copy always comes from the page. */

type Props = {
  id: string;
  /** Anchor on the pillars themselves, for a "The 4 pillars" jump link. */
  pillarsId?: string;
  mode?: "letterhead" | "working" | "sunken";
  className?: string;
  title: string;
  sub: string;
  intro: string[];
  pillars: Pillar[];
  after: { title: string; body: string[] };
  guide: { href: string; label: string };
};

export default function PillarsSection({
  id,
  pillarsId,
  mode = "working",
  className,
  title,
  sub,
  intro,
  pillars,
  after,
  guide,
}: Props) {
  return (
    <Section
      mode={mode}
      id={id}
      className={`pl-section${className ? " " + className : ""}`}
      ariaLabelledby={`${id}-title`}
    >
      <Container>
        <header className="pl-section-head fx-reveal">
          <h2 id={`${id}-title`} className="t-h2">{title}</h2>
          <p className="pl-section-sub">{sub}</p>
          {intro.map((t) => (
            <p key={t.slice(0, 32)} className="pl-section-intro">{t}</p>
          ))}
        </header>

        <Pillars pillars={pillars} id={pillarsId} />

        <div className="pl-after fx-reveal">
          <h3 className="pl-after-title">{after.title}</h3>
          <div className="pl-after-body">
            {after.body.map((t) => (
              <p key={t.slice(0, 32)}>{t}</p>
            ))}
            <Link href={guide.href} className="pl-guide-link">
              {guide.label} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
