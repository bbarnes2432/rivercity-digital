import { getReviewsForDisplay, type GoogleReview } from "@/lib/google-reviews";
import ReviewsTrack from "./ReviewsTrack";
import "./reviews.css";

/* The shared Google reviews row (Trello iPRDKjv8): city pages, the homepage
 * and /about all render this one component.
 *
 * By default the reviews come from the Places API on the server, cached for 24 hours by
 * getGoogleReviews (no key ever reaches the browser). If the API is not
 * configured or fails, the three reviews the homepage showed on 2026-12-14
 * are used instead. Every card links to the profile on Google.
 *
 * The row scrolls slowly on its own, stops on hover or focus, can be swiped
 * on phones, and stays still for visitors who ask for reduced motion. */

function GoogleG() {
  return (
    <svg className="rv-g" width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

function Stars({ rating, label = true }: { rating: number; label?: boolean }) {
  const filled = Math.round(rating);
  return (
    <span className="rv-stars" role={label ? "img" : undefined} aria-label={label ? `${rating} out of 5 stars` : undefined} aria-hidden={label ? undefined : true}>
      {"★★★★★".slice(0, filled)}
      <span className="rv-stars-empty">{"★★★★★".slice(filled)}</span>
    </span>
  );
}

const MONTH = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

function reviewDate(r: GoogleReview) {
  if (r.publishTime) {
    const d = new Date(r.publishTime);
    if (!Number.isNaN(d.getTime())) return { text: MONTH.format(d), iso: r.publishTime.slice(0, 10) };
  }
  return r.relativeTime ? { text: r.relativeTime, iso: undefined } : null;
}

function firstName(author: string) {
  return author.trim().split(/\s+/)[0] ?? author;
}

function Card({ r, profileUrl }: { r: GoogleReview; profileUrl: string }) {
  const date = reviewDate(r);
  return (
    <figure className="rv-card">
      <div className="rv-card-top">
        <Stars rating={r.rating} />
        <GoogleG />
      </div>
      <blockquote className="rv-card-text">
        <p>{r.text}</p>
      </blockquote>
      <figcaption className="rv-card-meta">
        <strong>{firstName(r.author)}</strong>
        {date && (
          <>
            <span aria-hidden="true"> · </span>
            {date.iso ? <time dateTime={date.iso}>{date.text}</time> : <span>{date.text}</span>}
          </>
        )}
        <a className="rv-card-link" href={r.url ?? profileUrl} target="_blank" rel="noopener noreferrer">
          Read on Google<span className="sr-only">: review by {firstName(r.author)}</span>
        </a>
      </figcaption>
    </figure>
  );
}

type Props = {
  /** Text of the header link to the Google profile. Defaults to "5.0 from Google reviews". */
  linkLabel?: (rating: string) => string;
  tone?: "light" | "dark";
  className?: string;
  /** Show this fixed list instead of the live feed (home page, /ai-search-visibility). */
  reviews?: GoogleReview[];
};

export default async function ReviewsCarousel({ linkLabel, tone = "light", className, reviews }: Props) {
  const { data } = await getReviewsForDisplay();
  const shown = reviews ?? data.reviews;
  const rating = data.rating.toFixed(1);
  const label = linkLabel ? linkLabel(rating) : `${rating} from Google reviews`;
  const cards = shown.map((r) => <Card key={`${r.author}-${r.publishTime ?? r.relativeTime}`} r={r} profileUrl={data.profileUrl} />);

  return (
    <div className={`rv${tone === "dark" ? " rv--dark" : ""}${className ? " " + className : ""}`}>
      <a className="rv-summary" href={data.profileUrl} target="_blank" rel="noopener noreferrer">
        <GoogleG />
        <Stars rating={data.rating} label={false} />
        <span className="rv-summary-text">{label}</span>
        <span className="rv-summary-arr" aria-hidden="true">→</span>
      </a>
      <ReviewsTrack count={cards.length}>{cards}</ReviewsTrack>
      <p className="rv-attribution">Reviews from Google Maps</p>
    </div>
  );
}
