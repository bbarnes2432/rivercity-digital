import type { CSSProperties } from "react";
import "./places-wheel.css";

/* The wheel of places one answer can go (Brandon's Dec 30 2026 build
 * document): the wheel from the free AI audit page on nexvato.com, redrawn in
 * River City navy and teal with our logo in the middle. The table under it on
 * the page says the same thing as text.
 *
 * `at` and `phone` are the center (x, y out of 1000) and size of each logo.
 * Phones get fewer, larger logos; a place without `phone` is left off there. */

type Place = {
  file: string;
  name: string;
  /** Icon-only file: print the name beside it. */
  label?: boolean;
  at: [number, number, number];
  phone?: [number, number, number];
  h: number;
  ratio: number;
};

const SLICES: { name: string; slice: string; curve: string; places: Place[] }[] = [
  {
    name: "News articles",
    slice: "M417.7 386.7 L213.2 105.2 A488 488 0 0 1 786.8 105.2 L582.3 386.7 A140 140 0 0 0 417.7 386.7Z",
    curve: "M172.3 204.9 A441 441 0 0 1 827.7 204.9",
    places: [
      { file: "yahoo-finance.svg", name: "Yahoo Finance", at: [408, 136, 36], phone: [500, 132, 48], h: 0.728, ratio: 7.07 },
      { file: "business-insider.svg", name: "Business Insider", at: [598, 136, 35], phone: [408, 208, 42], h: 1.209, ratio: 3.22 },
      { file: "associated-press.svg", name: "Associated Press", at: [405, 206, 35], phone: [500, 286, 44], h: 0.99, ratio: 4.8 },
      { file: "usa-today.svg", name: "USA Today", at: [602, 206, 35], phone: [604, 208, 40], h: 0.75, ratio: 6.67 },
      { file: "msn.svg", name: "MSN", at: [414, 274, 33], h: 1.213, ratio: 2.55 },
      { file: "g-news.svg", name: "Google News", label: true, at: [566, 274, 27], h: 1.24, ratio: 1.22 },
    ],
  },
  {
    name: "Blog posts",
    slice: "M582.3 386.7 L786.8 105.2 A488 488 0 0 1 975.8 391.4 L636.5 468.8 A140 140 0 0 0 582.3 386.7Z",
    curve: "M679.4 97.1 A441 441 0 0 1 941.0 493.4",
    places: [
      { file: "wordpress.svg", name: "WordPress", at: [757, 264, 32], phone: [768, 270, 40], h: 0.923, ratio: 4.4 },
      { file: "medium.svg", name: "Medium", at: [777, 328, 32], phone: [776, 362, 40], h: 0.757, ratio: 6.54 },
      { file: "blogger.svg", name: "Blogger", label: true, at: [737, 390, 30], h: 1.24, ratio: 1 },
    ],
  },
  {
    name: "Social posts",
    slice: "M636.5 468.8 L975.8 391.4 A488 488 0 0 1 929.7 731.3 L623.3 566.4 A140 140 0 0 0 636.5 468.8Z",
    curve: "M852.4 798.8 A462 462 0 0 0 919.2 305.8",
    places: [
      { file: "fb.svg", name: "Facebook", at: [806, 468, 33], phone: [790, 474, 41], h: 0.852, ratio: 5.17 },
      { file: "ig-mark.svg", name: "Instagram", label: true, at: [752, 530, 30], h: 1.24, ratio: 1 },
      { file: "x-mark.svg", name: "X", at: [874, 530, 32], h: 0.992, ratio: 1.11 },
      { file: "li.svg", name: "LinkedIn", at: [802, 594, 33], phone: [800, 572, 40], h: 0.91, ratio: 3.67 },
    ],
  },
  {
    name: "Slideshows",
    slice: "M623.3 566.4 L929.7 731.3 A488 488 0 0 1 671.5 956.9 L549.2 631.1 A140 140 0 0 0 623.3 566.4Z",
    curve: "M568.8 956.8 A462 462 0 0 0 943.5 629.6",
    places: [
      { file: "slideshare.webp", name: "SlideShare", at: [724, 694, 34], phone: [712, 688, 40], h: 0.969, ratio: 3.99 },
      { file: "issuu.svg", name: "Issuu", at: [712, 768, 34], phone: [702, 790, 40], h: 0.847, ratio: 4.23 },
    ],
  },
  {
    name: "Infographics",
    slice: "M549.2 631.1 L671.5 956.9 A488 488 0 0 1 328.5 956.9 L450.8 631.1 A140 140 0 0 0 549.2 631.1Z",
    curve: "M251.3 889.3 A462 462 0 0 0 748.7 889.3",
    places: [
      { file: "pin.svg", name: "Pinterest", at: [500, 736, 33], phone: [500, 730, 38], h: 0.973, ratio: 3.96 },
      { file: "flickr.svg", name: "Flickr", at: [500, 816, 38], phone: [500, 828, 40], h: 0.894, ratio: 3.31 },
    ],
  },
  {
    name: "Podcasts",
    slice: "M450.8 631.1 L328.5 956.9 A488 488 0 0 1 70.3 731.3 L376.7 566.4 A140 140 0 0 0 450.8 631.1Z",
    curve: "M56.5 629.6 A462 462 0 0 0 431.2 956.8",
    places: [
      { file: "spotify.svg", name: "Spotify", at: [284, 682, 34], phone: [288, 688, 40], h: 1.061, ratio: 3.33 },
      { file: "a-podcasts.svg", name: "Apple Podcasts", label: true, at: [292, 746, 27], h: 1.24, ratio: 1 },
      { file: "iheart.svg", name: "iHeartRadio", at: [304, 808, 33], phone: [298, 790, 40], h: 1.055, ratio: 3.37 },
    ],
  },
  {
    name: "Short videos",
    slice: "M376.7 566.4 L70.3 731.3 A488 488 0 0 1 24.2 391.4 L363.5 468.8 A140 140 0 0 0 376.7 566.4Z",
    curve: "M80.8 305.8 A462 462 0 0 0 147.6 798.8",
    places: [
      { file: "yt-shorts.svg", name: "YouTube Shorts", label: true, at: [212, 474, 27], h: 1.24, ratio: 0.81 },
      { file: "tt.svg", name: "TikTok", at: [204, 534, 34], phone: [206, 474, 40], h: 0.983, ratio: 3.43 },
      { file: "ig-mark.svg", name: "Instagram", label: true, at: [210, 593, 29], phone: [206, 572, 34], h: 1.24, ratio: 1 },
    ],
  },
  {
    name: "Long videos",
    slice: "M363.5 468.8 L24.2 391.4 A488 488 0 0 1 213.2 105.2 L417.7 386.7 A140 140 0 0 0 363.5 468.8Z",
    curve: "M59.0 493.4 A441 441 0 0 1 320.6 97.1",
    places: [
      { file: "yt.svg", name: "YouTube", at: [244, 264, 33], phone: [234, 270, 40], h: 0.899, ratio: 4.64 },
      { file: "vimeo.svg", name: "Vimeo", at: [232, 330, 35], phone: [226, 362, 40], h: 0.952, ratio: 3.5 },
      { file: "dailymotion.svg", name: "Dailymotion", at: [258, 392, 31], h: 0.818, ratio: 5.6 },
    ],
  },
];

