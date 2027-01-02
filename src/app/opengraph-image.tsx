import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "River City Digital. Be the business they find. The one they choose.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CREAM = "#F6F2EA";
const NAVY = "#1E3A5F";
const TEAL = "#4CA5AD";

/* The share card: the navy logo, the slogan and the web address (Brandon, Dec 30 2026). */
export default async function Image() {
  const root = process.cwd();
  const [logo, semibold, bold] = await Promise.all([
    readFile(join(root, "public/assets/river-city-digital-logo-navy.png"), "base64"),
    readFile(join(root, "src/assets/fonts/BarlowCondensed-600.ttf")),
    readFile(join(root, "src/assets/fonts/BarlowCondensed-700.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: CREAM,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px 60px",
          borderBottom: `14px solid ${TEAL}`,
          fontFamily: "Barlow Condensed",
          color: NAVY,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`data:image/png;base64,${logo}`} width={760} height={65} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 100,
            lineHeight: 1,
            fontWeight: 700,
            textTransform: "uppercase",
          }}
        >
          <span>Be the business they find.</span>
          <span style={{ color: "#2F7F87" }}>The one they choose.</span>
        </div>
        <div style={{ display: "flex", fontSize: 34, fontWeight: 600 }}>rivercitydigitalco.com</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Barlow Condensed", data: semibold, weight: 600, style: "normal" },
        { name: "Barlow Condensed", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
