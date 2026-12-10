"use client";

import { useEffect, useRef } from "react";

/* The river thread (brand kit): one line that runs from the hero down to the
 * final button and draws itself as you scroll. It passes through every
 * element marked data-thread="x,y" (fractions of that element's box), in
 * page order, and lights the step dots marked data-thread-dot as it reaches
 * them. Hidden on narrow screens, where it would cross the text. */
export default function RiverThread() {
  const svg = useRef<SVGSVGElement>(null);
  const line = useRef<SVGPathElement>(null);
  const guide = useRef<SVGPathElement>(null);

  useEffect(() => {
    const root = svg.current?.parentElement;
    if (!root || !line.current || !guide.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let samples: [number, number][] = [], total = 0, dots: { el: HTMLElement; y: number }[] = [], tick = 0;

    const layout = () => {
      const rr = root.getBoundingClientRect();
      const pts: [number, number][] = [];
      root.querySelectorAll<HTMLElement>("[data-thread]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const [fx, fy] = el.dataset.thread!.split(",").map(Number);
        pts.push([r.left - rr.left + r.width * fx, r.top - rr.top + r.height * fy]);
      });
      if (pts.length < 2) return;
      let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
        const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
        const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
      }
      svg.current!.style.height = `${root.scrollHeight}px`;
      line.current!.setAttribute("d", d);
      guide.current!.setAttribute("d", d);
      total = line.current!.getTotalLength();
      line.current!.style.strokeDasharray = `${total} ${total}`;
      samples = [];
      for (let i = 0; i <= 600; i++) {
        const L = (total * i) / 600;
        samples.push([L, line.current!.getPointAtLength(L).y]);
      }
      dots = Array.from(root.querySelectorAll<HTMLElement>("[data-thread-dot]")).map((el) => {
        const r = el.getBoundingClientRect();
        return { el, y: r.top - rr.top + r.height / 2 };
      });
      update();
    };
    const update = () => {
      tick = 0;
      const target = window.innerHeight * 0.62 - root.getBoundingClientRect().top;
      let L = 0;
      if (reduce) L = total;
      else for (const s of samples) if (s[1] <= target) L = Math.max(L, s[0]);
      line.current!.style.strokeDashoffset = String(total - L);
      for (const d of dots) d.el.classList.toggle("is-on", reduce || d.y <= target);
    };
    const onScroll = () => { if (!tick) tick = requestAnimationFrame(update); };

    const ro = new ResizeObserver(() => layout());
    ro.observe(root);
    window.addEventListener("scroll", onScroll, { passive: true });
    const late = window.setTimeout(layout, 800);
    layout();
    return () => {
      ro.disconnect();
      window.clearTimeout(late);
      cancelAnimationFrame(tick);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <svg ref={svg} className="rh-thread" aria-hidden="true">
      <defs>
        <linearGradient id="rh-tg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#7FD3DC" />
          <stop offset=".5" stopColor="#3A9FAB" />
          <stop offset="1" stopColor="#7FD3DC" />
        </linearGradient>
      </defs>
      <path ref={guide} className="rh-thread-guide" d="" />
      <path ref={line} className="rh-thread-line" d="" />
    </svg>
  );
}
