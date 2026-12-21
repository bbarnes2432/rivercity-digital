// Named Google reviews for the city pages (Trello SAGnZeN8, Brandon's Dec 20
// comment). Google's December core update hit the city pages, partly because
// the same reviews carousel repeated word for word on every one of them, so
// each city page now shows only its own reviews and no review appears on more
// than one city page.
//
// Every text below is the reviewer's full, original Google review, copied
// word for word from River City Digital Co.'s Google Business Profile on
// 2026-12-20 (five through the Places API, Angelita Pritchett's from her
// public review link). Never paraphrase, shorten or "fix" one: a quote that
// isn't the real text is an invented record. No review-star schema on these
// pages (Brandon: "Do not add review-star schema to these pages").
//
// `text: null` means we haven't been able to copy that review's exact text
// yet. Those cards don't render; a page whose reviews are all null shows no
// reviews section at all. Fill the text in from the Google profile and the
// card appears.

export type CityReviewAuthor =
  | "Linda"
  | "Jay F"
  | "Elliot Whitman"
  | "Crystal B."
  | "Seth Thompson"
  | "Angelita Pritchett"
  | "Samantha Hoggard"
  | "Scott Tipton"
  | "Jennifer Morrow"
  | "Amanda Cruz";

export type CityReview = {
  author: CityReviewAuthor;
  rating: number;
  /** Full review text; paragraphs separated by a blank line. */
  text: string | null;
  /** Month Google dated the review, when we have it. */
  publishTime?: string;
  /** The review itself on Google Maps (falls back to the profile). */
  url?: string;
};

const MAPS_REVIEW = (id: string) =>
  `https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1s${id}!2m1!1s0x66954ae612f3c381:0x8ab470f6e86696bc`;

export const CITY_REVIEWS: Record<CityReviewAuthor, CityReview> = {
  /* TODO: exact text not yet copied from the Google profile (Troy). */
  Linda: { author: "Linda", rating: 5, text: null },
  /* TODO: exact text not yet copied from the Google profile (Troy). */
  "Jay F": { author: "Jay F", rating: 5, text: null },
  "Elliot Whitman": {
    author: "Elliot Whitman",
    rating: 5,
    text: "Brandon helped me out tremendously I met him on Facebook and he helped me find a solution for my roofing company website with little to no effort on my end. Lots of effort on his and his teams end. The site looks amazing and extremely fast when you look the site up  they do great work.  and worked with me on payment. 11/10",
    publishTime: "2026-10-18",
    url: MAPS_REVIEW("Ci9DQUlRQUNvZENodHljRjlvT2toWmRETXphM1ZtYld4clpsRkdiREpLYTBKcmNYYxAB"),
  },
  /* Left out of the homepage's live feed at the owner's Nov 2026 request
   * (EXCLUDED_AUTHORS in google-reviews.ts). Brandon's Dec 20 comment assigns
   * it to the Wentzville page, so it shows there only. */
  "Crystal B.": {
    author: "Crystal B.",
    rating: 5,
    text: "I was referred to River City Digital by another small business and I am so happy I found a great company to help build an awesome website. Brandon got it up and going super quick and he\u2019s always ready and willing to help make changes as needed to it. Couldn\u2019t have asked for a better company, I highly recommend them.",
    publishTime: "2026-10-19",
    url: MAPS_REVIEW("Ci9DQUlRQUNvZENodHljRjlvT2sxNU1uRjRiV1kwUjJSRlVEbGZSV2cxVmxsQ1ZrRRAB"),
  },
  "Seth Thompson": {
    author: "Seth Thompson",
    rating: 5,
    text: "River City Digital designed our dream website for us. They\u2019ve been nothing but helpful throughout the whole process and were flexible when we threw curve balls. The website is more than we could have imagined and I would recommend them to anyone looking to have a custom website developed.",
    publishTime: "2026-10-28",
    url: MAPS_REVIEW("Ci9DQUlRQUNvZENodHljRjlvT2xKV1lXWTVSbGhWU20wMllXaFhURzVPYzFsNExXYxAB"),
  },
  "Angelita Pritchett": {
    author: "Angelita Pritchett",
    rating: 5,
    text: [
      "Working with River City Digital has been one of the best business decisions I've made. From our very first meeting, they took the time to truly understand not just what I wanted my website to look like, but where I want my business to grow over the next several years.",
      "The process has been incredibly collaborative and stress-free. Every question I've had has been answered thoroughly, and they explain the technical side in a way that's easy to understand without ever making me feel overwhelmed. As someone who would much rather spend my time creating content than managing websites, that has been invaluable.",
      "What has impressed me most is how invested they are in my success. They aren't just building me a website\u2014they're helping me build a brand. They have taken the time to understand my vision, offer thoughtful ideas, and create a website that truly feels like me.",
      "If you're looking for a team that is knowledgeable, responsive, creative, and genuinely enjoyable to work with, I highly recommend River City Digital. I'm excited to continue working with them and can't wait to see where this partnership takes my business.",
    ].join("\n\n"),
    /* Her public share link, verified Sep 18 2026 (client-review.ts). */
    url: "https://maps.app.goo.gl/uEsNXdNoTeCpgWXK9",
  },
  "Samantha Hoggard": {
    author: "Samantha Hoggard",
    rating: 5,
    text: "I have been more than impressed with River City Digital. I had reached out to them for starting a non profit website. They went above and beyond creating a beautiful website for us, and have been so responsive when we are needing updates and what not. Highly, HIGHLY recommend this company for all your website and digital needs!",
    publishTime: "2026-09-18",
    url: MAPS_REVIEW("Ci9DQUlRQUNvZENodHljRjlvT2xkTFVqVXpXVk5DVkdzMmJsbDFWR1JsZFU1dVowRRAB"),
  },
  /* TODO: exact text not yet copied from the Google profile (SEO St. Charles). */
  "Scott Tipton": { author: "Scott Tipton", rating: 5, text: null },
  /* TODO: exact text not yet copied from the Google profile (Website Design Chesterfield). */
  "Jennifer Morrow": { author: "Jennifer Morrow", rating: 5, text: null },
  "Amanda Cruz": {
    author: "Amanda Cruz",
    rating: 5,
    text: "River City Digital has been so great! They re-did my website and it looks amazing, they\u2019ve helped with ads and when I googled our office, we showed up on top. They reach out and let me know about leads that have come through, they go above and beyond!",
    publishTime: "2026-10-17",
    url: MAPS_REVIEW("Ci9DQUlRQUNvZENodHljRjlvT210dWEwMDNhRTFxWkZKU1IyOVNNVzVQTkhJNVIwRRAB"),
  },
};

/** The page's reviews that have their full text, in the order given. */
export function reviewsFor(authors: CityReviewAuthor[]): (CityReview & { text: string })[] {
  return authors
    .map((a) => CITY_REVIEWS[a])
    .filter((r): r is CityReview & { text: string } => typeof r.text === "string" && r.text.length > 0);
}
