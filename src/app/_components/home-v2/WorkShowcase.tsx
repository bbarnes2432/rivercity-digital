"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BUILDS } from "./data";

/* "Watch them scroll": on wide screens the section pins and page scroll moves
 * the builds sideways; on phones it is a swipeable row. The phone frame in
 * focus scrolls its real full-page capture from top to bottom. */
export default function WorkShowcase() {
  const outer = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [pinH, setPinH] = useState(0);
  const [cur, setCur] = useState(0);
  const n = BUILDS.length;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let maxX = 0, pinned = false, tick = 0;

    const layout = () => {
      const t = track.current, v = view.current;
      if (!t || !v) return;
      t.style.transform = "";
      maxX = Math.max(0, t.scrollWidth - v.clientWidth);
      pinned = window.innerWidth >= 960 && window.innerHeight >= 620 && !reduce;
      setPinH(pinned ? window.innerHeight + maxX : 0);
      update();
    };
    const update = () => {
      tick = 0;
      const t = track.current, o = outer.current, v = view.current;
      if (!t || !o || !v) return;
      let p: number;
      if (pinned) {
        const r = o.getBoundingClientRect();
        p = Math.min(1, Math.max(0, -r.top / Math.max(1, o.offsetHeight - window.innerHeight)));
        t.style.transform = `translate3d(${(-p * maxX).toFixed(1)}px,0,0)`;
      } else {
        p = v.scrollLeft / Math.max(1, v.scrollWidth - v.clientWidth);
      }
      setCur(Math.round(p * (n - 1)));
    };
    const onScroll = () => { if (!tick) tick = requestAnimationFrame(update); };

    layout();
    const late = window.setTimeout(layout, 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    const v = view.current;
    v?.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(late);
      cancelAnimationFrame(tick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      v?.removeEventListener("scroll", onScroll);
    };
  }, [n]);

  return (
    <div ref={outer} className="rh-work-outer" style={pinH ? { height: pinH } : undefined}>
      <div className={`rh-work-pin${pinH ? " is-pinned" : ""}`}>
        <div className="rh-wrap rh-work-head">
          <div>
            <h2 className="rh-h2">Real businesses.<span>Watch them scroll, top to bottom.</span></h2>
          </div>
          <div className="rh-work-count" aria-hidden="true">
            <span className="rh-work-num">{String(cur + 1).padStart(2, "0")}</span>
            <span className="rh-work-of">/ {String(n).padStart(2, "0")}</span>
            <span className="rh-work-bar"><i style={{ width: `${((cur + 1) / n) * 100}%` }} /></span>
          </div>
        </div>
        <div ref={view} className="rh-work-view">
          <div ref={track} className="rh-work-track">
            {BUILDS.map((b, i) => {
              // Shown about 253px wide: scroll the capture's full height, slower for longer pages.
              const dur = Math.max(10, ((253 * b.h) / 560 - 540) / 110).toFixed(1);
              return (
                <article key={b.id} className={`rh-build${i === cur ? " is-live" : ""}`}>
                  <div className="rh-device">
                    <div className="rh-screen">
                      {/* eslint-disable-next-line @next/next/no-img-element -- 16,000px-tall capture, animated by CSS */}
                      <img src={`/assets/builds/build-${b.id}.webp`} alt={`The ${b.name} website on a phone`} width={560} height={b.h} loading="lazy" decoding="async" style={{ ["--dur" as string]: `${dur}s` }} />
                    </div>
                  </div>
                  <div className="rh-build-copy">
                    <h3>{b.name}</h3>
                    <p className="rh-build-meta">{b.meta}</p>
                    <ul>
                      {b.calls.map((c) => <li key={c}>{c}</li>)}
                    </ul>
                    <a className="rh-visit" href={b.url} target="_blank" rel="noopener noreferrer">Visit the live site <span aria-hidden="true">↗</span></a>
                  </div>
                </article>
              );
            })}
            <div className="rh-build-end">
              <p>Seen enough to start a conversation?</p>
              <Link href="/work" className="rh-ghost">See all our work <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
