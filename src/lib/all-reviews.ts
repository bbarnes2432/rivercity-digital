import { CITY_REVIEWS, type CityReviewAuthor } from "./city-reviews";
import type { GoogleReview } from "./google-reviews";

/* All 11 Google reviews, for the home page and /ai-search-visibility
 * (Brandon's Dec 30 2026 build document). They are listed here because the
 * Places API returns five at most. Order, texts and links are his; the four
 * that were on the home page already come from city-reviews.ts, word for word.
 *
 * Crystal and Daniel are in EXCLUDED_AUTHORS (Nov 2026 brief) and stay out of
 * the live feed on /about; this list is Brandon's newer request for these two
 * pages. No months are shown. Never paraphrase, shorten or "fix" a review. */

const MAPS_REVIEW = (id: string) =>
  `https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1s${id}!2m1!1s0x66954ae612f3c381:0x8ab470f6e86696bc`;

const fromCity = (author: CityReviewAuthor): GoogleReview => {
  const r = CITY_REVIEWS[author];
  if (!r.text) throw new Error(`No review text for ${author}`);
  return { author: author.split(" ")[0], rating: r.rating, text: r.text, relativeTime: "", url: r.url };
};

const review = (author: string, id: string, text: string): GoogleReview => ({
  author,
  rating: 5,
  text,
  relativeTime: "",
  url: MAPS_REVIEW(id),
});

export const ALL_REVIEWS: GoogleReview[] = [
  fromCity("Amanda Cruz"),
  review(
    "Crystal",
    "Ci9DQUlRQUNvZENodHljRjlvT2sxNU1uRjRiV1kwUjJSRlVEbGZSV2cxVmxsQ1ZrRRAB",
    "I was referred to River City Digital by another small business and I am so happy I found a great company to help build an awesome website. Brandon got it up and going super quick and he’s always ready and willing to help make changes as needed to it. Couldn’t have asked for a better company, I highly recommend them.",
  ),
  review(
    "Daniel",
    "Ci9DQUlRQUNvZENodHljRjlvT2pJMlYyWkVVVk40VkRKRVVubGpNMFZHWDFoU2RsRRAB",
    "Ill be honest I didnt even want a website at first. After a call with them, they talked me into it and eventually we started with SEO & Ads. I'm so glad they did. Phone is ringing more and Im getting jobs from people finding me on Google. Good dudes, and knows their stuff.",
  ),
  review(
    "Jennifer",
    "Ci9DQUlRQUNvZENodHljRjlvT2xSbFYySjFaRFY2TnpkMFZIQnliRUZ5V21sa2NHYxAB",
    "From the beginning, my experience with River City Digital has been nothing but genuine, professional, and expedient. I was on the fence about wanting to do a custom build for my website, but after my initial conversations, I felt heard and I felt the job to be done was well laid out, with no surprises. These guys are pro! They have worked with me, back and forth, with no questions--just great support from day 1. I highly recommend the team at River City Digital for any project that you want to take to a higher level!",
  ),
  fromCity("Seth Thompson"),
  review(
    "Scott",
    "Ci9DQUlRQUNvZENodHljRjlvT25Jd1VteHNSbFZDZFhRM2VTMWhXSEJqTkU0MFdWRRAB",
    "Brandon and the team were efficient, prompt and easy to work with. The end result is an impressive product.",
  ),
  review(
    "Angelita",
    "Ci9DQUlRQUNvZENodHljRjlvT2xwalkyRlZZbUZqWjFaWmRESTVaM2RhY2xaMlRsRRAB",
    "Working with River City Digital has been one of the best business decisions I've made. From our very first meeting, they took the time to truly understand not just what I wanted my website to look like, but where I want my business to grow over the next several years. The process has been incredibly collaborative and stress-free. Every question I've had has been answered thoroughly, and they explain the technical side in a way that's easy to understand without ever making me feel overwhelmed. As someone who would much rather spend my time creating content than managing websites, that has been invaluable. What has impressed me most is how invested they are in my success. They aren't just building me a website—they're helping me build a brand. They have taken the time to understand my vision, offer thoughtful ideas, and create a website that truly feels like me. If you're looking for a team that is knowledgeable, responsive, creative, and genuinely enjoyable to work with, I highly recommend River City Digital. I'm excited to continue working with them and can't wait to see where this partnership takes my business.",
  ),
  fromCity("Samantha Hoggard"),
  review(
    "Jay",
    "Ci9DQUlRQUNvZENodHljRjlvT2pod1h6bHNTRWN0UW5RdFpXRTRRVFZmTkV0VVZYYxAB",
    "When I 1st contacted them, I didn't know anything about building and maintaining a website or how to generate interest in my site. These guys took the reins from the start! Talked to me about everything. Not AT me but, TO me. Made sure I understood. They've put together a website that I think is going to be very beneficial to my business and there's plenty of room for future upgrades and changes. They won't leave you dangling. They'll teach you how it all works and will guide you through it all. Give 'em a chance. They are worth it!",
  ),
  fromCity("Elliot Whitman"),
  review(
    "Payton",
    "Ci9DQUlRQUNvZENodHljRjlvT2xoRlltUkZYMlU0VDBsV1dXOVdha1pIYVVZMFVsRRAB",
    "Great work and got it done super quick! Was exactly how I wanted it! Definitely recommend!!",
  ),
];
