import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import CallLink from "@/app/_components/CallLink";
import { EMAIL } from "@/app/_components/contact-info";
import XLink from "@/app/_components/XLink";
import { PolicyButton } from "./LandingPolicyProvider";

const WEBSITE_LINKS = [
  ["Home", "/"], ["About", "/about"], ["Our work", "/work"], ["Field notes", "/notes"],
  ["AI search visibility", "/ai-search-visibility"], ["Local SEO", "/local-seo-optimization"],
  ["Website design", "/website-design"], ["Digital marketing", "/digital-marketing"],
  ["Service areas", "/service-areas"], ["Contact", "/contact"],
] as const;

export default function StudioFooter({ focused = false, landingPath = "", market = "st-louis" }: { focused?: boolean; landingPath?: string; market?: "st-louis" | "chicago" | "neutral" }) {
  /* /website-design carries the same footer text as the rest of the site
     (Brandon, Dec 30 2026). The paid ad pages keep their own. */
  const shared = market === "neutral";
  return <footer className="wd-footer"><div className="wd-container"><div className="wd-footer-top"><Link href={focused ? `${landingPath}#top` : "/"} className="wd-wordmark" aria-label={focused ? "River City Digital — back to top" : "River City Digital home"}><Image src="/assets/river-city-digital-logo-white.webp" alt="River City Digital Co." width={280} height={24} sizes="280px" /></Link>{shared ? <p className="wd-footer-shared"><strong>Be the business they find. The one they choose.</strong> A family-owned St. Louis marketing agency. SEO, AI search, ads, websites and AI automation from one team.</p> : <p>Custom website design.<br />{market === "st-louis" ? "Built in St. Louis, for your business." : "Built around your business."}</p>}<div><CallLink context="website-design-footer" /><a href={`mailto:${EMAIL}`}>{EMAIL} <ArrowUpRight size={14} /></a>{shared && <XLink className="wd-footer-social" />}</div></div><nav className="wd-footer-navigation" aria-label="Explore the website">{focused ? [["Our work", "#work"], ["What you get", "#included"], ["Questions", "#faq"]].map(([label, href]) => <a key={href} href={`${landingPath}${href}`}>{label}</a>) : WEBSITE_LINKS.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>{shared && <p className="wd-footer-area">River City Digital · Serving St. Louis and the surrounding area ·{" "}<CallLink context="website-design-footer-area" icon={false} /></p>}<div className="wd-footer-bottom"><span>© {new Date().getFullYear()} River City Digital Co.</span><span>{market === "st-louis" ? "Based in St. Louis, Missouri." : "Family-owned. Personally handled."}</span><div>{focused ? <><PolicyButton policy="privacy">Privacy</PolicyButton><PolicyButton policy="terms">Terms</PolicyButton></> : <><Link href="/privacy-policy">Privacy</Link><Link href="/terms-of-use">Terms</Link></>}</div></div></div></footer>;
}
