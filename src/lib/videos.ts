/* The two voiceover videos from Brandon's Dec 30 2026 build document. File
 * names are his; the scripts are the .vtt captions joined into sentences. If a
 * caption file changes, update the script here too. */

import { SITE_URL } from "@/app/_components/st-charles/towns";

export type SiteVideo = {
  src: string;
  poster: string;
  captions: string;
  /** Full script, one entry per paragraph. */
  script: string[];
};

export const FOUR_THINGS_VIDEO: SiteVideo = {
  src: "/assets/vsl/RCD_Four_Things_Video.mp4",
  poster: "/assets/vsl/RCD_Four_Things_Cover.jpg",
  captions: "/assets/vsl/RCD_Four_Things_Video.vtt",
  script: [
    "Your next customer is already looking. Some of them are on Google. Some are scrolling Facebook. And more of them are asking ChatGPT who to call. So, do they find you? And when they do, do they choose you?",
    "It takes four things working together.",
    "One: your website. It's where people decide whether to trust you. It's also what Google and AI tools read to learn what you do and which towns you serve. If your website is weak, everything else has to work harder.",
    "Two: SEO and AI search. Google shows people a list. ChatGPT names a few businesses. We work on getting you into both, with the right pages on your website, and articles, videos and reviews across the web.",
    "Three: paid ads. When you need calls now, Google and Facebook ads put you in front of people right away. And with a strong website behind them, more of those clicks can turn into calls.",
    "Four: AI that answers. It's nine o'clock on a Sunday night, and somebody needs help. Your AI assistant picks up, answers their questions and books the appointment.",
    "Each one helps on its own. Together, they build on each other. Someone sees your ad, asks ChatGPT about you, and lands on a website that makes the choice easy. That's what we do at River City Digital.",
    "We're a family-owned team, right here in St. Louis. From Chesterfield to Wentzville, you work directly with the people doing the work, and your own dashboard shows you how it's going.",
    "Be the business they find. The one they choose. Tap the button below, and we'll show you your options.",
  ],
};

export const AI_SEARCH_VIDEO: SiteVideo = {
  src: "/assets/vsl/RCD_AI_Search_Explainer.mp4",
  poster: "/assets/vsl/RCD_AI_Search_Explainer_Cover.jpg",
  captions: "/assets/vsl/RCD_AI_Search_Explainer.vtt",
  script: [
    "Search is changing. When someone in St. Louis asks ChatGPT to recommend a plumber or a roofer, and it doesn't recommend you, that call goes across town. And this is only going to matter more. If these tools can't find your business, you're invisible to the people who use them. But if you get ahead now, it's harder for your competitors to catch up.",
    "So what do AI tools look for when they recommend a business? Two things need to be done.",
    "First, your website needs to be set up right. It should say exactly what you do and which towns you serve, and answer the questions your customers ask. It should load fast, have clear headings on every page, and not block AI tools from reading it. But if that's all your agency is doing, they're falling behind.",
    "Second, there are certain websites AI tools go to for answers, and your business needs to be there too. That's really the key. You can update your website all day, but if AI can't find you anywhere else, it won't be enough. It also looks at articles, videos, reviews and social posts.",
    "At River City Digital, we help St. Louis businesses show up in ChatGPT, Claude and Google's AI answers. Here's how it works.",
    "We start by fixing your website so AI tools can read it. Then, every month, we take one question your customers ask, like whether to repair or replace a water heater, and we turn it into eight pieces of content. A news article, a blog post, a long video, a short video, a podcast, an infographic, a slideshow, and social posts.",
    "Each one goes to a different kind of website. The article goes to news sites. The videos go to YouTube. The podcast goes to Spotify and Apple Podcasts. And the infographic goes to Pinterest. Altogether, it goes out to hundreds of websites. That covers a lot more of the web than just another blog post.",
    "We're family-owned, and we're right here in St. Louis. From Chesterfield to Wentzville, we know the towns you serve.",
    "Start with a free AI audit. We'll check what ChatGPT, Claude and Google say when your customers ask for a business like yours, and go over the results with you on a call. Tap the button below to get yours.",
  ],
};

/** VideoObject schema. Used on the home page and /ai-search-visibility only. */
export function videoLd(video: SiteVideo, { name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: [`${SITE_URL}${video.poster}`],
    contentUrl: `${SITE_URL}${video.src}`,
    /* The day this round goes live. */
    uploadDate: "2026-12-30T07:00:00-06:00",
    url: `${SITE_URL}${path}`,
    inLanguage: "en-US",
    transcript: video.script.join(" "),
    publisher: { "@id": `${SITE_URL}#business` },
  };
}
