/* EXAMPLE search results on a phone for "plumber o'fallon" (Trello cjfbwxvX):
 * two of the three results are O'Fallon, Illinois businesses, to show how a
 * Missouri business can end up competing across the river. Every business
 * name is made up on purpose. Never swap in real companies, and keep the
 * "Example" label visible. Built on the St. Charles Map Pack phone styles. */

const LISTINGS = [
  { name: "Ironleaf Plumbing & Drain", rating: "4.9", reviews: 188, place: "O’Fallon, IL", il: true },
  { name: "Bramblewood Plumbing Co.", rating: "4.8", reviews: 126, place: "O’Fallon, MO", il: false },
  { name: "Kestrel Pipe & Rooter", rating: "4.7", reviews: 73, place: "O’Fallon, IL", il: true },
];

/* Pin positions on the 300 x 150 map drawing: the river runs down the
 * middle, Missouri on the left, Illinois on the right. */
const PINS = [
  { x: 226, y: 62, n: 1, il: true },
  { x: 78, y: 92, n: 2, il: false },
  { x: 258, y: 118, n: 3, il: true },
];

export default function SearchPhone() {
  return (
    <figure className="stc-phone-figure ofl-phone-figure" data-revealed="true">
      <div
        className="stc-phone ofl-phone"
        role="img"
        aria-label="Example only: a phone showing Google results for plumber o'fallon, where two of the three made-up plumbing businesses are in O'Fallon, Illinois instead of O'Fallon, MO"
      >
        <span className="stc-phone-example" aria-hidden="true">Example</span>
        <div className="stc-phone-screen" aria-hidden="true">
          <div className="stc-phone-search">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span>plumber o&apos;fallon</span>
          </div>
          <div className="stc-phone-map">
            <svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice">
              <rect width="300" height="150" fill="#EEF1EA" />
              {/* The Mississippi, between the two O'Fallons */}
              <path d="M150 0 C 132 30, 172 56, 150 84 S 136 128, 158 150 L 184 150 C 162 128, 170 104, 178 84 S 160 30, 176 0 Z" fill="#A8D8DC" />
              <g stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" fill="none">
                <path d="M0 60 L130 70" />
                <path d="M40 150 L70 10" />
                <path d="M196 40 L300 30" />
                <path d="M210 150 L244 10" />
              </g>
              <g stroke="#F4D9A6" strokeWidth="7" strokeLinecap="round" fill="none">
                <path d="M0 120 C 60 112, 110 118, 140 110" />
                <path d="M190 100 C 230 96, 270 104, 300 98" />
              </g>
              <text x="20" y="24" fontSize="13" fontWeight="800" fill="#5B6B7A" letterSpacing="1">MO</text>
              <text x="258" y="24" fontSize="13" fontWeight="800" fill="#5B6B7A" letterSpacing="1">IL</text>
              {PINS.map((p) => (
                <g key={p.n} className="stc-pin" transform={`translate(${p.x} ${p.y})`}>
                  <path d="M0 0 C -9 -10, -12 -16, -12 -22 A 12 12 0 1 1 12 -22 C 12 -16, 9 -10, 0 0 Z" fill={p.il ? "#B33A3A" : "#1F3B57"} />
                  <text x="0" y="-18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">{p.n}</text>
                </g>
              ))}
            </svg>
          </div>
          <p className="stc-phone-heading">Places</p>
          <ol className="stc-phone-list">
            {LISTINGS.map((l) => (
              <li key={l.name} className={l.il ? "ofl-phone-il" : undefined}>
                <span className="stc-phone-name">{l.name}</span>
                <span className="stc-phone-rating">
                  {l.rating} <span className="stc-phone-stars">★★★★★</span> ({l.reviews})
                </span>
                <span className="stc-phone-meta">
                  Plumber · {l.place}
                  {l.il && <span className="ofl-phone-tag">Illinois</span>}
                </span>
              </li>
            ))}
          </ol>
          <p className="stc-phone-more">More places</p>
        </div>
      </div>
      <figcaption>
        <strong>Example:</strong>{" "}a search for &ldquo;plumber o&apos;fallon&rdquo; can show businesses from the
        wrong state. (Business names are made up.)
      </figcaption>
    </figure>
  );
}
