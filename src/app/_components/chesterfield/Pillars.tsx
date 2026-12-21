"use client";

import { useRef, useState, type KeyboardEvent } from "react";

/* The 4 pillars on /marketing-agency-chesterfield-mo (Trello ikhEToaY, "Reading layout").
 *
 * Desktop: four tabs, 01 to 04, one panel at a time.
 * Phones: the tabs are hidden and all four pillars stack; each shows its
 * visible part, and "See what we do" opens on tap.
 *
 * Every panel, including the closed "See what we do" text, is rendered on the
 * server into the HTML (CSS only hides inactive panels on desktop), so Google
 * reads all of it without running this script. */

/* Bullets carry a bold lead-in, written as "Lead-in words|rest of the line"
 * (Brandon, Dec 7: bold the first few words, same as St. Charles). */
function Lead({ text }: { text: string }) {
  const i = text.indexOf("|");
  if (i < 0) return <>{text}</>;
  return (
    <>
      <strong>{text.slice(0, i)}</strong>{" "}{text.slice(i + 1)}
    </>
  );
}

export type Pillar = {
  id: string;
  n: string;
  label: string;
  /** Extra words after the label, e.g. "(on-site SEO)". */
  note?: string;
  visible: string[];
  signs: string[];
  callout?: { title: string; body: string[] };
  does: string[];
  /** One string, or short paragraphs (the first gets the bold label). */
  example: string | string[];
};

export default function Pillars({
  pillars,
  exampleLabel = "Chesterfield example:",
  layout = "tabs",
}: {
  pillars: Pillar[];
  exampleLabel?: string;
  /** "grid" (O'Fallon, Trello cjfbwxvX): all four as a 2x2 grid on desktop,
   *  no tabs. Phones stack the same way in both layouts. */
  layout?: "tabs" | "grid";
}) {
  const grid = layout === "grid";
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = pillars.length - 1;
    let next = -1;
    if (e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className={`chf-pillars${grid ? " chf-pillars--grid" : ""}`} id="pillars">
      {!grid && (
      <div className="chf-pillar-tabs" role="tablist" aria-label="The 4 pillars of local SEO">
        {pillars.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${p.id}-tab`}
            aria-controls={p.id}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            className="chf-pillar-tab"
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="chf-pillar-tab-n">{p.n}</span>
            <span className="chf-pillar-tab-label">{p.label}</span>
          </button>
        ))}
      </div>
      )}

      {pillars.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
          role={grid ? undefined : "tabpanel"}
          aria-labelledby={grid ? undefined : `${p.id}-tab`}
          className="chf-pillar"
          data-active={grid ? true : active === i}
        >
          <h3 className="chf-pillar-title">
            <span className="chf-pillar-n">{p.n}</span>
            <span aria-hidden="true"> · </span>
            {p.label}
            {p.note && <span className="chf-pillar-note"> {p.note}</span>}
          </h3>

          <div className="chf-pillar-grid">
            <div className="chf-pillar-main">
              <div className="chf-pillar-visible">
                {p.visible.map((v) => (
                  <p key={v.slice(0, 32)}>{v}</p>
                ))}
              </div>

              {p.callout && (
                <aside className="chf-pillar-callout" aria-label={p.callout.title}>
                  <p className="chf-pillar-callout-title">{p.callout.title}</p>
                  {p.callout.body.map((b) => (
                    <p key={b.slice(0, 32)}>{b}</p>
                  ))}
                </aside>
              )}

              <details className="chf-pillar-more">
                <summary>
                  <span>See what we do</span>
                  <span className="chf-pillar-caret" aria-hidden="true">▾</span>
                </summary>
                <div className="chf-pillar-more-body">
                  <ul>
                    {p.does.map((d) => (
                      <li key={d}>
                        <Lead text={d} />
                      </li>
                    ))}
                  </ul>
                  <div className="chf-pillar-example">
                    {(Array.isArray(p.example) ? p.example : [p.example]).map((t, j) => (
                      <p key={t.slice(0, 32)}>
                        {j === 0 && (
                          <>
                            <strong>{exampleLabel}</strong>{" "}
                          </>
                        )}
                        {t}
                      </p>
                    ))}
                  </div>
                </div>
              </details>
            </div>

            <div className="chf-pillar-signs">
              <p className="chf-pillar-signs-label">Signs it&rsquo;s holding you back:</p>
              <ul>
                {p.signs.map((s) => (
                  <li key={s}>
                    <span className="chf-check" aria-hidden="true">✓</span>
                    <span>
                      <Lead text={s} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
