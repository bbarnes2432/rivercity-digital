"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";

/* The moving part of ReviewsCarousel. A native horizontal scroller, so
 * swiping on a phone and scrolling with a trackpad just work; on top of that
 * it drifts slowly to the left and loops. It stops while the pointer is over
 * it, while anything inside has focus, and for a few seconds after a swipe.
 * With reduced motion it never moves and the copies used for the loop are
 * hidden by CSS, leaving one static row. */

const SPEED = 28; // px per second: slow enough to read a card as it passes
const RESUME_AFTER_TOUCH = 3500;

export default function ReviewsTrack({ children, count }: { children: ReactNode; count: number }) {
  const scroller = useRef<HTMLDivElement>(null);
  const firstSet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scroller.current;
    const set = firstSet.current;
    if (!el || !set || count === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = 0;
    let pos = el.scrollLeft;
    let hovered = false;
    let focused = false;
    let touchedUntil = 0;
    let inView = false;

    const step = (t: number) => {
      raf = requestAnimationFrame(step);
      const dt = last ? Math.min(64, t - last) : 0;
      last = t;
      if (!inView || hovered || focused || t < touchedUntil) {
        pos = el.scrollLeft;
        return;
      }
      const loop = set.offsetWidth;
      pos += (SPEED * dt) / 1000;
      if (loop > 0 && pos >= loop) pos -= loop;
      el.scrollLeft = pos;
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    io.observe(el);

    const onEnter = () => { hovered = true; };
    const onLeave = () => { hovered = false; };
    const onFocusIn = () => { focused = true; };
    const onFocusOut = (e: FocusEvent) => {
      if (!el.contains(e.relatedTarget as Node | null)) focused = false;
    };
    const onTouch = () => { touchedUntil = performance.now() + RESUME_AFTER_TOUCH; };
    // Keep a swipe that runs past the copies inside the loop.
    const onScroll = () => {
      const loop = set.offsetWidth;
      if (loop > 0 && el.scrollLeft >= loop * 2) el.scrollLeft -= loop;
    };

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    el.addEventListener("touchstart", onTouch, { passive: true });
    el.addEventListener("touchmove", onTouch, { passive: true });
    el.addEventListener("wheel", onTouch, { passive: true });
    el.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
      el.removeEventListener("touchstart", onTouch);
      el.removeEventListener("touchmove", onTouch);
      el.removeEventListener("wheel", onTouch);
      el.removeEventListener("scroll", onScroll);
    };
  }, [count]);

  const items = Children.toArray(children);

  return (
    <div className="rv-scroller" ref={scroller} role="region" aria-label="Google reviews" tabIndex={0}>
      <div className="rv-track">
        <div className="rv-set" ref={firstSet}>{items}</div>
        {/* Copies that let the row loop. Hidden from assistive tech and from
            reduced-motion visitors, who get the single row above. */}
        <div className="rv-set rv-clone" aria-hidden="true" inert>{items}</div>
        <div className="rv-set rv-clone" aria-hidden="true" inert>{items}</div>
      </div>
    </div>
  );
}
