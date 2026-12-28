import type { Metadata } from "next";
import { pageMeta } from "@/lib/share-meta";
import StudioLandingPage from "./StudioLandingPage";

export const metadata: Metadata = pageMeta({
  title: "St. Louis Web Design Company | Custom Websites | River City Digital",
  description:
    "Custom website design in St. Louis, built around your brand and customers to get found on Google and AI search. Book a call today!",
  path: "/website-design",
  image: { url: "/assets/portfolio-wellness-collective.webp", width: 1440, height: 798, alt: "The Wellness Collective website, designed by River City Digital" },
});

export default function WebsiteDesignPage() {
  return <StudioLandingPage />;
}
