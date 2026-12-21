import { getGoogleReviews, PROFILE_URL } from "@/lib/google-reviews";
import "./proof-strip.css";

/* "5.0 on Google · Family-owned · No contracts" (Trello iPRDKjv8, bnHS8I26).
 * The rating is the live Google rating when the Places API answers (same
 * cached call as the reviews row), otherwise 5.0, which it is today. */

export type ProofItem = "google" | "family" | "contracts" | "states" | "troy";
type Item = ProofItem;

const LABEL: Record<Exclude<Item, "google">, string> = {
  family: "Family-owned",
  contracts: "No contracts",
  states: "Clients in 5+ states",
  troy: "Missouri-based, in Troy",
};

export default async function ProofStrip({
  items,
  tone = "light",
  className,
}: {
  items?: Item[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const list: Item[] = items ?? ["google", "family", "contracts"];
  const live = await getGoogleReviews();
  const rating = live ? live.rating.toFixed(1) : "5.0";
  const profileUrl = live?.profileUrl ?? PROFILE_URL;

  return (
    <ul
      className={`proof-strip proof-strip--${tone}${className ? " " + className : ""}`}
      aria-label="Why businesses choose River City Digital"
    >
      {list.map((it) =>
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
