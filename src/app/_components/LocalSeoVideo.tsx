import { LOCAL_SEO_VIDEO } from "@/lib/videos";
import InViewVideo from "./InViewVideo";
import "./city/city.css";

/** The local SEO video above the 4 pillars on the city pages (Brandon, Dec 29
 * 2026). No VideoObject schema here: that is on /local-seo-optimization only. */
export default function LocalSeoVideo() {
  return (
    <div className="city-video-frame city-video-frame--pillars fx-reveal">
      <InViewVideo
        src={LOCAL_SEO_VIDEO.src}
        poster={LOCAL_SEO_VIDEO.poster}
        captions={LOCAL_SEO_VIDEO.captions}
        label="Your website has a credit score: the 4 pillars of local SEO"
        className="rcd-hook-video--feature"
      />
    </div>
  );
}
