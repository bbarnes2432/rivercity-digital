"use client";

import { useRef } from "react";
import { REVIEWS_A, REVIEWS_B } from "./data";

type Review = { q: string; who: string; biz: string };

const Stars = () => <span className="rh-rv-stars" aria-label="5 out of 5 stars">★★★★★</span>;

function Card({ r, hidden }: { r: Review; hidden?: boolean }) {
  return (
    <figure className="rh-rv" aria-hidden={hidden || undefined}>
      <Stars />
      <blockquote>“{r.q}”</blockquote>
      <figcaption><strong>{r.who}</strong>{r.biz && <span>{r.biz}</span>}</figcaption>
    </figure>
  );
}

/* Two rows drift in opposite directions; moving the mouse across the section
 * steers them, hovering pauses. The duplicate cards that make the loop
 * seamless are hidden from screen readers. */
export default function ReviewRows() {
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const fx = (e.clientX - r.left) / r.width - 0.5;
    if (a.current) a.current.style.transform = `translateX(${(-fx * 220).toFixed(0)}px)`;
    if (b.current) b.current.style.transform = `translateX(${(fx * 220).toFixed(0)}px)`;
  };
  const leave = () => {
    if (a.current) a.current.style.transform = "";
    if (b.current) b.current.style.transform = "";
  };

  const row = (list: readonly Review[], cls: string, ref: React.RefObject<HTMLDivElement | null>) => (
    <div className="rh-follow" ref={ref}>
      <div className={`rh-mq ${cls}`}>
        {[0, 1, 2].flatMap((k) => list.map((r) => <Card key={`${k}-${r.who}`} r={r} hidden={k > 0} />))}
      </div>
    </div>
  );

  return (
    <div className="rh-mqwrap" onPointerMove={move} onPointerLeave={leave}>
      {row(REVIEWS_A, "", a)}
      {row(REVIEWS_B, "rh-mq--rev", b)}
    </div>
  );
}
