"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./HookVideo.css";

type Props = {
  src: string;
  poster: string;
  /** WebVTT captions, shown from the start. */
  captions: string;
  /** Accessible name of the video. */
  label: string;
  className?: string;
};

/**
 * The voiceover videos (Brandon, Dec 30 2026): home, AI search, Chesterfield,
 * Local SEO and the city pages. Same player frame as HookVideo, but
 * it starts by itself: muted, captions on, once it scrolls into view. Until
 * then only the cover is on the page and nothing of the video is requested.
 * It never loops and pauses when it leaves the screen. "Tap for sound" unmutes
 * it and starts over from 0:00 with the browser's own controls.
 *
 * With reduced motion, or when the browser refuses to autoplay, it stays on
 * the cover with a play button instead.
 */
export default function InViewVideo({ src, poster, captions, label, className }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  /** The video element only gets its files once this is true. */
  const [armed, setArmed] = useState(false);
  const [started, setStarted] = useState(false);
  const [sound, setSound] = useState(false);
  const [paused, setPaused] = useState(true);
  /** Autoplay isn't allowed: offer a play button on the cover. */
  const [manual, setManual] = useState(false);
  const stoppedByVisitor = useRef(false);
  const stoppedByScroll = useRef(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const v = videoRef.current;
        if (!v) return;
        if (!entry.isIntersecting) {
          if (!v.paused) {
            stoppedByScroll.current = true;
            v.pause();
          }
          return;
        }
        if (stoppedByScroll.current) {
          stoppedByScroll.current = false;
          v.play().catch(() => {});
          return;
        }
        if (reduced) {
          setManual(true);
          return;
        }
        if (stoppedByVisitor.current || v.ended || v.currentTime > 0) return;
        setArmed(true);
      },
      { threshold: 0.4 },
    );
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  /* First start: muted. The source is set by hand, never as a prop: setting it
     twice would restart the file. */
  useEffect(() => {
    const v = videoRef.current;
    if (!armed || !v || sound) return;
    if (!v.getAttribute("src")) v.src = src;
    v.muted = true;
    v.play().catch(() => setManual(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when the source arrives
  }, [armed]);

  const playWithSound = () => {
    const v = videoRef.current;
    if (!v) return;
    /* The tap has to start playback itself or iOS keeps the sound off, so set
       the source here when nothing has yet. */
    if (!v.getAttribute("src")) v.src = src;
    stoppedByVisitor.current = false;
    v.muted = false;
    v.controls = true;
    if (v.currentTime > 0) v.currentTime = 0;
    v.play().catch(() => {});
    setArmed(true);
    setSound(true);
    setManual(false);
    v.focus({ preventScroll: true });
  };

  const togglePause = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      stoppedByVisitor.current = false;
      v.play().catch(() => {});
    } else {
      stoppedByVisitor.current = true;
      v.pause();
    }
  };

  return (
    <div ref={wrapRef} className={`rcd-hook-video rcd-inview-video${className ? " " + className : ""}`} data-started={started} data-sound={sound}>
      <video
        ref={videoRef}
        className="rcd-hook-video-el"
        playsInline
        preload="none"
        aria-label={label}
        onPlaying={() => {
          setStarted(true);
          setPaused(false);
        }}
        onPause={() => setPaused(true)}
      >
        {armed && <track kind="captions" src={captions} srcLang="en" label="English" default />}
      </video>

      {!started && (
        <Image src={poster} alt="" fill loading="lazy" sizes="(max-width: 1466px) 90vw, 1320px" className="rcd-inview-video-cover" />
      )}

      {!sound && (manual || started) && (
        <button type="button" className="rcd-inview-video-sound" onClick={playWithSound}>
          <span className="rcd-inview-video-sound-ico" aria-hidden="true">
            {manual && !started ? (
              <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            ) : (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
                <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                <path d="M18.5 5.5a9 9 0 0 1 0 13" />
              </svg>
            )}
          </span>
          <span>Tap for sound</span>
        </button>
      )}

      {!sound && started && (
        <button type="button" className="rcd-inview-video-pause" onClick={togglePause} aria-label={paused ? "Play video" : "Pause video"}>
          {paused ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
          )}
        </button>
      )}
    </div>
  );
}