export default function PlacesWheel() {
  return (
    <div className="pw">
      <svg viewBox="0 0 1000 1000" aria-hidden="true" focusable="false">
        <circle className="pw-disc" cx="500" cy="500" r="500" />
        {SLICES.map((s, i) => (
          <g key={s.name}>
            <path className="pw-slice" d={s.slice} />
            <path id={`pw-curve-${i}`} d={s.curve} fill="none" />
            <text className="pw-name">
              <textPath href={`#pw-curve-${i}`} startOffset="50%" textAnchor="middle">{s.name}</textPath>
            </text>
          </g>
        ))}
        <circle className="pw-hub" cx="500" cy="500" r="148" />
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element -- small SVG, nothing to optimize */}
      <img className="pw-brand" src="/assets/river-city-digital-logo-white.webp" alt="River City Digital" width={1120} height={96} loading="lazy" decoding="async" />
      <ul>
        {SLICES.map((s) => (
          <li key={s.name}>
            <span className="sr-only">{s.name}: </span>
            <ul>
              {s.places.map((p) => (
                <li
                  key={p.name}
                  data-wide-only={p.phone ? undefined : ""}
                  style={
                    {
                      "--x": p.at[0],
                      "--y": p.at[1],
                      "--e": p.at[2],
                      "--px": p.phone?.[0],
                      "--py": p.phone?.[1],
                      "--pe": p.phone?.[2],
                      "--h": p.h,
                      "--r": p.ratio,
                    } as CSSProperties
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- small SVG logos, nothing to optimize */}
                  <img src={`/assets/places/${p.file}`} alt={p.name} width={Math.round(40 * p.ratio)} height={40} loading="lazy" decoding="async" />
                  {p.label && <span aria-hidden="true">{p.name}</span>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
