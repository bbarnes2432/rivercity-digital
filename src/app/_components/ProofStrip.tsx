import { getGoogleReviews, PROFILE_URL } from "@/lib/google-reviews";
import "./proof-strip.css";

/* "5.0 on Google · Family-owned · No contracts" (Trello iPRDKjv8, bnHS8I26).
 * The rating is the live Google rating when the Places API answers (same
 * cached call as the reviews row), otherwise 5.0, which it is today. */

type Item = "google" | "family" | "contracts";

const LABEL: Record<Exclude<Item, "google">, string> = {
  family: "Family-owned",
  contracts: "No contracts",
};

export default async function ProofStrip({
  items = ["google", "family", "contracts"],
  tone = "light",
  className,
}: {
  items?: Item[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const live = await getGoogleReviews();
  const rating = live ? live.rating.toFixed(1) : "5.0";
  const profileUrl = live?.profileUrl ?? PROFILE_URL;

  return (
    <ul
      className={`proof-strip proof-strip--${tone}${className ? " " + className : ""}`}
      aria-label="Why businesses choose River City Digital"
    >
      {items.map((it) =>
        it === "google" ? (
          <li key={it}>
            <a href={profileUrl} target="_blank" rel="noopener noreferrer">
              <span className="proof-strip-stars" aria-hidden="true">★★★★★</span>
              {rating} on Google
            </a>
          </li>
        ) : (
          <li key={it}>{LABEL[it]}</li>
        ),
      )}
    </ul>
  );
}
