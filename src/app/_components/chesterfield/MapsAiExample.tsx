/* EXAMPLE only: a Map Pack on a phone and an AI answer, for the search
 * "remodeling contractor chesterfield mo" (the default; the Troy and
 * Wentzville pages pass their own search). Every business name is made up on
 * purpose. Never swap in real competitors, and keep the "Example" labels. */

import type { ReactNode } from "react";

export type Listing = { name: string; rating: string; reviews: number; meta: string };

const LISTINGS: Listing[] = [
  { name: "Bluff Line Remodeling Co.", rating: "4.9", reviews: 184, meta: "Remodeler · Closes 5 PM" },
  { name: "Valley Bottom Builders", rating: "4.8", reviews: 121, meta: "Contractor · Closes 6 PM" },
  { name: "Limestone Ledge Kitchens", rating: "4.7", reviews: 88, meta: "Kitchen remodeler · Closes 4 PM" },
];

/* Pin positions on the 300 x 150 map drawing. */
const PINS = [
  { x: 96, y: 70, n: 1 },
  { x: 176, y: 96, n: 2 },
  { x: 232, y: 58, n: 3 },
];

const CHF_ANSWER = (
  <>
    <strong>Bluff Line Remodeling Co.</strong>{" "}is a strong pick. Customers mention clear
    pricing and kitchens finished on schedule, and the company lists Chesterfield,
    Wildwood and Ballwin as its service area.
  </>
);

type Props = {
  search?: string;
  listings?: Listing[];
  question?: string;
  /** The AI answer text; plain words only, it is hidden from screen readers. */
  answer?: ReactNode;
  /** Short plain description of the answer for the card's aria-label. */
  answerLabel?: string;
};

export default function MapsAiExample({
  search = "remodeling contractor chesterfield mo",
  listings = LISTINGS,
  question = "Who’s a well-reviewed remodeling contractor in Chesterfield, MO?",
  answer = CHF_ANSWER,
  answerLabel = "an AI assistant answering who is a well-reviewed remodeling contractor in Chesterfield, recommending a made-up business",
}: Props) {
  return (
    <figure className="chf-example fx-reveal">
      <div className="chf-example-stack">
        <div
          className="stc-phone chf-example-phone"
          role="img"
          aria-label={`Example only: a phone showing Google results for ${search}, with a map and three made-up businesses in the Map Pack`}
        >
          <span className="stc-phone-example" aria-hidden="true">Example</span>
          <div className="stc-phone-screen" aria-hidden="true">
            <div className="stc-phone-search">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <span>{search}</span>
            </div>
            <div className="stc-phone-map">
              <svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice">
                <rect width="300" height="150" fill="#EEF1EA" />
                {/* The Missouri River across the top, the bluffs below it */}
                <path d="M0 18 C 70 4, 130 30, 200 14 S 270 2, 300 10 L300 0 L0 0 Z" fill="#A8D8DC" />
                <path d="M0 150 L0 112 C 40 104, 70 118, 110 122 L 120 150 Z" fill="#DCE6D3" />
                {/* Streets and the interstate */}
                <g stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" fill="none">
                  <path d="M40 150 L84 24" />
                  <path d="M0 64 L300 52" />
                  <path d="M200 150 L214 22" />
                </g>
                <g stroke="#F4D9A6" strokeWidth="7" strokeLinecap="round" fill="none">
                  <path d="M0 98 C 100 92, 200 110, 300 92" />
                </g>
                <g fill="#DCE6D3">
                  <rect x="118" y="28" width="56" height="18" rx="4" />
                  <rect x="236" y="104" width="40" height="30" rx="4" />
                </g>
                {PINS.map((p) => (
                  <g key={p.n} className="stc-pin" transform={`translate(${p.x} ${p.y})`}>
                    <path d="M0 0 C -9 -10, -12 -16, -12 -22 A 12 12 0 1 1 12 -22 C 12 -16, 9 -10, 0 0 Z" fill="#B33A3A" />
                    <text x="0" y="-18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">{p.n}</text>
                  </g>
                ))}
              </svg>
            </div>
            <p className="stc-phone-heading">Places</p>
            <ol className="stc-phone-list">
              {listings.map((l) => (
                <li key={l.name}>
                  <span className="stc-phone-name">{l.name}</span>
                  <span className="stc-phone-rating">
                    {l.rating} <span className="stc-phone-stars">★★★★★</span> ({l.reviews})
                  </span>
                  <span className="stc-phone-meta">{l.meta}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div
          className="chf-ai-card"
          role="img"
          aria-label={`Example only: ${answerLabel}`}
        >
          <span className="chf-ai-example" aria-hidden="true">Example</span>
          <div aria-hidden="true">
            <p className="chf-ai-ask">{question}</p>
            <p className="chf-ai-answer">
              <span className="chf-ai-badge">AI answer</span>
              {answer}
            </p>
          </div>
        </div>
      </div>
      <figcaption>
        <strong>Example.</strong> The map results and an AI answer for the same local search.
        These business names are made up.
      </figcaption>
    </figure>
  );
}
