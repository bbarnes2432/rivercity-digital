export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  /* tone "highlight" sets the quote on a navy panel; use it for the one line a post is built around. */
  | { type: "pullquote"; text: string; cite?: string; tone?: "highlight" }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "callout"; eyebrow: string; text: string }
  /* wrap: the second column holds sentences, not prices, so it may break onto new lines. */
  | { type: "table"; head: string[]; rows: string[][]; wrap?: boolean }
  /* Client-site screenshots only, never stock. */
  | { type: "figure"; src: string; alt: string; width: number; height: number; caption?: string }
  /* Rendered as question/answer pairs and emitted as FAQPage schema. */
  | { type: "faq"; items: { q: string; a: string }[] }
  | { type: "cta"; href: string; label: string }
  /** The local SEO video, the full width of the article. */
  | { type: "localSeoVideo" };

export type Note = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  /* The deck — first paragraph in italic display, sets up the piece. */
  deck: string;
  /* Search-result overrides. The title is used as-is, without the site-name suffix. */
  metaTitle?: string;
  metaDescription?: string;
  /* Byline shown in the meta row and used as the BlogPosting author.
     Without it, schema falls back to River City Digital Co. and no byline shows. */
  author?: string;
  /* Optional featured image, shown under the deck and used for sharing and
     BlogPosting schema. Designed graphics are fine here; never stock photos. */
  image?: { src: string; alt: string; width: number; height: number };
  body: Block[];
};

