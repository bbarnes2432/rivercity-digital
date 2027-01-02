"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import CallLink from "./CallLink";

const SERVICES = [
  { href: "/ai-search-visibility", label: "AI Search Visibility", desc: "Be the answer ChatGPT, Gemini and Perplexity give." },
  { href: "/local-seo-optimization", label: "Local SEO", desc: "Get found on Google, Maps and AI search." },
  { href: "/website-design", label: "Website Design", desc: "Custom websites that make contacting you easy." },
  { href: "/digital-marketing", label: "Digital Marketing", desc: "Google Ads, Meta, social and email — managed personally." },
];

type Props = {
  /** Use light text/colors over dark hero overlap. Defaults to dark text on cream. */
  overlayMode?: "light-on-dark" | "dark-on-light";
  primaryHref?: string;
  primaryLabel?: string;
  sectionLinks?: { href: string; label: string }[];
  brandHref?: string;
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Nav({ overlayMode = "light-on-dark", primaryHref = "/contact", primaryLabel = "Show Me My Options", sectionLinks, brandHref = "/" }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const ddCloseTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const drawerPanelRef = useRef<HTMLDivElement | null>(null);
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 8);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  /* Focus trap for the mobile drawer. When opened, move focus inside the panel
   * and cycle Tab within it. When closed, restore focus to the hamburger. */
  useEffect(() => {
    if (!drawerOpen) return;
    const panel = drawerPanelRef.current;
    if (!panel) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    // Captured now so the cleanup doesn't read a ref that may have changed.
    // The hamburger is unconditionally rendered, so this is the same node.
    const trigger = menuTriggerRef.current;
    drawerCloseRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusables = panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey) {
        if (active === first || !panel.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      // Restore focus to whatever opened the drawer (the hamburger button).
      if (trigger) trigger.focus();
      else if (previouslyFocused?.focus) previouslyFocused.focus();
    };
  }, [drawerOpen]);

  /* Close both menus on navigation. Adjusted during render rather than from an
   * effect so the new route never paints with the drawer still open. */
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setDrawerOpen(false);
    setDdOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDdOpen(false);
        setDrawerOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const isCurrent = (href: string) => pathname === href;
  const isOnService = SERVICES.some((s) => s.href === pathname);
  // Use native fragment navigation for paid-page logos, including repeated clicks.
  const BrandLink = brandHref.includes("#") ? "a" : Link;

  return (
    <>
      <nav
        className="rcd-nav"
        data-elevated={scrolled}
        data-overlay={overlayMode}
        aria-label="Primary"
      >
        <div className="rcd-nav-inner container">
          <BrandLink href={brandHref} className="rcd-nav-brand" aria-label={sectionLinks ? "River City Digital — back to top" : "River City Digital home"}>
            <Image
              src={overlayMode === "dark-on-light" ? "/assets/river-city-digital-logo-navy.webp" : "/assets/river-city-digital-logo-white.webp"}
              alt="River City Digital Co."
              width={280}
              height={24}
              priority
              sizes="280px"
            />
          </BrandLink>

          <ul className="rcd-nav-links">
            {sectionLinks ? sectionLinks.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>) : <>
            <li>
              <Link href="/about" aria-current={isCurrent("/about") ? "page" : undefined}>
                About
              </Link>
            </li>
            <li
              className={`rcd-nav-dd${ddOpen ? " open" : ""}`}
              onMouseEnter={() => {
                if (ddCloseTimer.current) clearTimeout(ddCloseTimer.current);
                setDdOpen(true);
              }}
              onMouseLeave={() => {
                if (ddCloseTimer.current) clearTimeout(ddCloseTimer.current);
                ddCloseTimer.current = setTimeout(() => setDdOpen(false), 180);
              }}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={ddOpen}
                data-active={isOnService || undefined}
                onClick={(e) => {
                  e.stopPropagation();
                  setDdOpen((o) => !o);
                }}
              >
                Services <span className="chev" aria-hidden="true" />
              </button>
              <div className="rcd-nav-dd-menu" role="menu">
                {SERVICES.map((s) => (
                  <Link key={s.href} href={s.href} role="menuitem" className="rcd-nav-dd-item">
                    <span className="rcd-nav-dd-label">{s.label}</span>
                    <span className="rcd-nav-dd-desc">{s.desc}</span>
                  </Link>
                ))}
              </div>
            </li>
            <li>
              <Link href="/service-areas" aria-current={isCurrent("/service-areas") ? "page" : undefined}>
                Service Areas
              </Link>
            </li>
            <li>
              <Link href="/contact" aria-current={isCurrent("/contact") ? "page" : undefined}>
                Contact
              </Link>
            </li>
            </>}
          </ul>

          {/* The number sits left of the main button so the cheapest
              action to take is also the first one read. Desktop only — this
              whole block is display:none under 1180px, where the call shortcut
              is the sticky bar instead. */}
          <div className="rcd-nav-cta">
            <CallLink context="nav" className="rcd-nav-call" />
            <Button href={primaryHref} size="sm" arrow>{primaryLabel}</Button>
          </div>

          <button
            type="button"
            ref={menuTriggerRef}
            className="rcd-nav-menu-btn"
            aria-label="Toggle menu"
            aria-expanded={drawerOpen}
            aria-controls="rcd-mobile-drawer"
            onClick={() => setDrawerOpen((o) => !o)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        id="rcd-mobile-drawer"
        className={`rcd-drawer${drawerOpen ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
      >
        <div className="rcd-drawer-scrim" onClick={() => setDrawerOpen(false)} aria-hidden="true" />
        <div className="rcd-drawer-panel" ref={drawerPanelRef}>
          <div className="rcd-drawer-head">
            <BrandLink href={brandHref} className="rcd-drawer-brand" onClick={() => setDrawerOpen(false)}>
              <Image
                src="/assets/river-city-digital-logo-white.webp"
                alt="River City Digital"
                width={240}
                height={21}
                sizes="240px"
              />
            </BrandLink>
            <button
              type="button"
              ref={drawerCloseRef}
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
              className="rcd-drawer-close"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <nav className="rcd-drawer-nav" aria-label="Mobile">
            {sectionLinks ? sectionLinks.map(link => <a key={link.href} href={link.href} onClick={() => setDrawerOpen(false)}>{link.label}</a>) : <>
            <Link href="/about" onClick={() => setDrawerOpen(false)}>About</Link>
            <p className="rcd-drawer-section-label">Services</p>
            {SERVICES.map((s) => (
              <Link key={s.href} href={s.href} onClick={() => setDrawerOpen(false)}>
                {s.label}
              </Link>
            ))}
            <Link href="/service-areas" onClick={() => setDrawerOpen(false)}>Service Areas</Link>
            <Link href="/contact" onClick={() => setDrawerOpen(false)}>Contact</Link>
            </>}
          </nav>

          <div className="rcd-drawer-foot">
            <Button href={primaryHref} size="lg" arrow className="rcd-drawer-cta" onClick={() => setDrawerOpen(false)}>{primaryLabel}</Button>
            <a href="mailto:hello@rivercitydigitalco.com" className="rcd-drawer-mail">
              hello@rivercitydigitalco.com
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
