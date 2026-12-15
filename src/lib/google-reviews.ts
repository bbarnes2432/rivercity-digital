// River City Digital's Google Business Profile reviews, read live from the
// Places API (New) so the homepage only ever shows what's actually on Google.
//
// Needs GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID at build time AND at runtime
// (the fetch revalidates in the background on a live request), so both are
// also persisted into .env.production by amplify.yml. With either missing, or
// the API failing, getGoogleReviews returns null; getReviewsForDisplay then
// falls back to three real reviews copied from the profile (Trello iPRDKjv8).

export type GoogleReview = {
  author: string;
  authorUrl?: string;
  rating: number;
  text: string;
  relativeTime: string;
  /** RFC 3339 publish time from Google, when it gave one. */
  publishTime?: string;
  url?: string;
};

export type GoogleReviews = {
  rating: number;
  count: number;
  profileUrl: string;
  reviews: GoogleReview[];
};

type PlaceDetails = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: Array<{
    rating?: number;
    text?: { text?: string };
    originalText?: { text?: string };
    relativePublishTimeDescription?: string;
    publishTime?: string;
    googleMapsUri?: string;
    authorAttribution?: { displayName?: string; uri?: string };
  }>;
};

// Reviews the owner asked us not to show on the site (Nov 2026 brief).
const EXCLUDED_AUTHORS = ["crystal b", "daniel barnes"];

// A day. Reviews trickle in; there's no reason to spend an API call per visit.
const REVALIDATE_SECONDS = 60 * 60 * 24;

export async function getGoogleReviews(): Promise<GoogleReviews | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) return null;

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
      },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) {
      console.error(`Google Places reviews request failed: ${res.status} ${await res.text()}`);
      return null;
    }
    const place = (await res.json()) as PlaceDetails;
    if (!place.rating || !place.userRatingCount || !place.googleMapsUri) return null;

    // Kept in Google's own "most relevant" order and never filtered by star
    // rating: a curated subset of only the glowing ones would misrepresent
    // the profile, and the overall rating and count sit right above them.
    const reviews = (place.reviews ?? []).flatMap((r): GoogleReview[] => {
      const text = (r.originalText?.text ?? r.text?.text ?? "").trim();
      const author = r.authorAttribution?.displayName;
      if (!text || !author || !r.rating) return [];
      // Left out at the owner's request (Nov 2026 brief), whatever their rating.
      if (EXCLUDED_AUTHORS.some(name => author.trim().toLowerCase().startsWith(name))) return [];
      return [{
        author,
        authorUrl: r.authorAttribution?.uri,
        rating: r.rating,
        text,
        relativeTime: r.relativePublishTimeDescription ?? "",
        publishTime: r.publishTime,
        url: r.googleMapsUri,
      }];
    });

    return { rating: place.rating, count: place.userRatingCount, profileUrl: place.googleMapsUri, reviews };
  } catch (err) {
    console.error("Google Places reviews request failed", err);
    return null;
  }
}

/* The three reviews the homepage showed from the live feed on 2026-12-14,
 * copied word for word. Used only when the Places API is unconfigured or the
 * call fails, so a page never shows an empty reviews section (Trello iPRDKjv8).
 * Dates are the month Google's "2 months ago" / "a month ago" pointed to on
 * that day. */
export const PROFILE_URL = "https://maps.google.com/?cid=9994737678805276348";

export const FALLBACK_REVIEWS: GoogleReviews = {
  rating: 5,
  count: 11,
  profileUrl: PROFILE_URL,
  reviews: [
    {
      author: "Samantha Hoggard",
      authorUrl: "https://www.google.com/maps/contrib/100053830824305694342/reviews",
      rating: 5,
      text: "I have been more than impressed with River City Digital. I had reached out to them for starting a non profit website. They went above and beyond creating a beautiful website for us, and have been so responsive when we are needing updates and what not. Highly, HIGHLY recommend this company for all your website and digital needs!",
      relativeTime: "2 months ago",
      publishTime: "2026-10-14T00:00:00Z",
    },
    {
      author: "Amanda Cruz",
      authorUrl: "https://www.google.com/maps/contrib/101493063187424517783/reviews",
      rating: 5,
      text: "River City Digital has been so great! They re-did my website and it looks amazing, they\u2019ve helped with ads and when I googled our office, we showed up on top. They reach out and let me know about leads that have come through, they go above and beyond!",
      relativeTime: "a month ago",
      publishTime: "2026-11-14T00:00:00Z",
    },
    {
      author: "Seth Thompson",
      authorUrl: "https://www.google.com/maps/contrib/102647865047699742324/reviews",
      rating: 5,
      text: "River City Digital designed our dream website for us. They\u2019ve been nothing but helpful throughout the whole process and were flexible when we threw curve balls. The website is more than we could have imagined and I would recommend them to anyone looking to have a custom website developed.",
      relativeTime: "a month ago",
      publishTime: "2026-11-14T00:00:00Z",
    },
  ],
};

/** Live reviews when the API answers with at least one review, otherwise the
 *  fallback above. Shares getGoogleReviews' 24-hour cached fetch. */
export async function getReviewsForDisplay(): Promise<{ data: GoogleReviews; live: boolean }> {
  const live = await getGoogleReviews();
  if (live && live.reviews.length > 0) return { data: live, live: true };
  return { data: live ? { ...FALLBACK_REVIEWS, rating: live.rating, count: live.count, profileUrl: live.profileUrl } : FALLBACK_REVIEWS, live: false };
}