export const NOTES: Note[] = [
  {
    slug: "ai-search-optimization-local-business",
    title: "Search is changing. Ranking #1 on Google is only part of the job now.",
    metaTitle: "AI Search Optimization for Local Business: What Changed",
    metaDescription: "Search is changing. See how one question changes who ChatGPT recommends, and what AI search optimization for local business comes down to.",
    author: "River City Digital",
    excerpt: "We asked ChatGPT the same thing two ways and got two different lists. Here&rsquo;s what that means for your business, and five things you can do about it.",
    date: "2026-12-30",
    readTime: "7 min read",
    category: "AI Search",
    image: {
      src: "/assets/notes-ai-search-optimization-local-business.webp",
      alt: "Phone on a kitchen table at night showing a question to an AI assistant about care for a mom with early dementia in St. Louis",
      width: 1200,
      height: 630,
    },
    deck: "Picture a daughter in St. Louis at her kitchen table late at night. Her mom has early dementia and lives alone. She&rsquo;s been getting up in the middle of the night, and the family is worried.",
    body: [
      {
        type: "p",
        text: "A few years ago, that daughter would have gone to Google and typed a few words: home care st louis.",
      },
      {
        type: "p",
        text: "Tonight she opens ChatGPT and types what&rsquo;s really going on:",
      },
      {
        type: "pullquote",
        text: "My mom has early dementia and lives alone in St. Louis, Missouri. She needs someone overnight a few nights a week, and we have long-term care insurance. Who should we call?",
      },
      {
        type: "p",
        text: "A few seconds later she has a short list of companies, the reason each one fits, and even what to say when she calls. She hasn&rsquo;t opened a single website yet.",
      },
      {
        type: "p",
        text: "That&rsquo;s how search is changing. If you own a local business, it changes what it takes to get found.",
      },
      {
        type: "h2",
        text: "Same family, same town, two different lists",
      },
      {
        type: "p",
        text: "We wanted to see how much the question matters, so we asked ChatGPT both ways. First the short version: who is the best home care company in St. Louis, Missouri? Then the daughter&rsquo;s version. We asked each one twice, in a brand-new chat every time.",
      },
      {
        type: "list",
        items: [
          "<strong>One company was the second pick for the short question both times.</strong> ChatGPT liked its reviews and its many years in business. When we asked the daughter&rsquo;s question, it didn&rsquo;t make the list either time.",
          "<strong>Another company never came up for the short question.</strong> For the daughter&rsquo;s question, it was second the first time and first the next. ChatGPT told us why: dementia care is its specialty.",
          "<strong>Even the top pick wasn&rsquo;t safe.</strong> The company that came in first for the short question both times led one of the daughter&rsquo;s lists and was missing from the other.",
        ],
      },
      {
        type: "p",
        text: "Same town. Same service. The only thing that changed was the question.",
      },
      {
        type: "p",
        text: "It&rsquo;s a small test, and AI answers can change from one day to the next. But it shows something every owner should know: being recommended for one question doesn&rsquo;t mean you&rsquo;ll be recommended for the next one.",
      },
      {
        type: "p",
        text: "Think of it like Google. You can be #1 for “home care” and on page five for “overnight dementia care.” The families who need overnight dementia care never see you.",
      },
      {
        type: "pullquote",
        tone: "highlight",
        text: "Being recommended for one question doesn&rsquo;t mean you&rsquo;ll be recommended for the next one.",
      },
      {
        type: "h2",
        text: "What&rsquo;s different about how people search",
      },
      {
        type: "p",
        text: "<strong>They describe their situation.</strong> Someone typing into Google picks a few words. Someone talking to ChatGPT can explain the whole thing: the diagnosis, the schedule, the budget, the insurance, the town.",
      },
      {
        type: "p",
        text: "Not everyone writes a paragraph, and plenty of people still type a few words. But when we asked the short question, ChatGPT asked us right back what kind of care we needed and how we planned to pay for it. The details come out either way.",
      },
      {
        type: "p",
        text: "<strong>They look in more than one place.</strong> In a <a href=\"https://www.brightlocal.com/research/consumer-search-behavior-channels/\" target=\"_blank\" rel=\"noopener noreferrer\">2026 BrightLocal survey<span class=\"sr-only\"> (opens in a new tab)</span></a>, 75% of people used more than one channel the last time they looked for a local business. They might check Google, then reviews, then Facebook, then ask ChatGPT what it thinks.",
      },
      {
        type: "p",
        text: "<strong>They&rsquo;re asking AI for recommendations.</strong> <a href=\"https://www.brightlocal.com/research/local-consumer-review-survey/\" target=\"_blank\" rel=\"noopener noreferrer\">BrightLocal also found<span class=\"sr-only\"> (opens in a new tab)</span></a> that 45% of consumers now use ChatGPT or similar tools for local business recommendations. A year earlier, it was 6%.",
      },
      {
        type: "p",
        text: "<strong>Families looking for senior care are already there.</strong> <a href=\"https://www.morningstar.com/news/pr-newswire/20261104dc88257/ai-helps-families-shortlist-senior-living-but-gut-feelings-and-staff-interactions-seal-the-deal-us-news-finds\" target=\"_blank\" rel=\"noopener noreferrer\">U.S. News surveyed<span class=\"sr-only\"> (opens in a new tab)</span></a> more than 500 adults who were researching senior living or had recently moved into it. 70% said they use tools like ChatGPT and Claude to help with the search.",
      },
      {
        type: "h2",
        text: "Why your clicks can drop when your rankings don&rsquo;t",
      },
      {
        type: "p",
        text: "Google is changing too. Many searches now start with an AI answer at the top of the page, before the list of websites. People read it, get what they need and move on.",
      },
      {
        type: "p",
        text: "<a href=\"https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/\" target=\"_blank\" rel=\"noopener noreferrer\">Ahrefs looked at 300,000 keywords<span class=\"sr-only\"> (opens in a new tab)</span></a> and found that when one of those AI answers shows up, the #1 website gets about 58% fewer clicks than expected. So your report can show you holding the top spot, with more people seeing your name, while fewer of them click.",
      },
      {
        type: "p",
        text: "The AI answer doesn&rsquo;t always pick the businesses at the top of the page, either. In a <a href=\"https://www.semrush.com/blog/ai-overviews-are-taking-over-the-map-pack/\" target=\"_blank\" rel=\"noopener noreferrer\">Semrush study of 480 local service searches<span class=\"sr-only\"> (opens in a new tab)</span></a>, 36% of the businesses Google&rsquo;s AI named didn&rsquo;t have a website on page one.",
      },
      {
        type: "p",
        text: "That tells us two things:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "<strong>Ranking well and getting recommended are related, but they aren&rsquo;t the same.</strong> You need to work on both.",
          "<strong>Clicks don&rsquo;t tell the whole story anymore.</strong> Watch your calls, form fills and booked appointments too, and ask every new customer how they found you. “ChatGPT” is an answer you may start hearing.",
        ],
      },
      {
        type: "h2",
        text: "How AI decides who to name",
      },
      {
        type: "p",
        text: "AI tools put an answer together from what they can find about you. That&rsquo;s your website, your reviews, your business listings, and what other websites and videos say about you.",
      },
      {
        type: "p",
        text: "Go back to the daughter&rsquo;s question. Every detail she typed is something AI tries to match:",
      },
      {
        type: "table",
        wrap: true,
        head: [
          "What she typed",
          "What AI needs to find about you",
        ],
        rows: [
          [
            "“Early dementia”",
            "A real page about dementia care, not one line in a list of services",
          ],
          [
            "“Overnight a few nights a week”",
            "The hours and schedules you cover",
          ],
          [
            "“St. Louis, Missouri”",
            "The towns you serve, by name",
          ],
          [
            "“Long-term care insurance”",
            "A clear answer on how you work with it",
          ],
          [
            "“Who should we call?”",
            "Recent reviews, and other websites that mention you",
          ],
        ],
      },
      {
        type: "p",
        text: "If your website says “compassionate care for your loved ones” and stops there, you may be perfect for her mom. AI has no way to know that.",
      },
      {
        type: "p",
        text: "Your own website is only part of it. When <a href=\"https://ahrefs.com/blog/ai-brand-visibility-correlations/\" target=\"_blank\" rel=\"noopener noreferrer\">Ahrefs studied 75,000 brands<span class=\"sr-only\"> (opens in a new tab)</span></a>, being mentioned on YouTube and on other websites had a much stronger connection to showing up in AI answers than how many pages a company had. That doesn&rsquo;t prove one causes the other, but it fits what we see: AI trusts a business more when somebody else is talking about it too.",
      },
      {
        type: "p",
        text: "Making all of that easy to find is what people mean by AI search optimization. For a local business, most of it comes down to saying clearly what you do, where you do it and who you do it for, in as many trusted places as you can.",
      },
      {
        type: "h2",
        text: "What hasn&rsquo;t changed",
      },
      {
        type: "p",
        text: "Please don&rsquo;t throw out your SEO. More than half of the people in BrightLocal&rsquo;s search survey still started on Google, and the <a href=\"/notes/4-pillars-of-local-seo\">4 pillars of local SEO</a> matter as much as ever: your website, your keywords, your content and your backlinks. A lot of the work that helps you on Google also gives AI something solid to read.",
      },
      {
        type: "p",
        text: "People haven&rsquo;t changed much either. In the U.S. News survey, 75% said they wouldn&rsquo;t make a final decision without checking an independent source. AI helps families make the list. Your reviews, your website and the way you answer the phone still help them choose.",
      },
      {
        type: "h2",
        text: "AI search optimization for local business: five things to do this month",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "<strong>Write down the last ten questions customers asked you.</strong> Use their words, not yours. “Do you take long-term care insurance?” is worth more than any slogan.",
          "<strong>Ask ChatGPT three of them.</strong> Include your town. Ask each one twice, in a new chat, and write down who it names and why. The “why” shows you what it found on their website that it couldn&rsquo;t find on yours.",
          "<strong>Look for those answers on your own website.</strong> If a customer would have to call to find out, AI probably can&rsquo;t find it either.",
          "<strong>Give each service its own page.</strong> Dementia care, overnight care and care after a hospital stay are three different searches from three different families. While you&rsquo;re at it, <a href=\"/notes/ai-crawlers-blank-page\">make sure AI can read your site</a>.",
          "<strong>Get talked about in more places.</strong> Ask happy customers for an honest review, keep your <a href=\"/notes/google-business-profile-audit\">Google Business Profile</a> and other listings up to date, and look for ways to be mentioned: local news, associations, community groups, even a short video answering a question you hear every week.",
        ],
      },
      {
        type: "h2",
        text: "It&rsquo;s not just senior care",
      },
      {
        type: "p",
        text: "We used senior care because it&rsquo;s personal and families research it carefully. The same thing happens any time people have a lot to figure out before they pick up the phone: planning a wedding, choosing an estate attorney, finding a financial advisor or <a href=\"/notes/chatgpt-remodel-mockups-who-to-hire\">designing a remodel</a>.",
      },
      {
        type: "p",
        text: "Your customers are already describing exactly what they need. The question is whether your name comes up when they do.",
      },
      {
        type: "h2",
        text: "Does AI recommend your business?",
      },
      {
        type: "p",
        text: "We&rsquo;ll ask the questions your customers ask, show you who gets named, and walk you through <a href=\"/ai-search-visibility\">what it takes to be part of the answer</a>.",
      },
      {
        type: "cta",
        href: "/contact",
        label: "Show me my options",
      },
    ],
  },
  {
    slug: "chatgpt-remodel-mockups-who-to-hire",
    title: "Your customers are designing their remodel in ChatGPT. Then they ask who should build it.",
    metaTitle: "Your Customers Design Their Remodel in ChatGPT. Then They Ask Who to Hire.",
    metaDescription:
      "Homeowners now design their remodel in ChatGPT, then ask it who should build it. Here's how contractors get named in that answer instead of skipped.",
    author: "River City Digital",
    excerpt:
      "Homeowners now design their remodel in ChatGPT, then ask it who should build it. Here&rsquo;s how contractors get named in that answer instead of skipped.",
    date: "2026-12-20",
    readTime: "4 min read",
    category: "AI Search",
    image: {
      src: "/assets/notes-chatgpt-remodel-who-to-hire.webp",
      alt: "A phone showing a chat with an AI assistant. The homeowner uploads a photo of their kitchen and asks for white cabinets, a big island and open shelves, and the assistant replies with a kitchen concept drawing: white cabinets, a teal island with two stools, open shelving and pendant lights. Below it, a large chat bubble asks: Who should build this?",
      width: 1600,
      height: 900,
    },
    deck:
      "At a holiday party last weekend, the conversation turned to home projects, and within a few minutes everyone had their phones out. Not to show photos of their kitchens, but to show the kitchens ChatGPT had designed for them. A new island. A walk-in shower. A back patio with a pergola. People had uploaded a photo of their room, described what they wanted, and gotten back a mockup in seconds.",
    body: [
      {
        type: "p",
        text:
          "If you&rsquo;re a remodeler, contractor or home service company, that moment should get your attention. Because the mockup isn&rsquo;t where the conversation ends.",
      },
      { type: "h2", text: "The next question is “who should build it?”" },
      {
        type: "p",
        text:
          "After a homeowner spends an evening refining their dream bathroom with ChatGPT, the natural next step is to ask it one more question: &ldquo;Who do you recommend in my area to do this?&rdquo; And ChatGPT answers. It names a few companies, explains why, and the homeowner starts there.",
      },
      { type: "h2", text: "Google for quick. AI for big." },
      {
        type: "p",
        text:
          "People use Google when they need something quick: a plumber for a leak, a locksmith, a place to eat tonight. But when they&rsquo;re planning something big, they use ChatGPT or Claude to research it. They compare ideas, budgets, materials and timelines, and they come back to it again and again over weeks. A remodel is all research. That&rsquo;s exactly the kind of decision people now bring to AI tools, and it&rsquo;s the point where they ask who should do the work.",
      },
      {
        type: "pullquote",
        tone: "highlight",
        text:
          "People use Google when they need something quick. They use ChatGPT or Claude when they&rsquo;re researching. And a remodel is all research.",
      },
      {
        type: "p",
        text:
          "The numbers back it up. In <a href=\"https://www.brightlocal.com/research/consumer-review-survey/\" target=\"_blank\" rel=\"noopener noreferrer\">BrightLocal&rsquo;s 2026 Local Consumer Review Survey<span class=\"sr-only\"> (opens in a new tab)</span></a>, 45% of consumers said they use AI tools for local business recommendations, up from 6% the year before. <a href=\"https://www.yext.com/resources/consumer-search-behaviors-findings\" target=\"_blank\" rel=\"noopener noreferrer\">Yext&rsquo;s 2026 Consumer Search Behaviors Report<span class=\"sr-only\"> (opens in a new tab)</span></a> found that 47% of US adults used an AI tool to find a local business in the past month, with in-depth research before a decision as the top use.",
      },
      {
        type: "p",
        text:
          "So the question for your business is simple: when someone in your area finishes designing their project in ChatGPT and asks who should build it, does it name you?",
      },
      { type: "h2", text: "Why most contractors aren&rsquo;t in the answer" },
      {
        type: "p",
        text:
          "ChatGPT, Google&rsquo;s AI and Gemini don&rsquo;t pick companies at random. They recommend businesses they can find clear, trustworthy information about. When we <a href=\"/notes/ai-search-st-louis-hvac-test\">tested 47 St. Louis HVAC contractors on ChatGPT</a>, most never came up at all, and the ones that did had a few things in common:",
      },
      {
        type: "list",
        items: [
          "A website that clearly says what they do and where they do it, with a real page for each service and each area they serve",
          "Reviews and mentions on sites other than their own: Google, industry directories, local news, &ldquo;best of&rdquo; lists",
          "A site AI tools can actually read. Some sites look great to people but <a href=\"/notes/ai-crawlers-blank-page\">come across almost blank to AI crawlers</a>.",
          "Consistent business details everywhere they&rsquo;re listed",
        ],
      },
      {
        type: "p",
        text:
          "None of that is about tricking an AI. It&rsquo;s the same work that helps you <a href=\"/marketing-agency-st-charles-mo\">show up on Google</a>, aimed at a new kind of search.",
      },
      { type: "h2", text: "What to do about it" },
      {
        type: "list",
        ordered: true,
        items: [
          "<strong>Ask it yourself.</strong> Open ChatGPT and ask, &ldquo;Who&rsquo;s the best [your service] company in [your city]?&rdquo; Then ask it to design a project you do and follow up with &ldquo;Who should I hire for this?&rdquo; See who it names and why.",
          "<strong>Build pages for the projects people are dreaming up.</strong> If homeowners are designing kitchens, bathrooms and basements, you want a clear page for each one, with photos of your real work, the areas you serve and answers to the questions people ask before they hire.",
          "<strong>Get talked about outside your own site.</strong> Reviews, local directories and mentions on trusted sites are a big part of what AI tools trust.",
          "<strong>Make sure AI can read your site.</strong> A site <a href=\"/marketing-agency-chesterfield-mo\">built for Google and AI search from day one</a> gives those tools something solid to recommend.",
        ],
      },
      {
        type: "p",
        text:
          "The homeowner at that party is going to hire someone in the next few months. The only question is whether ChatGPT tells them about you.",
      },
      { type: "h2", text: "Is AI recommending your business?" },
      {
        type: "p",
        text:
          "We&rsquo;ll check whether <a href=\"/ai-search-visibility\">ChatGPT, Google&rsquo;s AI and Gemini</a> are naming your business, and show you what it would take to get in the answer.",
      },
      { type: "cta", href: "/contact", label: "Show me my options" },
    ],
  },
  {
    slug: "front-end-vs-back-end-custom-website",
    title: "Front End vs. Back End: What You’re Actually Paying for in a “Custom” Website",
    metaTitle: "Front End vs. Back End: What You're Paying for in a Custom Website",
    metaDescription:
      "Two \"custom website\" quotes can be thousands apart. Here's what a front end and back end really are, what monthly apps cost over time, and what to ask before you sign.",
    author: "River City Digital",
    excerpt:
      "Two &ldquo;custom website&rdquo; quotes can be thousands apart. Here&rsquo;s what a front end and back end really are, what monthly apps cost over time, and what to ask before you sign.",
    date: "2026-12-14",
    readTime: "7 min read",
    category: "Web",
    image: {
      src: "/assets/notes-front-end-vs-back-end.webp",
      alt: "A shop drawn in cross-section. Upstairs, labeled Front end, what your customers see: a storefront with a sign, an awning, a window showing a web page with a Book now button, and an open door. Downstairs, labeled Back end, what runs your business: a back office with inventory shelves, a bookings calendar, an admin screen, a safe for payments and a filing cabinet for contracts.",
      width: 1600,
      height: 900,
    },
    deck:
      "A business owner we were working with recently got two quotes for what sounded like the same project: a custom website with online booking, contracts and payments. Both quotes said &ldquo;custom.&rdquo; One cost a fraction of the other.",
    body: [
      {
        type: "p",
        text:
          "So which one was overpriced? Probably neither. They were quoting two different things, and the word &ldquo;custom&rdquo; was hiding the difference.",
      },
      {
        type: "p",
        text:
          "Here&rsquo;s what you&rsquo;re actually paying for when you buy a website, in plain English, so you can compare quotes with your eyes open.",
      },
      {
        type: "p",
        text:
          "Short on time? <a href=\"#questions-to-ask-before-you-sign\">Jump to the questions to ask before you sign</a>.",
      },
      { type: "h2", text: "The front end and the back end" },
      { type: "p", text: "Every website that does more than show information has two halves." },
      {
        type: "list",
        items: [
          "<strong>The front end</strong> is what your customers see: the design, the pages, the photos, the buttons. Think of it as your storefront.",
          "<strong>The back end</strong> is everything behind the counter: your inventory, your calendar, your bookings, your contracts, your payments and the admin screen where you run it all. Think of it as your back office.",
        ],
      },
      {
        type: "p",
        text:
          "A brochure site with a contact form barely needs a back end. But if customers book, rent, order or pay on your site, the back end is where most of the work is. It&rsquo;s also where most of your money goes, either once or every month.",
      },
      { type: "h2", text: "Three ways a website gets built" },
      {
        type: "p",
        text:
          "<strong>1. A template with plugins.</strong> You start with a ready-made theme and add features with plugins and apps: one for booking, one for forms, one for payments, one for contracts. It&rsquo;s the fastest and cheapest way to launch. The trade-off is that you&rsquo;re stacking tools made by different companies that weren&rsquo;t built to work together.",
      },
      {
        type: "p",
        text:
          "<strong>2. A custom front end on rented software.</strong> A developer designs a custom storefront, then connects it to a booking or e-commerce service you pay for every month. Your site looks custom. The back office is someone else&rsquo;s product, and you rent it. This is a legitimate option, and for a lot of businesses it&rsquo;s the right one. It&rsquo;s just not the same thing as a custom system.",
      },
      {
        type: "p",
        text:
          "<strong>3. A custom front end and back end.</strong> The storefront and the back office are both built for how your business actually runs. Your inventory rules, your booking flow, your contract and your admin are part of your site, not a subscription bolted onto it. It costs more up front and takes longer to build. When it&rsquo;s done, it&rsquo;s yours.",
      },
      {
        type: "figure",
        src: "/assets/notes-three-ways-website-built.webp",
        alt: "Diagram of three ways a website gets built, each with the front end on top and the back end below. Option 1, a template with plugins: a template over separate booking, forms, payments and contracts plugins from different companies. Option 2, a custom front end on rented software: a custom front end connected to rented software paid for every month. Option 3, a custom front end and back end: one system that includes inventory, bookings, contracts, payments and admin.",
        width: 1600,
        height: 2020,
      },
      {
        type: "p",
        text:
          "All three can be called &ldquo;custom&rdquo; in a quote. That&rsquo;s why two quotes can be thousands of dollars apart.",
      },
      { type: "h2", text: "What a real custom back end looks like" },
      {
        type: "p",
        text:
          "Here&rsquo;s the kind of system we scoped this month for a business that rents both event decor and equipment:",
      },
      {
        type: "list",
        items: [
          "Stock tracked by item and by date, so a customer can never book more than you own",
          "A cart that only shows what&rsquo;s still available on the customer&rsquo;s event date",
          "The rental agreement filled in with the customer&rsquo;s order and signed on screen at checkout",
          "Payment, deposits and damage deposits set up the way the owner already runs them",
          "After payment, a one-time code sent to a smart lock, so customers pick up equipment without anyone at a front desk",
          "One admin for both businesses, with every order, signed contract and payment in one list",
        ],
      },
      {
        type: "p",
        text:
          "Could you piece some of that together with plugins and apps? Some of it. But every piece you rent is another monthly bill, another login and another company that can change its price or its features without asking you.",
      },
      { type: "h2", text: "The math: renting your back office vs. owning it" },
      {
        type: "p",
        text:
          "This is the part most quotes leave out. A cheaper build on rented software isn&rsquo;t cheaper forever. You pay for it every month, for as long as you&rsquo;re in business.",
      },
      {
        type: "p",
        text:
          "Here&rsquo;s a real example using one popular rental booking platform&rsquo;s published prices, billed month to month:",
      },
      {
        type: "table",
        head: ["Monthly item", "Cost"],
        rows: [
          ["Booking software, mid-tier plan (includes e-signatures)", "$87/mo"],
          ["Their website builder add-on", "$24/mo"],
          ["Their delivery scheduling add-on", "$9/mo"],
          ["<strong>Total</strong>", "<strong>$120/mo</strong>"],
        ],
      },
      {
        type: "p",
        text:
          "That&rsquo;s $1,440 a year, or $7,200 over five years, before card processing fees. And that&rsquo;s one business, one location and the base number of users. Add a second business, more staff logins, or a separate e-signature tool like DocuSign (from $15 to $65 per user each month), and the number climbs.",
      },
      {
        type: "p",
        text:
          "Now look at the other side. A custom back end costs more on day one. After that, you pay for hosting and upkeep, and there&rsquo;s no per-feature or per-user fee stacked on top. Over five or ten years, the money you&rsquo;re not sending to software companies every month can add up to thousands of dollars.",
      },
      {
        type: "p",
        text:
          "To be fair, custom isn&rsquo;t automatically cheaper. The math works when the subscriptions you&rsquo;d replace add up to more than the build plus hosting over the years you plan to keep the site. Ask for both numbers and do the math for your own business.",
      },
      { type: "h2", text: "The hidden costs of a rented back end" },
      { type: "p", text: "Money isn&rsquo;t the only thing you trade away:" },
      {
        type: "list",
        items: [
          "<strong>Prices go up.</strong> Software companies raise prices and move features into higher plans. You either pay more or switch.",
          "<strong>You work around their rules.</strong> If the software doesn&rsquo;t do it your way, you change your process to fit the software.",
          "<strong>Your data lives in their system.</strong> Customers, orders and history sit in someone else&rsquo;s database. Moving it out can be hard.",
          "<strong>More pieces, more risk.</strong> Every plugin is another thing to update and secure. In 2025, <a href=\"https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/\" target=\"_blank\" rel=\"noopener noreferrer\">91% of new WordPress security holes<span class=\"sr-only\"> (opens in a new tab)</span></a> were found in plugins, not WordPress itself.",
          "<strong>More logins, less clarity.</strong> When booking, contracts and payments live in three tools, nobody sees the whole picture in one place.",
        ],
      },
      { type: "h2", text: "Questions to ask before you sign" },
      {
        type: "p",
        text: "Whatever you choose, these questions will tell you what you&rsquo;re really buying:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Is the booking, checkout and admin system built for me, or is it a service I subscribe to?",
          "If it&rsquo;s a subscription, what does it cost each month, and what does it cost when I add users, locations or features?",
          "Who owns the code and my customer data when the project is done?",
          "What happens if that service raises its prices or shuts down?",
          "Can I see a live site you&rsquo;ve built with the same kind of back end?",
          "What&rsquo;s the timeline, and who actually does the work?",
        ],
      },
      {
        type: "p",
        text:
          "A good developer will answer every one of these clearly. If the answers are vague, that tells you something too.",
      },
      { type: "h2", text: "So which one is right for you?" },
      { type: "p", text: "<strong>A template or rented software makes sense if:</strong>" },
      {
        type: "list",
        items: [
          "Your site mostly shares information and takes a few inquiries",
          "You need to launch fast on a small budget",
          "A booking tool already does exactly what you need, and the monthly fee fits",
        ],
      },
      { type: "p", text: "<strong>A custom front end and back end makes sense if:</strong>" },
      {
        type: "list",
        items: [
          "Bookings, rentals or orders are the business, not a side feature",
          "You&rsquo;ve outgrown tools that make you work their way",
          "You&rsquo;re paying several monthly subscriptions that add up year after year",
          "You want to own the system you&rsquo;re building your business on",
        ],
      },
      {
        type: "p",
        text:
          "There&rsquo;s no wrong answer, only the right fit for how your business runs. The mistake is comparing two quotes as if they&rsquo;re the same product.",
      },
      { type: "h2", text: "Not sure what you&rsquo;re comparing?" },
      {
        type: "p",
        text:
          "We build <a href=\"/website-design\">custom websites</a>, from the storefront to the back office, for businesses that want to own the system they run on. You&rsquo;ll work directly with us, with no account managers and no handoffs. In the St. Louis area? See our <a href=\"/marketing-agency-st-charles-mo\">website design in St. Charles</a>.",
      },
      {
        type: "p",
        text:
          "Send us the quotes you&rsquo;re weighing, and we&rsquo;ll show you your options, honestly, even if the answer is that the cheaper one fits you better.",
      },
      { type: "cta", href: "/contact", label: "Show me my options" },
    ],
  },
  {
    slug: "4-pillars-of-local-seo",
    title: "The 4 Pillars of Local SEO: How Local Businesses Get Found",
    metaTitle: "The 4 Pillars of Local SEO: How Local Businesses Get Found",
    metaDescription:
      "Local SEO comes down to four things: your website, keywords, content and backlinks. Here's how each one works and how they help St. Louis businesses get found.",
    excerpt:
      "Your website, your keywords, your content and your backlinks. Here&rsquo;s how each pillar of local SEO works, and why a weak one makes the others work harder.",
    date: "2026-11-29",
    readTime: "6 min read",
    category: "Local SEO",
    image: {
      src: "/assets/notes-4-pillars-local-seo.webp",
      alt: "The four pillars of local SEO drawn as four columns holding up a roof labeled Local SEO: Website, Keywords, Content and Backlinks",
      width: 1600,
      height: 900,
    },
    deck:
      "When someone searches for a service near them, Google has to decide which businesses to show first. That decision isn&rsquo;t luck, and it isn&rsquo;t only about who has the nicest website. It comes down to four things that work together.",
    body: [
      {
        type: "p",
        text:
          "We call them the four pillars of local SEO: your website, your keywords, your content, and your backlinks. If one of them is weak, the others have to work harder to hold you up. When all four are strong, you show up for the searches that actually bring in customers.",
      },
      { type: "p", text: "Here&rsquo;s what each one means, in plain English." },
      { type: "localSeoVideo" },
      { type: "h2", text: "Pillar 1: Your website (on-site SEO)" },
      {
        type: "p",
        text:
          "Your website is the foundation. Before Google can recommend you, it has to be able to read your site and understand what you do.",
      },
      { type: "p", text: "That means:" },
      {
        type: "list",
        items: [
          "<strong><a href=\"/notes/ai-crawlers-blank-page\">Pages Google can actually read.</a></strong> Some websites load their content after the page opens. Customers see a full site, but search engines can see an almost empty page.",
          "<strong>A clear title and description on every page.</strong> These are what show up in search results, and they tell Google what each page is about.",
          "<strong>Fast load times on phones.</strong> Most local searches happen on a phone, often on the go.",
          "<strong>Business code (schema).</strong> Behind-the-scenes code that tells Google your business name, what you do and where you work.",
        ],
      },
      {
        type: "p",
        text:
          "If your website isn&rsquo;t built right, everything else you do has a weaker foundation to stand on.",
      },
      { type: "h2", text: "Pillar 2: Keywords" },
      {
        type: "p",
        text:
          "Keywords are the words your customers type into Google. The goal is to make sure your website uses the same words they do.",
      },
      {
        type: "p",
        text:
          "A lot of businesses describe themselves the way they talk internally, not the way customers search. A roofer might say &ldquo;exterior envelope solutions&rdquo; when customers are searching &ldquo;roof repair near me.&rdquo;",
      },
      { type: "p", text: "Good keyword work answers a few questions:" },
      {
        type: "list",
        items: [
          "What do customers actually search when they need you?",
          "Which of those searches are realistic to win?",
          "Which page on your site should show up for each one?",
        ],
      },
      {
        type: "p",
        text:
          "For a local business, keywords usually pair a service with a place, like &ldquo;web design St. Louis&rdquo; or &ldquo;plumber St. Charles MO.&rdquo; Each important service and area deserves its own page, so Google has a clear match for each search.",
      },
      {
        type: "p",
        text:
          "Here&rsquo;s a common example. A local service company can show up in Google for hundreds of searches and still get most of its website traffic from just one: people typing the company&rsquo;s own name. Searches like &ldquo;AC repair&rdquo; plus their town, the ones that bring in brand-new customers, brought in only a small slice.",
      },
      { type: "h2", text: "Pillar 3: Content" },
      {
        type: "p",
        text:
          "Content is everything on your site that answers customer questions: service pages, FAQs, blog posts and guides.",
      },
      {
        type: "p",
        text:
          "Google wants to send people to the page that best answers their question. The more helpful, specific content you have, the more searches you can show up for.",
      },
      { type: "p", text: "Good local content:" },
      {
        type: "list",
        items: [
          "Explains your services in detail, not in one sentence",
          "Answers the questions customers ask you on the phone every week",
          "Mentions the areas you serve in a natural way",
          "Stays current, so your site doesn&rsquo;t look abandoned",
        ],
      },
      {
        type: "p",
        text:
          "Content is also what AI tools like ChatGPT and Google&rsquo;s AI answers read when they decide which businesses to recommend. Clear, specific pages are easier for them to quote.",
      },
      { type: "h2", text: "Pillar 4: Backlinks" },
      {
        type: "p",
        text:
          "Backlinks are links to your website from other websites. Google treats them like votes of confidence. When trusted sites link to you, Google takes it as a sign your business is real and worth recommending.",
      },
      {
        type: "p",
        text:
          "Not all links are equal. A link from a respected local news site, a business association or an industry blog carries far more weight than a link from a random directory nobody visits.",
      },
      { type: "p", text: "Good backlinks come from:" },
      {
        type: "list",
        items: [
          "Local business directories and chambers of commerce",
          "Articles and guest posts on relevant websites",
          "Partners, suppliers and community organizations you work with",
          "Local news coverage and sponsorships",
        ],
      },
      {
        type: "p",
        text: "Backlinks take time to build, which is exactly why they matter. They&rsquo;re hard to fake.",
      },
      {
        type: "p",
        text:
          "Be wary of anyone selling hundreds of backlinks for a low monthly price. Those links usually come from spam sites, and instead of helping, they can make Google trust your site less. A handful of real, local links is worth more than thousands of fake ones.",
      },
      {
        type: "p",
        text:
          "We see this all the time. Local businesses we audit often have thousands of websites linking to them, and nearly all of those links come from junk sites. Their Semrush Authority Scores, a 0 to 100 measure of how much search engines are likely to trust a site, end up in the single digits.",
      },
      { type: "h2", text: "How the 4 pillars work together" },
      {
        type: "p",
        text:
          "Think of it like a building. Your website is the foundation. Keywords decide which searches you&rsquo;re aiming for. Content gives Google a reason to send people to you. Backlinks give Google a reason to trust you.",
      },
      { type: "p", text: "Skip one, and the whole thing is less stable:" },
      {
        type: "list",
        items: [
          "A great website with no content has nothing to rank for.",
          "Great content with no backlinks often gets outranked by competitors Google trusts more.",
          "Lots of backlinks pointing to a site Google can&rsquo;t read are mostly wasted.",
        ],
      },
      {
        type: "p",
        text:
          "That&rsquo;s why quick fixes rarely last. Local SEO works best as steady, ongoing work on all four pillars at once.",
      },
      { type: "h2", text: "Where your Google Business Profile fits" },
      {
        type: "p",
        text:
          "Your <a href=\"/notes/google-business-profile-audit\">Google Business Profile</a> is the listing that shows up in the map results, with your hours, photos and reviews. It isn&rsquo;t a fifth pillar so much as the place where all four show up. Google checks that your business name, address and phone number match your website, that your categories match your services, and that customers keep leaving reviews. A complete, active profile backed by a strong website is what helps local businesses show up in the map results.",
      },
      { type: "h2", text: "What this means for local businesses" },
      {
        type: "p",
        text:
          "Whether you serve St. Louis, St. Charles or a small town down the road, the same four pillars apply. The difference is competition. In a busy market, every pillar has to be stronger to stand out. In a smaller one, getting the basics right can put you ahead quickly.",
      },
      {
        type: "p",
        text:
          "The good news is you don&rsquo;t have to guess where you stand. A look at your website, the searches you show up for, your content and the sites linking to you will show which pillar needs the most attention first.",
      },
      { type: "h2", text: "Want to know where your business stands?" },
      {
        type: "p",
        text:
          "We help local businesses build all four pillars, from <a href=\"/website-design\">websites that search engines can actually read</a> to ongoing <a href=\"/local-seo-optimization\">local SEO</a> that keeps you found. You&rsquo;ll work directly with us, with no account managers and no handoffs.",
      },
      {
        type: "p",
        text:
          "<a href=\"/contact\">Send us a message</a> and we&rsquo;ll show you which pillar needs attention first.",
      },
      {
        type: "p",
        text:
          "Search is changing too. <a href=\"/notes/ai-search-optimization-local-business\">See how AI search fits in with the 4 pillars.</a>",
      },
    ],
  },
  {
    slug: "small-business-website-cost-st-charles-mo",
    title: "How Much Does a Small Business Website Cost in St. Charles, MO? (2026 Guide)",
    metaTitle: "How Much Does a Website Cost in St. Charles, MO? (2026)",
    metaDescription:
      "What a small business website really costs in St. Charles, MO in 2026, what drives the price, and how to avoid paying twice. Straight answers, no fluff.",
    excerpt:
      "Quotes run from $500 to $15,000. Here&rsquo;s what a small business website in St. Charles actually costs, and what drives the price.",
    date: "2026-10-18",
    readTime: "7 min read",
    category: "Web",
    deck:
      "If you own a business in St. Charles, you&rsquo;ve probably gotten website quotes that are all over the map. One person says $500. Another says $15,000. A website builder ad says $16 a month. It&rsquo;s hard to know what&rsquo;s fair, what&rsquo;s a trap, and what you actually need.",
    body: [
      {
        type: "p",
        text:
          "This guide gives you straight answers: what <a href=\"/website-design\">small business websites</a> cost in St. Charles in 2026, what drives the price up or down, and the questions to ask before you sign anything.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text:
          "For most small businesses in St. Charles County, a professionally built website costs <strong>$1,500 to $5,000 up front</strong>, plus <strong>$50 to $150 a month</strong> for hosting and upkeep.",
      },
      { type: "p", text: "Here&rsquo;s how that breaks down:" },
      {
        type: "table",
        head: ["Type of website", "Typical up-front cost", "Best for"],
        rows: [
          ["DIY builder (Wix, Squarespace, GoDaddy)", "$0–$500 + $20–$50/mo", "Hobbies, side projects, testing an idea"],
          ["Template site built by a freelancer", "$500–$1,500", "Very simple sites with no growth plans"],
          ["Custom small business website", "$1,500–$5,000", "Restaurants, contractors, salons, professional services, retail"],
          ["Advanced or e-commerce website", "$5,000–$15,000+", "Large product catalogs, booking systems, custom features"],
        ],
      },
      {
        type: "p",
        text:
          "Most of the local businesses we work with, from a cheesecake bakery in Winfield to a bar and grill in Old Monroe to contractors across St. Charles County, land in that $1,500 to $3,500 range.",
      },
      {
        type: "figure",
        src: "/assets/portfolio-lindas-cheesecakes.webp",
        alt: "Small business website designed by River City Digital Co. for a St. Charles area business",
        width: 1440,
        height: 798,
        caption:
          "<a href=\"/work/lindas-cheesecakes\">Linda&rsquo;s Specialty Cheesecakes</a>, Winfield: a custom site with a 39-flavor menu and a request-to-order form.",
      },
      { type: "h2", text: "What actually drives the price" },
      {
        type: "p",
        text: "Two websites can look similar and cost very different amounts. These are the real factors.",
      },
      { type: "h3", text: "1. Custom-built vs. template" },
      {
        type: "p",
        text:
          "A template site starts from a pre-made design and swaps in your logo and photos. It&rsquo;s faster and cheaper, but it often looks like every other business in town, and it usually carries extra code that slows your site down.",
      },
      {
        type: "p",
        text:
          "A custom site is designed around your business and built clean. It loads faster, ranks better on Google, and doesn&rsquo;t fight you when you want to add something later.",
      },
      { type: "h3", text: "2. Number of pages" },
      {
        type: "p",
        text:
          "A one-page site and a twelve-page site are different projects. Most small businesses need 5 to 8 pages: Home, About, Services (or one page per service), a Gallery or Portfolio, FAQ, and Contact.",
      },
      {
        type: "p",
        text:
          "Here&rsquo;s a tip most designers won&rsquo;t tell you: a separate page for each service you offer is one of the best investments you can make. &ldquo;Roof repair St. Charles&rdquo; and &ldquo;gutter installation St. Charles&rdquo; are different searches. One page can&rsquo;t rank well for both.",
      },
      {
        type: "figure",
        src: "/assets/portfolio-mend-health.webp",
        alt: "Mend Health website designed by River City Digital Co., a chiropractic practice site with a page for each service",
        width: 1440,
        height: 798,
        caption:
          "<a href=\"/work/mend-health\">Mend Health</a>, Kirkwood: a page per service, plus six service-area pages.",
      },
      { type: "h3", text: "3. Features" },
      { type: "p", text: "Every extra feature adds time:" },
      {
        type: "list",
        items: [
          "Online booking or scheduling",
          "Online ordering or a store",
          "Payment processing",
          "Custom forms (quotes, catering requests, applications)",
          "Menus, galleries, or event calendars that you update yourself",
        ],
      },
      { type: "h3", text: "4. Content and photos" },
      {
        type: "p",
        text:
          "Who&rsquo;s writing the words and supplying the photos? If you have them ready, the project moves faster and costs less. If your designer writes the copy and sources images, expect that to be reflected in the price. It&rsquo;s usually worth it, because good copy is what turns visitors into calls.",
      },
      { type: "h3", text: "5. SEO built in from day one" },
      {
        type: "p",
        text:
          "This is the biggest difference between a cheap site and a smart one. A website that isn&rsquo;t set up for Google is like a storefront with no sign. At a minimum, a new site should launch with:",
      },
      {
        type: "list",
        items: [
          "A unique title and description on every page",
          "Your business name, phone, and service area shown clearly",
          "Fast load times on phones",
          "Structured data that tells Google what you do and where",
          "Google Search Console and Google Analytics connected",
        ],
      },
      { type: "p", text: "If a quote doesn&rsquo;t mention these, ask." },
      { type: "h2", text: "The monthly costs nobody mentions up front" },
      { type: "p", text: "Your website needs a home after launch. Plan for:" },
      {
        type: "table",
        head: ["Monthly cost", "Typical range", "What it covers"],
        rows: [
          ["Hosting and domain", "$10–$50/mo", "Keeping your site online, fast, and secure"],
          ["Care plan (optional)", "$100–$200/mo", "Updates, new pages, menu or price changes, fixes"],
          ["SEO (optional)", "$500–$1,500/mo", "Ongoing work to rank higher on Google, Maps, and AI search"],
        ],
      },
      {
        type: "p",
        text:
          "A care plan is worth considering if you change things often. Restaurants update menus, contractors add project photos, and retailers run seasonal promotions. Instead of paying per change, you get a set amount of help every month.",
      },
      { type: "h2", text: "Red flags to watch for" },
      {
        type: "p",
        text:
          "We rebuild a lot of websites for St. Charles area businesses. These are the most common reasons owners end up paying twice:",
      },
      {
        type: "list",
        items: [
          "<strong>You don&rsquo;t own your website or domain.</strong> Some companies keep ownership, so if you leave, you lose your site. Always ask: &ldquo;Do I own the domain and the website when we&rsquo;re done?&rdquo;",
          "<strong>Rock-bottom prices with no SEO.</strong> A $400 site that nobody can find on Google isn&rsquo;t a bargain.",
          "<strong>Locked into a long contract.</strong> Hosting and care plans should be month to month.",
          "<strong>No mobile testing.</strong> More than half of local searches happen on a phone. If the site doesn&rsquo;t work well on a phone, it doesn&rsquo;t work.",
          "<strong>Slow load times.</strong> Heavy page builders and stacked plugins can make a site crawl. Google notices, and so do your customers.",
        ],
      },
      { type: "h2", text: "Questions to ask any St. Charles web designer" },
      { type: "p", text: "Before you hire anyone, including us, ask:" },
      {
        type: "list",
        ordered: true,
        items: [
          "Will I own my domain and website?",
          "How many pages and revision rounds are included?",
          "What SEO setup is included at launch?",
          "What happens after launch? What does hosting cost, and what if I need changes?",
          "Can I see websites you&rsquo;ve built for businesses like mine?",
          "How long will it take?",
        ],
      },
      { type: "p", text: "A good designer will answer all six without hesitating." },
      { type: "h2", text: "How we approach it at River City Digital Co." },
      {
        type: "p",
        text:
          "We&rsquo;re a family-owned marketing agency based in St. Louis, and we build websites for small businesses across St. Charles County and the surrounding areas. Every site we build is:",
      },
      {
        type: "list",
        items: [
          "<strong>Custom designed</strong> for your business, not a recycled template",
          "<strong>Fast and mobile-first</strong>, built on modern technology",
          "<strong><a href=\"/local-seo-optimization\">SEO</a>-ready at launch</strong>, with Google Business Profile, Search Console, and Analytics connected",
          "<strong>Yours.</strong> You own your domain and your website.",
        ],
      },
      {
        type: "p",
        text:
          "You work directly with our team from the first conversation to launch, with no account managers and no handoffs. Most projects launch in 2 to 4 weeks.",
      },
      { type: "h2", text: "Frequently asked questions" },
      {
        type: "faq",
        items: [
          {
            q: "How much does a basic website cost in St. Charles, MO?",
            a: "A basic professionally built small business website typically costs $1,500 to $3,500, plus $50 to $150 a month for hosting and upkeep.",
          },
          {
            q: "Is a website builder like Wix or Squarespace good enough?",
            a: "For a hobby or a brand-new idea, it can be. For a business that depends on local customers finding it on Google, a custom site usually loads faster, ranks better, and converts more visitors into calls.",
          },
          {
            q: "How long does it take to build a small business website?",
            a: "Most small business websites take 2 to 4 weeks from kickoff to launch, depending on the number of pages and how quickly content and approvals come in.",
          },
          {
            q: "Do I need SEO if I have a new website?",
            a: "Your site should launch with SEO basics built in. Ongoing SEO is optional, but it&rsquo;s how you move up in Google and Maps over time, especially in competitive categories.",
          },
          {
            q: "Will I own my website?",
            a: "You should. Always confirm in writing that you own your domain and website before you sign.",
          },
        ],
      },
      { type: "h2", text: "Ready to see what your website should cost?" },
      {
        type: "p",
        text:
          "Every business is different, so the best way to get a real number is a quick conversation. Tell us what you do and what you need, and we&rsquo;ll give you a straight quote with no pressure and no surprises.",
      },
      { type: "cta", href: "/contact", label: "Show me my options →" },
      {
        type: "p",
        text:
          "<em>River City Digital Co. builds websites and runs local SEO, AI search visibility, and paid ads for small businesses in St. Charles, St. Louis, and across the Midwest.</em>",
      },
    ],
  },
  {
    slug: "ai-crawlers-blank-page",
    title: "Your website looks great. To ChatGPT, it might be a blank page.",
    excerpt:
      "Both sites looked great in Chrome. Asked for the way an AI crawler asks, each came back as a name and a sentence.",
    date: "2026-09-25",
    readTime: "7 min read",
    category: "AI Search",
    deck:
      "This month we pulled up two local business websites the way an AI crawler does. No browser, no clicking around. Just ask the server for the page and read exactly what comes back.",
    body: [
      {
        type: "p",
        text:
          "Both sites looked great in Chrome. Real photos, clear menus, reviews, a big &ldquo;Order Now&rdquo; button. The kind of site an owner is proud to send people to.",
      },
      {
        type: "p",
        text:
          "Here&rsquo;s what came back when we asked like a crawler: a page title, a one-line description, and nothing else. No services. No phone number. No reviews. No menu. As far as a machine reading that response was concerned, the business was a name and a sentence.",
      },
      {
        type: "p",
        text:
          "That&rsquo;s not a hypothetical problem. It&rsquo;s how a large share of AI search reads the web right now.",
      },
      { type: "h2", text: "Two ways to build the same page" },
      {
        type: "p",
        text:
          "There are two basic ways a website can get a page to your screen, and a visitor can&rsquo;t tell them apart.",
      },
      {
        type: "p",
        text:
          "<strong>The server sends the finished page.</strong> The words, the headings, the phone number are all in the file that arrives. Your browser just displays it.",
      },
      {
        type: "p",
        text:
          "<strong>The server sends an empty shell and a set of instructions.</strong> The file that arrives is mostly blank: a placeholder and a pile of JavaScript. Your browser runs that JavaScript, and <em>then</em> the page builds itself on your screen, usually in under a second.",
      },
      {
        type: "p",
        text:
          "To a person, both look identical. To a machine that doesn&rsquo;t run the instructions, the second one is an empty box.",
      },
      { type: "h2", text: "Google runs the instructions. Most AI crawlers don&rsquo;t." },
      {
        type: "p",
        text:
          "Google figured this out years ago. Its crawler loads the page, runs the JavaScript, and reads what gets built. That&rsquo;s why plenty of shell-style sites rank perfectly well on Google, and why their owners have no reason to think anything is wrong.",
      },
      {
        type: "p",
        text: "The crawlers feeding most AI answers don&rsquo;t do that step.",
      },
      {
        type: "p",
        text:
          "Vercel, the company behind one of the most popular web frameworks, studied AI crawler traffic across its network and reported the numbers: OpenAI&rsquo;s crawler alone was making hundreds of millions of requests a month, with Anthropic&rsquo;s close behind. And across the major AI crawlers they measured, none of them rendered JavaScript. Some would download the script files, but they never ran them. They read the raw page the server handed over and moved on.",
      },
      {
        type: "p",
        text:
          "The notable exceptions were Google&rsquo;s own crawler, which also feeds Gemini, and Apple&rsquo;s. Everything else reads the shell.",
      },
      {
        type: "p",
        text:
          "So the same website can sit on page one of Google and be close to invisible to ChatGPT. Same page, same day, two completely different results.",
      },
      { type: "h2", text: "It hides more than your words" },
      {
        type: "p",
        text:
          "If your site builds itself in the browser, it&rsquo;s not just your headline and service list that go missing.",
      },
      {
        type: "p",
        text:
          "The structured data we keep talking about — the labels that tell a machine &ldquo;<em>this is a bakery, here&rsquo;s its phone number, here&rsquo;s where it is</em>&rdquo; — is often added by that same JavaScript. If the crawler never runs it, the labels never exist. We covered those tags in <a href=\"/notes/five-tags-missing\">The five tags every St. Louis business website is missing</a>. On a shell-style site, you can do all five right and still have a crawler see none of them.",
      },
      {
        type: "p",
        text:
          "In the two sites we pulled, the only things that survived were the page title and meta description, because those happened to be in the shell. Everything that would actually help an AI recommend the business was built later, in a step the crawler skipped.",
      },
      { type: "h2", text: "Who&rsquo;s at risk" },
      {
        type: "p",
        text:
          "Not every site. If you&rsquo;re on a mainstream builder like WordPress, Squarespace, Wix, or Shopify, your pages generally arrive with the words already in them. Still worth a check, but it&rsquo;s usually fine.",
      },
      { type: "p", text: "The risk is concentrated in two places:" },
      {
        type: "list",
        items: [
          "<strong>Custom-built sites on modern JavaScript frameworks</strong> that were set up to build pages in the browser, which is the default for a lot of them.",
          "<strong>Sites spun up quickly with newer AI app builders,</strong> which often produce exactly this kind of shell by default. They look fantastic. They load fast. And they can be nearly blank to the machines deciding who gets recommended.",
        ],
      },
      {
        type: "p",
        text:
          "The frustrating part is that these are often the <em>nicest-looking</em> local sites. Someone invested in a modern build, and it&rsquo;s quietly invisible to the fastest-growing kind of search.",
      },
      { type: "h2", text: "The 30-second test" },
      { type: "p", text: "You don&rsquo;t need any tools for this." },
      {
        type: "list",
        ordered: true,
        items: [
          "Open your homepage in Chrome.",
          "View the page source: <strong>Ctrl+U</strong> on Windows, <strong>⌘ + Option + U</strong> on a Mac.",
          "Press <strong>Ctrl+F</strong> (or <strong>⌘+F</strong>) and search for a sentence you can see on your homepage. Your headline works. So does your phone number.",
        ],
      },
      {
        type: "p",
        text:
          "If it&rsquo;s there, the words are in the page, and crawlers can read them.",
      },
      {
        type: "p",
        text:
          "If it&rsquo;s not — if you see a short page with something like an empty <code>&lt;div id=&quot;root&quot;&gt;&lt;/div&gt;</code> and a stack of script tags — that&rsquo;s what ChatGPT sees when it looks at your business. The page you&rsquo;re proud of is being built after the crawler already left.",
      },
      { type: "h2", text: "The fix usually isn&rsquo;t a rebuild" },
      {
        type: "p",
        text: "This sounds like &ldquo;start over,&rdquo; and it usually isn&rsquo;t.",
      },
      {
        type: "p",
        text:
          "The fix is to have the server send the finished page instead of the shell. Depending on how the site was built, that&rsquo;s called server-side rendering, static generation, or prerendering. The names differ, the result is the same: every page arrives with its words, headings, and structured data already inside it. The design doesn&rsquo;t change. Visitors don&rsquo;t notice anything. The crawler just finally gets something to read.",
      },
      {
        type: "p",
        text:
          "For most sites it&rsquo;s a change to how the site is built and served, plus careful testing to make sure every page comes out complete.",
      },
      { type: "h2", text: "What this means if you run a St. Louis business" },
      {
        type: "p",
        text:
          "In our last few notes we kept coming back to the same three traits the AI-recommended businesses share: consistent facts everywhere, a site a machine can understand, and authority from sources the model trusts.",
      },
      {
        type: "p",
        text:
          "This is the step underneath the second one. Before a machine can understand your site, it has to be able to <em>read</em> it. A beautiful site that arrives blank doesn&rsquo;t get partial credit. It gets skipped, and the AI names someone else.",
      },
      {
        type: "callout",
        eyebrow: "What does ChatGPT see?",
        text:
          "If you&rsquo;re not sure which kind of site you have, that&rsquo;s one of the first things we check when you reach out. We&rsquo;ll pull your site the way the AI crawlers do and show you exactly what comes back. No pitch. We&rsquo;ll just tell you what we see.",
      },
    ],
  },
  {
    slug: "ai-search-st-louis-dentist-test",
    title:
      "We asked ChatGPT to recommend a St. Louis dentist 50 times. It named the same handful every time.",
    excerpt:
      "Hundreds of practices in the metro. A handful got named repeatedly — and the difference wasn&rsquo;t clinical.",
    date: "2026-05-21",
    readTime: "10 min read",
    category: "AI Search",
    deck:
      "Here&rsquo;s a thing that&rsquo;s true now and wasn&rsquo;t eighteen months ago: a meaningful share of people looking for a dentist in St. Louis never open Google. They open ChatGPT, or Gemini, or the AI answer sitting on top of their search — and they take the answer at face value.",
    body: [
      {
        type: "p",
        text:
          "So we ran a test. We asked ChatGPT to recommend a dentist in St. Louis fifty times — varying the neighborhood, the phrasing, the specialty (general, cosmetic, pediatric, emergency) — and logged every practice it named. We wanted to know two things. Which practices get recommended. And <em>why those and not the others.</em>",
      },
      {
        type: "p",
        text:
          "The &ldquo;why&rdquo; is the part that matters, because it&rsquo;s the part you can change.",
      },
      { type: "h2", text: "What we found" },
      {
        type: "p",
        text:
          "Two findings stood out before we even got to the analysis.",
      },
      {
        type: "p",
        text:
          "<strong>First: most practices were never mentioned. Not once.</strong> The St. Louis metro has hundreds of dental practices. Across fifty prompts, a small cluster came up again and again, a slightly larger group came up occasionally, and the vast majority — including some large, well-reviewed, decades-old practices — didn&rsquo;t surface a single time. Being established did not protect you. Being invisible to the model did.",
      },
      {
        type: "p",
        text:
          "<strong>Second: the practices that won weren&rsquo;t always the ones you&rsquo;d expect.</strong> A couple of the most-recommended weren&rsquo;t the biggest names in town. They were mid-sized practices that happened to have done a few specific things right — things that have nothing to do with the quality of their dentistry and everything to do with how machine-readable their business is.",
      },
      {
        type: "pullquote",
        text:
          "That gap — between being a good practice and being a findable one — is the whole story.",
      },
      { type: "h2", text: "The three traits the recommended practices shared" },
      {
        type: "p",
        text:
          "When we lined up the practices ChatGPT named repeatedly against the ones it ignored, three structural traits separated them. Not marketing budget. Not age. Not even review count, entirely. These three.",
      },
      {
        type: "h2",
        text: "1. Their business facts were identical everywhere the model could check",
      },
      {
        type: "p",
        text:
          "The practices that got recommended had the exact same name, address, and phone number on their website, their Google Business Profile, their Facebook page, and the big directories — down to the punctuation. &ldquo;St.&rdquo; vs &ldquo;Saint.&rdquo; Suite number or not. &ldquo;Dr. Jane Smith, DDS&rdquo; vs &ldquo;Jane Smith Dentistry.&rdquo;",
      },
      {
        type: "p",
        text:
          "This sounds trivial. It is not. AI models assemble their answer from many sources, and when those sources disagree about who you even are, the model gets less confident about you and reaches for a business it&rsquo;s <em>sure</em> about instead. Consistency isn&rsquo;t a nicety here — it&rsquo;s how the model decides you&rsquo;re real.",
      },
      {
        type: "p",
        text:
          "The ignored practices, almost without exception, had drift. A different phone number on an old directory listing. An address from a location they moved out of in 2019. Two slightly different business names floating around. Every inconsistency is a small reason for the model to trust you a little less.",
      },
      { type: "h2", text: "2. Their site told a machine exactly what they were" },
      {
        type: "p",
        text:
          "The recommended practices had structured data — the behind-the-scenes labels that tell a crawler <em>&ldquo;this is a dental practice, here&rsquo;s its name, here&rsquo;s where it is, here are its services, here&rsquo;s how to reach it&rdquo;</em> — in place and error-free. Dentist or LocalBusiness schema. Named services. A real address block a machine could read without guessing.",
      },
      {
        type: "p",
        text:
          "The ignored ones mostly had a website that <em>looked</em> fine to a human and said almost nothing to a machine. Pretty photos, a booking button, and underneath the hood, no structured signal about what the business actually is. A person can tell it&rsquo;s a dentist. A crawler assembling an AI answer often can&rsquo;t, quickly and confidently, and so it moves on.",
      },
      { type: "h2", text: "3. They had authority signals the model could find and trust" },
      {
        type: "p",
        text:
          "The practices that came up repeatedly had a footprint beyond their own website — mentions, citations, and references on sources the model already trusts. Local press. Legitimate directories. Community involvement that got written about somewhere other than their own &ldquo;About&rdquo; page.",
      },
      {
        type: "p",
        text:
          "This is the hardest of the three to fake and the most valuable to earn. Anyone can write &ldquo;the best dentist in St. Louis&rdquo; on their own homepage. The model doesn&rsquo;t care what you say about yourself. It cares what <em>other trusted sources</em> say about you. The recommended practices had built that, usually slowly, over time. The ignored ones were talking only to themselves.",
      },
      { type: "h2", text: "The uncomfortable part" },
      {
        type: "p",
        text: "None of these three traits is about being a better dentist.",
      },
      {
        type: "p",
        text:
          "You can be the finest clinician in the city, with the gentlest hygienists and the shortest wait times and a wall of genuinely thrilled patients — and if your name, address, and phone drift across the web, your site says nothing to a machine, and no trusted source has ever mentioned you, the AI recommending dentists to your future patients will not know you exist. It will confidently name three other practices, and the person asking will call one of them.",
      },
      {
        type: "p",
        text: "That&rsquo;s not a knock on the model. It&rsquo;s just how it works.",
      },
      {
        type: "pullquote",
        text:
          "It recommends what it can understand and trust. If it can&rsquo;t understand and trust you, your quality never enters the equation.",
      },
      { type: "h2", text: "What this means if you run a St. Louis business" },
      {
        type: "p",
        text:
          "We used dentists because it&rsquo;s a crowded, high-stakes local category and the query is one people genuinely type. But the pattern holds for every local service business we&rsquo;ve tested — HVAC, law, chiropractic, med spas, home services. The three traits are the same. The businesses AI recommends have consistent facts, machine-readable sites, and earned authority. The ones it ignores are usually missing at least two of the three.",
      },
      {
        type: "p",
        text:
          "The good news is that all three are fixable, and most of your competitors haven&rsquo;t fixed them yet. This is early. The businesses that get machine-readable <em>now</em> are the ones AI will still be recommending when the rest of your market finally notices the shift.",
      },
      {
        type: "callout",
        eyebrow: "Where do you stand?",
        text:
          "Whether AI is recommending you, your competitor, or nobody — that&rsquo;s exactly the kind of thing we look at when you reach out. No pitch. We&rsquo;ll just tell you what we see.",
      },
    ],
  },
  {
    slug: "ai-search-st-louis-hvac-test",
    title:
      "We tested 47 St. Louis HVAC contractors on ChatGPT. Here&rsquo;s what we found.",
    excerpt:
      "Most weren&rsquo;t mentioned. The ones who were shared three structural traits.",
    date: "2026-04-18",
    readTime: "9 min read",
    category: "AI Search",
    deck:
      "Forty-seven companies, the same prompt run from the same fresh ChatGPT session, three weeks of comparison. The result was lopsided enough that we ran it twice to make sure we hadn&rsquo;t broken something.",
    body: [
      {
        type: "p",
        text:
          "We picked the HVAC category because it&rsquo;s saturated, the searches are intent-rich, and the average local site is built on a stack that hasn&rsquo;t changed since 2018. If AI search visibility is going to matter anywhere, it&rsquo;ll matter here first.",
      },
      {
        type: "p",
        text:
          "The prompt: &ldquo;What are the best HVAC contractors near St. Louis for a same-day repair?&rdquo; Run cold from a fresh session, no memory, no plugins. Captured the response, captured the cited sources, did it again from a different network the next day to control for personalization.",
      },
      { type: "h2", text: "What we measured" },
      {
        type: "list",
        items: [
          "Mentioned by name in the answer body",
          "Cited as a source (visible link)",
          "Appears in the &ldquo;sources&rdquo; expansion (clicked through)",
          "Not mentioned at all",
        ],
      },
      { type: "h2", text: "The headline number" },
      {
        type: "p",
        text:
          "Nine of forty-seven companies showed up at all. Three were named in the body. Six were in the sources expansion. The remaining 38 may as well have not had websites — they didn&rsquo;t exist to the model.",
      },
      {
        type: "pullquote",
        text:
          "Three companies got every meaningful AI mention in a 47-business category. The other 44 were invisible.",
      },
      { type: "h2", text: "What the named companies had in common" },
      {
        type: "p",
        text:
          "We pulled apart the three named companies&rsquo; sites — schema, content, citations, link profile, GBP — looking for the structural pattern that separated them from the 44 who didn&rsquo;t make it.",
      },
      {
        type: "list",
        items: [
          "FAQ schema on the home page that answered the exact phrasing customers use, not the keyword variant.",
          "Real third-party citations: a Riverfront Times feature, a podcast appearance, a chamber-of-commerce profile. AI engines weight third-party text heavily.",
          "A &lsquo;service area&rsquo; page that didn&rsquo;t list 200 zip codes — it listed neighborhoods, with a sentence per neighborhood. Specific beats stuffed.",
        ],
      },
      { type: "h2", text: "What didn&rsquo;t correlate" },
      {
        type: "p",
        text:
          "Domain age. PageSpeed score. Volume of reviews. Number of pages. None of those four predicted whether a contractor showed up. We&rsquo;ve seen this in other categories now too — AI ranking and Google ranking are different games even when they look the same from the outside.",
      },
      {
        type: "callout",
        eyebrow: "If you&rsquo;re running an HVAC business",
        text:
          "Don&rsquo;t panic. The work is the same as the work for being cited well anywhere — clear FAQ schema, real third-party mentions, specific service-area copy. Three things, none of them new. Most local sites just don&rsquo;t have any of them yet.",
      },
      { type: "h2", text: "Why this matters now" },
      {
        type: "p",
        text:
          "ChatGPT crossed 600 million weekly users this quarter. Perplexity grew 5x year over year. Google&rsquo;s AI Overview is now the default for half of US queries. The percentage of local-business decisions that start with an AI answer is going up every month, and the structural traits that make a site citable take 30 to 60 days to land. The cost of waiting is compounding.",
      },
      { type: "h2", text: "What we&rsquo;d do next" },
      {
        type: "p",
        text:
          "Run the same test on your category. Pick a prompt your customers would actually use. See if you&rsquo;re mentioned. If you&rsquo;re not, you&rsquo;ve already learned the most important thing about your AI visibility — and the work to fix it is well-scoped.",
      },
    ],
  },
  {
    slug: "google-business-profile-audit",
    title:
      "What we audit when we audit a Google Business Profile.",
    excerpt:
      "A 17-step checklist we run on every new client. Most owners are at 4 of 17.",
    date: "2026-03-22",
    readTime: "11 min read",
    category: "Local SEO",
    deck:
      "Most Google Business Profile audits are seven items long, posted on LinkedIn by a marketer with the word &lsquo;guru&rsquo; in their bio. Ours is 17. We run it cold the first time we look at a new client&rsquo;s account.",
    body: [
      {
        type: "p",
        text:
          "GBP is the single highest-leverage local search asset, and it&rsquo;s the one most often half-finished. We&rsquo;ve walked into accounts with five-figure ad spends running parallel to a profile that hadn&rsquo;t been updated since 2021.",
      },
      { type: "h2", text: "The 17" },
      {
        type: "list",
        items: [
          "Primary category — does it match the highest-volume customer query, not the most accurate trade description?",
          "Secondary categories — three to five, all relevant; not stuffed.",
          "Business name — exact-match to legal entity, no city or keyword stuffing (Google penalizes this now).",
          "Service area — listed by neighborhood and city, not zip code list.",
          "Hours — accurate, including special hours; updated for holidays this quarter.",
          "Phone — local number, ringing the right person; matched on the website.",
          "Website link — pointing to the page that converts, not the homepage if that&rsquo;s a different page.",
          "Booking link — present if applicable; goes to the booking flow, not a contact page.",
          "Description — uses the customer&rsquo;s phrasing in the first 250 characters; mentions service area.",
          "Photos — at least 30, taken in the last 12 months, including team, exterior, interior, and at-work shots.",
          "Logo — high-res, square, navy background or transparent, not a screenshot of the storefront.",
          "Cover photo — landscape, taken at the building, recognizable from the street.",
          "Services — every service listed individually with its own description; pricing where comfortable.",
          "Products — listed if applicable; doesn&rsquo;t hurt if not.",
          "Posts — at least one in the last 30 days; ideally weekly.",
          "Q&A — owner-answered, with the questions seeded by the team if needed.",
          "Reviews — 4.6+ average; responded to (yes, the bad ones too); citing specifics in responses.",
        ],
      },
      {
        type: "pullquote",
        text:
          "Most owners are at four of seventeen. The fix is six weeks of work and 80% of it doesn&rsquo;t cost anything.",
      },
      { type: "h2", text: "What you&rsquo;ll find" },
      {
        type: "p",
        text:
          "Common patterns across the 200+ profiles we&rsquo;ve audited: wrong primary category, missing service area, stale description, fewer than 10 photos, no posts in 90 days, two-word review responses. None of these are technical problems. They&rsquo;re attention problems.",
      },
      { type: "h2", text: "How long a real fix takes" },
      {
        type: "p",
        text:
          "Six weeks, calendar time. Categories and description can change today. Photos take a Saturday. Service area is an hour. Posts are a per-week habit. Q&A is a 90-minute exercise. Reviews are an ongoing conversation with the team. The compounding effect on Map Pack rankings starts at week 3 and meaningfully compounds at week 8.",
      },
      {
        type: "callout",
        eyebrow: "Free version",
        text:
          "We&rsquo;ll run the 17 against your profile and email you a one-page report. No deck. No upsell. The form is below.",
      },
      {
        type: "p",
        text:
          "Your Google Business Profile is one piece. See how it fits into <a href=\"/local-seo-optimization\">local SEO</a>.",
      },
    ],
  },
  {
    slug: "five-tags-missing",
    title:
      "The five tags every St. Louis business website is missing.",
    excerpt:
      "Schema, OG, canonical, robots — the basics, and why most local sites don&rsquo;t have them.",
    date: "2026-02-14",
    readTime: "7 min read",
    category: "Web",
    deck:
      "We crawled the top 100 St. Louis local businesses by Google traffic and looked at their head tags. The results would surprise you only if you haven&rsquo;t looked at a small-business website lately.",
    body: [
      {
        type: "p",
        text:
          "These five tags are what tell search engines and AI engines what your page is, who you are, and how you should be linked to. They&rsquo;re cheap to add, take 20 minutes per page, and they materially change how a local site is interpreted by every modern crawler.",
      },
      { type: "h2", text: "1. LocalBusiness schema (or Service / Organization)" },
      {
        type: "p",
        text:
          "Of 100 sites: 12 had it. The other 88 are leaving structured-data-driven features on the table — knowledge panel, rich results, AI citation eligibility. It&rsquo;s a JSON block in the head; it has no rendering cost. There&rsquo;s no excuse.",
      },
      { type: "h2", text: "2. Canonical link" },
      {
        type: "p",
        text:
          "Of 100: 41 had it correctly set; 12 had it pointing to the homepage on every page (broken); 47 didn&rsquo;t have it. Without canonicals, your /services and /services/ are competing duplicates. Multiply that by every parameter and you have a long-tail SEO problem.",
      },
      { type: "h2", text: "3. Open Graph image + title" },
      {
        type: "p",
        text:
          "Of 100: 23 had a real OG image. The other 77 share to Slack and look like a stock placeholder. Social referrals from a real OG image convert at 2-3x the rate of a default — small lift on small volume, but free.",
      },
      { type: "h2", text: "4. Robots / x-robots-tag" },
      {
        type: "p",
        text:
          "Of 100: 9 had a noindex on a page that shouldn&rsquo;t be public (staging, internal, /thanks); 4 had a noindex on the home page (someone left it on after launch). The other 87 were fine. The 9 are losing rankings to nothing, by accident.",
      },
      { type: "h2", text: "5. hreflang or geo-targeting" },
      {
        type: "p",
        text:
          "Less common, but if you&rsquo;re a Missouri business with Illinois locations: a geo tag in the schema and explicit hreflang where you have multilingual content. Of the 23 with multi-state operations, 0 had it set correctly.",
      },
      {
        type: "pullquote",
        text:
          "Of 100 sites, 1 had all five correct. The other 99 had at least one missing or misconfigured.",
      },
      { type: "h2", text: "How long this takes to fix" },
      {
        type: "p",
        text:
          "An afternoon for a small site. A day for a 30-page site. Most CMS platforms have plugins; on a custom build it&rsquo;s a single edit to the head template and a JSON block per route. The result lands in the index within two crawl cycles, usually a week.",
      },
      {
        type: "p",
        text:
          "Tags are part of your website, and your website is one of the <a href=\"/local-seo-optimization\">4 pillars of local SEO</a>.",
      },
    ],
  },
  {
    slug: "how-ai-search-works",
    title:
      "How AI search actually works, in 800 words.",
    excerpt:
      "From web crawl to schema to citation to answer. The whole pipeline, no jargon.",
    date: "2026-01-30",
    readTime: "6 min read",
    category: "AI Search",
    deck:
      "Most explanations of AI search come in two flavors: too academic to act on, or too vague to be true. This is the 800-word middle.",
    body: [
      { type: "h2", text: "The pipeline, in five steps" },
      {
        type: "p",
        text:
          "When ChatGPT, Perplexity, or Gemini answers a query like &lsquo;best dentist near St. Louis,&rsquo; five things happen behind the scenes — and your site can be present at any one of them.",
      },
      {
        type: "list",
        items: [
          "Index — the engine has crawled and stored a representation of your page (and the web&rsquo;s pages, plus third-party text about you).",
          "Retrieve — when the query comes in, the engine pulls the small set of documents most likely to answer it. This is mostly vector similarity plus traditional ranking signals.",
          "Synthesize — the language model writes a paragraph using the retrieved documents as context.",
          "Cite — the synthesizer references one to three sources, picking those most likely to be authoritative for the specific claim.",
          "Render — the answer plus citations is shown to the user, sometimes with follow-up suggestions.",
        ],
      },
      { type: "h2", text: "Where you can win" },
      {
        type: "p",
        text:
          "You can&rsquo;t change the model. You can change what gets retrieved and what gets cited. That&rsquo;s the entire game. Three levers:",
      },
      {
        type: "list",
        items: [
          "Be in the index. Crawlable, indexable, present in the corpora the engines train and retrieve from. This is the SEO basics — sitemap, robots, internal links, schema.",
          "Be retrievable. Your content matches the embedding the engine generates from the query. Specific, well-structured answers beat keyword-stuffed paragraphs.",
          "Be citable. Third-party text refers to you in plausibly authoritative ways — local press, podcasts, a Wikipedia page, citations across .gov and .edu domains.",
        ],
      },
      {
        type: "pullquote",
        text:
          "AI search rewards specificity in ways traditional SEO never did. &lsquo;Best dentist&rsquo; is a keyword. &lsquo;Best dentist for kids in Webster Groves on a Saturday&rsquo; is a citation magnet.",
      },
      { type: "h2", text: "What changed for local businesses" },
      {
        type: "p",
        text:
          "The single biggest shift: the &lsquo;long tail&rsquo; got short. A user used to type &lsquo;dentist near me&rsquo; and click through ten options. Now they ask the AI a fully-formed question, get one paragraph, click one option. The number of impressions per query went down; the value of being the cited option went up by an order of magnitude.",
      },
      { type: "h2", text: "Where we focus the work" },
      {
        type: "p",
        text:
          "We focus 60% on FAQ schema and answer-pages tuned to retrieval, 30% on third-party citations and authority signals, 10% on the basics. The basics still matter — but most local sites have those covered already. The retrieval and citation work is the lever that&rsquo;s rarely pulled.",
      },
    ],
  },
];

export const NOTE_SLUGS = NOTES.map((n) => n.slug);

export function getNote(slug: string) {
  return NOTES.find((n) => n.slug === slug);
}
