import Link from "next/link";
import Image from "next/image";
import CallLink from "./CallLink";
import NewsletterForm from "./NewsletterForm";
import XLink from "./XLink";

const SERVICES = [
  { href: "/ai-search-visibility", label: "AI Search Visibility" },
  { href: "/local-seo-optimization", label: "Local SEO" },
  { href: "/website-design", label: "Website Design" },
  { href: "/digital-marketing", label: "Digital Marketing" },
];

const COMPANY = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Selected Work" },
  { href: "/notes", label: "Field Notes" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const LEGAL = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-use", label: "Terms of Use" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="rcd-footer">
      {/* Prelude */}
      <div className="rcd-footer-prelude">
        <div className="container">
          <p className="rcd-footer-tagline t-display-2">
            Be the business they find.<br />The one they choose.
          </p>
        </div>
      </div>

      {/* Newsletter */}
      <div className="rcd-footer-news">
        <div className="container rcd-footer-news-inner">
          <div className="rcd-footer-news-copy">
            <p className="rcd-footer-news-eyebrow">Field Notes · One email a month</p>
            <p className="rcd-footer-news-lede">
              What we&apos;re seeing in local search, what we&apos;re working on, the occasional
              rant. No pitches.
            </p>
          </div>
          <NewsletterForm source="footer" layout="compact" />
        </div>
      </div>

      <div className="container rcd-footer-main">
        <div className="rcd-footer-grid">
          <div className="rcd-footer-brand">
            <Link href="/" aria-label="River City Digital home" className="rcd-footer-logo">
              <Image
                src="/assets/river-city-digital-logo-white.webp"
                alt="River City Digital Co."
                width={280}
                height={24}
                sizes="280px"
              />
            </Link>
            <p className="rcd-footer-blurb">
              A family-owned St. Louis marketing agency. SEO, AI search, ads, websites and AI automation from one team.
            </p>
            <a className="rcd-footer-mail" href="mailto:hello@rivercitydigitalco.com">
              hello@rivercitydigitalco.com
            </a>
            <XLink className="rcd-footer-social" />

            {/* Live ChamberofCommerce.com verified-member badge. Served straight
                from coc.codes (unproxied) so it stays current and the chamber
                can verify it — hence a plain <img>, not next/image. */}
            <a
              id="COCBadgeURL"
              className="rcd-footer-badge"
              href="https://www.chamberofcommerce.com/business-directory/missouri/saint-charles/marketing-agency/2034358117-river-city-digital-co?source=memberwebsite"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="River City Digital Co. — verified member on ChamberofCommerce.com"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- live third-party badge, must load unoptimized from source */}
              <img
                id="COCBadgeIMG"
                src="https://coc.codes/images/badge/2034358117"
                alt="ChamberofCommerce.com verified member"
                // Eager by default, React hoists a <link rel="preload"> for it,
                // and the not-found boundary — which renders this footer — is
                // serialized into every route's payload. Net effect: a ~900ms
                // third-party image was being preloaded in the <head> of pages
                // that never display it, competing for bandwidth during LCP.
                // It sits at the very bottom of the footer; lazy is correct
                // regardless.
                loading="lazy"
                decoding="async"
              />
            </a>
          </div>

          <div className="rcd-footer-col">
            <p className="rcd-footer-label">Services</p>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.href}><Link href={s.href}>{s.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="rcd-footer-col">
            <p className="rcd-footer-label">Studio</p>
            <ul>
              {COMPANY.map((s) => (
                <li key={s.href}><Link href={s.href}>{s.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="rcd-footer-col">
            <p className="rcd-footer-label">The agency</p>
            <ul className="rcd-footer-meta">
              <li>Family-owned</li>
              <li>By appointment</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="rcd-footer-bottom">
        <div className="container rcd-footer-bottom-inner">
          <p className="rcd-footer-area">
            River City Digital · Serving St. Louis and the surrounding area ·{" "}
            <CallLink context="footer" icon={false} />
          </p>
          <p className="rcd-footer-copy">
            © {year} River City Digital Co. · Designed, written, and built by River City Digital.
          </p>
          <ul className="rcd-footer-legal">
            {LEGAL.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
