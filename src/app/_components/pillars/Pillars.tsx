"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

/* The four pillars of SEO, used by /marketing-agency-st-charles-mo and
 * /local-seo-optimization (Brandon, Trello gkww8j3d, Dec 6).
 *
 * Desktop: four tabs (01-04), one pillar showing at a time.
 * Phones and tablets: the tabs are hidden and all four pillars stack.
 *
 * Every pillar is rendered on the server, and the "See what we do" part is a
 * plain <details>, so all of the text is in the HTML for Google even while it
 * is collapsed or on an inactive tab. The tabs only toggle a data attribute. */

/** A bullet with a bold lead-in: `b` is bold, `t` follows it. */
export type PillarBullet = { b: string; t: string };

export type Pillar = {
  num: string;
  name: string;
  /** Extra words after the name, e.g. "(on-site SEO)". */
  note?: string;
  /** Visible copy, one entry per short paragraph. */
  intro: string[];
  signs: PillarBullet[];
  callout?: { title: string; body: string[] };
  does: PillarBullet[];
  /** Closing line inside "See what we do": label in bold, then the text. */
  example: { label: string; text: string[] };
};

function Bullets({ items, className }: { items: PillarBullet[]; className: string }) {
  return (
    <ul className={className}>
      {items.map((it) => (
        <li key={it.b}>
          <strong>{it.b}</strong> {it.t}
        </li>
      ))}
    </ul>
  );
}

export default function Pillars({ pillars, id }: { pillars: Pillar[]; id?: string }) {
  const [active, setActive] = useState(0);
  const base = useId().replace(/:/g, "");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % pillars.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + pillars.length) % pillars.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = pillars.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="pl" id={id}>
      <div className="pl-tabs" role="tablist" aria-label="The 4 pillars">
        {pillars.map((p, i) => (
          <button
            key={p.num}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            className="pl-tab"
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="pl-tab-num">{p.num}</span>
            <span className="pl-tab-name">{p.name}</span>
          </button>
        ))}
      </div>

      <div className="pl-panels">
        {pillars.map((p, i) => (
          <article
            key={p.num}
            id={`${base}-panel-${i}`}
            className="pl-panel"
            data-active={active === i ? "true" : undefined}
            aria-labelledby={`${base}-h-${i}`}
          >
            <header className="pl-head">
              <span className="pl-num" aria-hidden="true">{p.num}</span>
              <h3 id={`${base}-h-${i}`} className="pl-name">
                <span className="pl-name-num">{p.num} · </span>
                {p.name}
                {p.note && <span className="pl-name-note"> {p.note}</span>}
              </h3>
            </header>

            <div className="pl-body">
              {p.intro.map((t) => (
                <p key={t.slice(0, 32)} className="pl-intro">{t}</p>
              ))}

              <p className="pl-label">Signs it&rsquo;s holding you back:</p>
              <Bullets items={p.signs} className="pl-signs" />

              {p.callout && (
                <aside className="pl-callout" aria-label={p.callout.title}>
                  <p className="pl-callout-title">{p.callout.title}</p>
                  {p.callout.body.map((t) => (
                    <p key={t.slice(0, 32)}>{t}</p>
                  ))}
                </aside>
              )}

              <details className="pl-more">
                <summary>
                  <span>See what we do</span>
                  <span className="pl-more-icon" aria-hidden="true">▾</span>
                </summary>
                <div className="pl-more-body">
                  <Bullets items={p.does} className="pl-does" />
                  <div className="pl-example">
                    {p.example.text.map((t, j) => (
                      <p key={t.slice(0, 32)}>
                        {j === 0 && <strong>{p.example.label}</strong>} {t}
                      </p>
                    ))}
                  </div>
                </div>
              </details>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
