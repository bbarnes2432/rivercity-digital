<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## River City design requirement — September 18, 2026

The user rejected the broad landing-page simplification and explicitly asked to restore all the original sections, colors, hero effects and animations from GitHub history. They also explicitly want to KEEP the free-mockup offer and form at the top. Preserve that combination. Conversion optimization does not authorize removing or collapsing the design, SEO/custom-build/business-system sections or animations. Propose specific visual changes before altering this design again. See docs/DESIGN-RESTORATION-2026-09-18.md. Keep working delivery, conversion tracking, forwarding and ClickCease fixes separate from presentation changes.

The user subsequently clarified that landing-page colors must match the existing navigation branding rather than the separate mint-green palette. Use the shared brand/navigation tokens for buttons and the existing navy, blue and cream supporting surfaces. The navigation button's observed background is `var(--accent)` / #4CA5AD; do not choose a new shade or change the site's navigation branding to fit the landing page.

## Separate service and paid routes — September 28, 2026

The user clarified that `/website-design` is the normal service page and must retain working Home/site navigation. The focused Google Ads version belongs at a separate URL, `/st-louis-web-design`; do not redirect the service page to it or restrict its navigation. Both retain the same design, sections, animation, top mockup form and calls. `/chicago-web-design` remains its separate focused market page. Preserve distinct form/confirmation paths and attribution. Website changes do not authorize unspecified live Google Ads destination changes; follow the management project's exact batch approval rule.

## St. Louis paid-page revision — October 5, 2026

The user adopted the owner's explicit request to rebuild `/st-louis-web-design` section-for-section on the Chicago editorial composition. This supersedes the older preserve-all-sections rule for this named paid route only. Keep the ordinary `/website-design` service page intact. The user subsequently authorized publication on October 5 ("Okay push to production"); see `docs/ST-LOUIS-EDITORIAL-2026-10-05.md`. Main Street Bar & Grill's verified URL/screenshot is pending, so the current portfolio has five verified projects, with its intended fourth slot reserved in code. Shared reviews are prepared for Jon's integration; no live feed configuration was enabled. Chicago popup copy is route-specific family-owned wording. Publication of the reviewed website revision is authorized. No Google Ads changes are authorized by this website request.

## Chicago offer test — October 10, 2026

The user approved the researched Chicago-first consultation offer and coordinated publication. This supersedes the mandatory primary free-mockup CTA for `/chicago-web-design` only. Primary CTA: Discuss my website. Explain goals, pages/features, options and written scope/price before committing. Keep calls, existing design/media/proof and a secondary mockup FAQ; no pricing minimum. Shared components default to the original mockup offer for STL and organic routes. Preserve successful-delivery tracking and legacy analytics IDs. See docs/CHICAGO-CONSULTATION-2026-10-10.md and management change receipts.

## No free mockups anywhere — November 24, 2026

The client (Brandon) confirmed River City does not offer free mockups on the site, and the owner approved removing the offer and publishing. This supersedes the older "keep the free-mockup offer/form" notes above (September 18, September 28, October 10) for `/st-louis-web-design`, `/website-design`, case-study pages and every other route. St. Louis now uses the same `offer="consultation"` pattern as Chicago (Discuss my website; scope and price before building), and the shared components default to consultation. Design, videos, sections, calls, conversion tracking IDs, attribution and legacy `mockup_*` analytics event names are unchanged. No Google Ads changes were made or authorized by this website change.

## St. Charles landing pages — November 30, 2026

Brandon's Trello cards (kRCeGLJl, gkww8j3d, hMGuvoqe) added three new routes for Alpha SEO's link building: `/website-design-st-charles-mo`, `/seo-st-charles-mo` and the Field Note `/notes/4-pillars-of-local-seo`. Copy, title tags, meta descriptions and H1s are Brandon's text verbatim; do not copy text in from `/website-design` or `/local-seo-optimization`, which must stay distinct. The two landing pages share `src/app/_components/st-charles/` (pop-art Main Street hero `hero-pop-st-charles.webp`, town ticker, town cards, Service + FAQPage schema with the layout's `#business` LocalBusiness as provider) and `src/app/styles/st-charles.css`. They are not in the main navigation; they are linked from the St. Charles card on `/service-areas` (only towns with landing pages get buttons), from `/website-design` (not the paid `/st-louis-web-design`) and from `/local-seo-optimization`. The SEO page's Map Pack phone is labeled Example and uses made-up business names; never put real competitors in it. Town-card searches are labeled as examples, not trending data. Per Brandon, the "With River City Digital" column on `/local-seo-optimization` no longer promises rankings ("A clear plan to climb for your main local searches", "Steady work on your Map Pack visibility"). Seth Anthony (St. Charles) is now on `/work` with a screenshot of the live collection page. Brandon's Nov 25 rule stands: every existing URL is kept exactly as is; these changes only add routes. Built on branch `preview/st-charles-pages` for Jon's approval; not merged or published.
