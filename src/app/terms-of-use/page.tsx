import type { Metadata } from "next";
import { pageMeta } from "@/lib/share-meta";
import LegalPage from "../_components/LegalPage";
import { TERMS_SECTIONS as SECTIONS } from "../_components/terms-of-use-content";

export const metadata: Metadata = pageMeta({
  title: "Terms of Use | River City Digital Co.",
  description:
    "Terms of use for River City Digital Co.",
  path: "/terms-of-use",
});



export default function TermsOfUsePage() {
  return (
    <LegalPage
      title="Terms of Use"
      preface="We've kept this short and tried to write it like a person. If anything's unclear, just email us."
      lastUpdated="May 9, 2026"
      sections={SECTIONS}
      breadcrumbLabel="Terms of Use"
    />
  );
}
