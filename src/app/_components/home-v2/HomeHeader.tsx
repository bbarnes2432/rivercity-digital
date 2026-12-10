"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CallLink from "../CallLink";
import BookCallLink from "../BookCallLink";
import { SERVICES } from "./data";

const ABOUT = [
  { href: "/about", label: "About us", desc: "A family-owned team. You work with the people doing the work." },
  { href: "/service-areas", label: "Service areas", desc: "Where we meet clients in person." },
  { href: "/notes", label: "Field notes", desc: "What we’re seeing in Google and AI search." },
];

type Menu = "services" | "about" | null;

/* The new homepage's own header. Dark glass over the hero, paper-colored
 * while a light section sits under it. Every link is an existing URL. */
export default function HomeHeader() {
  const [open, setOpen] = useState<Menu>(null);
  const [drawer, setDrawer] = useState(false);
  const [light, setLight] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = (ref.current?.offsetHeight ?? 72) / 2;
      const hit = Array.from(document.querySelectorAll<HTMLElement>("[data-tone='light']")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= y && r.bottom >= y;
      });
      setLight(hit);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("click", close); document.removeEventListener("keydown", close); };
  }, [open]);

  useEffect(() => {
    document.documentElement.style.overflow = drawer ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [drawer]);

  const toggle = (m: Menu) => setOpen((cur) => (cur === m ? null : m));

  return (
    <>
    <header ref={ref} className={`rh-header${light && !drawer ? " is-light" : ""}`}>
      <Link href="/" className="rh-logo" aria-label="River City Digital home">
        {/* eslint-disable-next-line @next/next/no-img-element -- inline SVG logo pair, swapped by CSS */}
        <img className="rh-logo-w" src="/assets/logo-white.svg" alt="" width={190} height={31} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="rh-logo-n" src="/assets/logo-black.svg" alt="" width={190} height={31} />
      </Link>

      <nav className="rh-nav" aria-label="Main">
        <div className="rh-nav-item">
          <button type="button" aria-expanded={open === "services"} aria-controls="rh-menu-services" onClick={() => toggle("services")}>
            Services <span className="rh-caret" aria-hidden="true" />
          </button>
          <div id="rh-menu-services" className="rh-menu rh-menu--wide" hidden={open !== "services"}>
            {SERVICES.map((s) => (
              <Link key={s.href} href={s.href} className="rh-menu-link" onClick={() => setOpen(null)}>
                <strong>{s.title}</strong>
                <span>{s.menu}</span>
              </Link>
            ))}
          </div>
        </div>
        <Link href="/work">Work</Link>
        <div className="rh-nav-item">
          <button type="button" aria-expanded={open === "about"} aria-controls="rh-menu-about" onClick={() => toggle("about")}>
            About <span className="rh-caret" aria-hidden="true" />
          </button>
          <div id="rh-menu-about" className="rh-menu" hidden={open !== "about"}>
            {ABOUT.map((s) => (
              <Link key={s.href} href={s.href} className="rh-menu-link" onClick={() => setOpen(null)}>
                <strong>{s.label}</strong>
                <span>{s.desc}</span>
              </Link>
            ))}
          </div>
        </div>
        <Link href="/contact">Contact</Link>
      </nav>

      <div className="rh-header-actions">
        <CallLink context="home-header" className="rh-header-phone" icon={false} />
        <BookCallLink context="home-header" className="rh-btn rh-btn--sm">Book a free call</BookCallLink>
        <button type="button" className="rh-burger" aria-expanded={drawer} aria-controls="rh-drawer" aria-label={drawer ? "Close menu" : "Open menu"} onClick={() => setDrawer((d) => !d)}>
          <span /><span />
        </button>
      </div>
    </header>

    {/* Outside the header: its backdrop-filter would otherwise trap this fixed panel inside the 76px bar. */}
    <div id="rh-drawer" className="rh-drawer" hidden={!drawer}>
        <p className="rh-drawer-label">Services</p>
        {SERVICES.map((s) => <Link key={s.href} href={s.href} onClick={() => setDrawer(false)}>{s.title}</Link>)}
        <p className="rh-drawer-label">Company</p>
        <Link href="/work" onClick={() => setDrawer(false)}>Work</Link>
        {ABOUT.map((s) => <Link key={s.href} href={s.href} onClick={() => setDrawer(false)}>{s.label}</Link>)}
        <Link href="/contact" onClick={() => setDrawer(false)}>Contact</Link>
        <div className="rh-drawer-actions">
          <BookCallLink context="home-drawer" className="rh-btn">Book a free call</BookCallLink>
          <CallLink context="home-drawer" className="rh-ghost" />
        </div>
    </div>
    </>
  );
}
