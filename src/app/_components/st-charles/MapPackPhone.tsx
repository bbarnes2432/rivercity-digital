/* An EXAMPLE Map Pack on a phone for the search "plumber st charles mo".
 * Every business name here is made up on purpose. Never swap in real
 * competitors, and keep the "Example" label visible. */

const LISTINGS = [
  { name: "Lamplighter Plumbing & Drain", rating: "4.9", reviews: 212, meta: "Plumber · Open 24 hours" },
  { name: "Northbank Pipe Works", rating: "4.8", reviews: 147, meta: "Plumber · Closes 6 PM" },
  { name: "Twin Bluffs Plumbing Co.", rating: "4.7", reviews: 96, meta: "Plumber · Closes 5 PM" },
];

/* Pin positions on the 300 x 150 map drawing. */
const PINS = [
  { x: 112, y: 58, n: 1 },
  { x: 188, y: 84, n: 2 },
  { x: 236, y: 46, n: 3 },
];

export default function MapPackPhone() {
  return (
    <figure className="stc-phone-figure fx-reveal">
      <div
        className="stc-phone"
        role="img"
        aria-label="Example only: a phone showing Google results for plumber st charles mo, with a map and three made-up plumbing businesses in the Map Pack"
      >
        <span className="stc-phone-example" aria-hidden="true">Example</span>
        <div className="stc-phone-screen" aria-hidden="true">
          <div className="stc-phone-search">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span>plumber st charles mo</span>
          </div>
          <div className="stc-phone-map">
            <svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice">
              <rect width="300" height="150" fill="#EEF1EA" />
              {/* The Missouri River along the top edge */}
              <path d="M0 22 C 60 10, 110 34, 170 20 S 260 4, 300 16 L300 0 L0 0 Z" fill="#A8D8DC" />
              {/* Streets */}
              <g stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" fill="none">
                <path d="M20 150 L70 30" />
                <path d="M0 96 L300 70" />
                <path d="M150 150 L176 24" />
                <path d="M230 150 L262 20" />
              </g>
              <g stroke="#F4D9A6" strokeWidth="7" strokeLinecap="round" fill="none">
                <path d="M0 128 C 90 118, 200 132, 300 112" />
              </g>
              <g fill="#DCE6D3">
                <rect x="84" y="102" width="44" height="26" rx="4" />
                <rect x="196" y="96" width="30" height="40" rx="4" />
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
            {LISTINGS.map((l) => (
              <li key={l.name}>
                <span className="stc-phone-name">{l.name}</span>
                <span className="stc-phone-rating">
                  {l.rating} <span className="stc-phone-stars">★★★★★</span> ({l.reviews})
                </span>
                <span className="stc-phone-meta">{l.meta}</span>
              </li>
            ))}
          </ol>
          <p className="stc-phone-more">More places</p>
        </div>
      </div>
      <figcaption>
        <strong>Example.</strong> The Map Pack is the map and the first few business listings
        Google shows for a local search. These business names are made up.
      </figcaption>
    </figure>
  );
}
