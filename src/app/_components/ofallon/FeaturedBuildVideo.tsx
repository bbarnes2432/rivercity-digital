"use client";

import { useEffect, useRef, useState } from "react";

/* The Wellness Collective's hero, recorded from the live site with the cursor
 * moving across the background so its GL effect reacts (Trello cjfbwxvX).
 *
 * Shown inside a desktop browser frame: autoplay, muted, loop, playsinline,
 * loaded only when it scrolls into view. Phones (and visitors who ask for
 * reduced motion) only ever get the poster image; the video files are never
 * requested there. */

export default function FeaturedBuildVideo({
  mp4,
  webm,
  poster,
  label,
  url,
}: {
  mp4: string;
  webm: string;
  poster: string;
  label: string;
  /** Shown in the browser frame's address bar. */
  url: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const desktop = window.matchMedia("(min-width: 760px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!desktop || reduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.pause();
          return;
        }
        setLoad(true);
        video.play().catch(() => {});
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!load || !video) return;
    video.load();
    video.play().catch(() => {});
  }, [load]);

  return (
    <div className="ofl-browser">
      <div className="ofl-browser-bar" aria-hidden="true">
        <span className="ofl-browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="ofl-browser-url">{url}</span>
      </div>
      <div className="ofl-browser-screen">
        <video
          ref={ref}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={poster}
          width={1600}
          height={900}
          aria-label={label}
        >
          {load && (
            <>
              <source src={webm} type="video/webm" />
              <source src={mp4} type="video/mp4" />
            </>
          )}
        </video>
      </div>
    </div>
  );
}
