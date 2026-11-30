// All page copy lives here so sections can be edited or added without touching layout code.
// NOTE: the particle background has one shape per scene, in SCENES order (see ParticleField.jsx).

// Phone numbers, used for both calls and WhatsApp. `digits` = country code + number, digits only.
export const PHONE_NUMBERS = [
  { digits: "918104818290", display: "+91 81048 18290" },
  { digits: "918446686116", display: "+91 84466 86116" },
];

// Number the contact form's "Send on WhatsApp" fallback uses (the first one above).
export const WHATSAPP_NUMBER = PHONE_NUMBERS[0].digits;

/**
 * "Get in touch" channels shown next to the contact form. Each link opens the app on click.
 * A channel with several links (e.g. two numbers) lists each one as its own link.
 */
export const CONTACT_CHANNELS = [
  {
    kind: "phone",
    label: "Call us",
    links: PHONE_NUMBERS.map((n) => ({ value: n.display, href: `tel:+${n.digits}` })),
  },
  {
    kind: "office",
    label: "Our office",
    links: [{ value: "Thane, Maharashtra", href: "https://www.google.com/maps/search/?api=1&query=Thane%2C+Maharashtra" }],
    external: true,
  },
  {
    kind: "whatsapp",
    label: "WhatsApp",
    links: PHONE_NUMBERS.map((n) => ({ value: n.display, href: `https://wa.me/${n.digits}` })),
    external: true,
  },
  {
    kind: "instagram",
    label: "Instagram",
    links: [{ value: "@x38_ai_labs", href: "https://www.instagram.com/x38_ai_labs/" }],
    external: true,
  },
];

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#intelligence", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#growth", label: "Marketing AI" },
  { href: "#journey", label: "Process" },
];

export const PILLARS = [
  { title: "Think", text: "AI strategy, models and generative systems." },
  { title: "Build", text: "Products, web and mobile apps, custom software." },
  { title: "Scale", text: "Automation and consulting that compound over time." },
  { title: "Grow", text: "AI Generative Studio creates and posts your marketing." },
];

/**
 * Showcase: interactive sample designs (real pages under src/app/samples/).
 * device: "browser" (shown in a browser window) or "phone" (shown in a phone frame).
 * speed: auto-play scroll speed in pixels per second.
 */
export const SHOWCASE = {
  id: "work",
  name: "Work",
  ghost: "WORK",
  chapter: "Showcase · Sample designs",
  title: "See what we can build.",
  lead: "Interactive sample designs made by our team. Open one to watch it play, or scroll through it yourself.",
  samples: [
    {
      id: "saas",
      name: "Lumora AI",
      type: "AI SaaS website",
      text: "Launch site for an AI product: a living 3D orb and cinematic scroll animations.",
      device: "browser",
      domain: "lumora.demo",
      speed: 190,
      tags: ["Website", "3D", "Scroll animation"],
      pages: [
        { label: "Home", path: "/samples/saas" },
        { label: "Pricing", path: "/samples/saas/pricing" },
      ],
    },
    {
      id: "app",
      name: "Dishly",
      type: "Food delivery app",
      text: "Browse, order and track a delivery live on the map.",
      device: "phone",
      speed: 90,
      tags: ["Mobile app", "iOS & Android"],
      pages: [
        { label: "Home", path: "/samples/app" },
        { label: "Restaurant", path: "/samples/app/restaurant" },
        { label: "Live tracking", path: "/samples/app/tracking" },
      ],
    },
    {
      id: "dashboard",
      name: "Pulseboard",
      type: "Analytics dashboard",
      text: "Live store analytics: a real-time order map, AI copilot and animated charts.",
      device: "browser",
      domain: "app.pulseboard.demo",
      speed: 120,
      tags: ["Web app", "Dashboard", "Data"],
      pages: [
        { label: "Overview", path: "/samples/dashboard" },
        { label: "Customers", path: "/samples/dashboard/customers" },
      ],
    },
  ],
};

/** Growth chapter: AI Generative Studio's marketing automation. */
export const GROWTH = {
  id: "growth",
  name: "Growth",
  ghost: "GROW",
  chapter: "Chapter five · Growth",
  title: "We build it. Our AI markets it.",
  lead:
    "Every product we build can plug into AI Generative Studio, our in-house AI content engine. " +
    "It creates ad and promo videos for your product and posts them to Instagram, Facebook and " +
    "the other platforms you choose. No marketing team, no video editor, no agency.",
  steps: [
    {
      icon: "create",
      title: "Creates your ads",
      text: "AI makes ad videos, reels and captions for your product, in your brand style.",
    },
    {
      icon: "publish",
      title: "Posts them for you",
      text: "Publishes automatically to the platforms you pick, on the schedule you choose.",
    },
    {
      icon: "grow",
      title: "Keeps you growing",
      text: "Your pages stay active every week, so new customers keep finding you.",
    },
  ],
  platforms: ["Instagram", "Facebook", "YouTube", "LinkedIn", "X"],
};

export const SERVICE_CHAPTERS = [
  {
    id: "intelligence",
    name: "Intelligence",
    ghost: "THINK",
    chapter: "Chapter one · Intelligence",
    title: "Teach your business to think.",
    columns: 3,
    services: [
      {
        icon: "ai",
        title: "Artificial Intelligence",
        text: "Custom models for prediction, vision, language and decisions, trained on your data for your problem.",
      },
      {
        icon: "flow",
        title: "AI Integration & Automation",
        text: "AI wired into the tools you already run, from CRM to support desk, so work moves on its own.",
      },
      {
        icon: "gen",
        title: "Generative AI Solutions",
        text: "Assistants, copilots and content engines on large language models, grounded in your knowledge.",
      },
    ],
  },
  {
    id: "products",
    name: "Products",
    ghost: "BUILD",
    chapter: "Chapter two · Products",
    title: "Turn ideas into products people love.",
    columns: 3,
    services: [
      {
        icon: "launch",
        title: "AI-Powered Product Development",
        text: "Products with intelligence built into the core, not bolted on, from concept to launch.",
      },
      {
        icon: "spark",
        title: "Digital Product Innovation",
        text: "Fast discovery, prototypes and experiments that find the idea worth building.",
      },
      {
        icon: "blocks",
        title: "Custom Software Development",
        text: "Software shaped around how your business works: secure, maintainable and fully yours.",
      },
    ],
  },
  {
    id: "platforms",
    name: "Platforms",
    ghost: "SHIP",
    chapter: "Chapter three · Platforms",
    title: "On every screen your customers use.",
    columns: 2,
    services: [
      {
        icon: "web",
        title: "Web Application Development",
        text: "Fast, accessible web apps, from internal dashboards to full SaaS platforms.",
      },
      {
        icon: "android",
        title: "Android App Development",
        text: "Native and cross-platform Android apps tuned for every screen size.",
      },
      {
        icon: "ios",
        title: "iOS App Development",
        text: "Polished iPhone and iPad apps that feel at home on Apple devices.",
      },
      {
        icon: "stack",
        title: "Full-Stack Development",
        text: "Front end, back end, APIs, cloud and data, with one team owning it all.",
      },
    ],
  },
  {
    id: "scale",
    name: "Scale",
    ghost: "SCALE",
    chapter: "Chapter four · Scale",
    title: "Then make it run itself.",
    columns: 2,
    services: [
      {
        icon: "gears",
        title: "Business Process Automation",
        text: "Map, simplify and automate repetitive work: approvals, documents, data entry and reporting.",
      },
      {
        icon: "compass",
        title: "Technology Consulting",
        text: "Architecture, roadmaps and AI readiness, with clear advice on what to build, buy or skip.",
      },
    ],
  },
];

export const STEPS = [
  { title: "Discover", text: "We learn your goals, your users and your data." },
  { title: "Design", text: "Clickable prototypes you can test early." },
  { title: "Build", text: "Short sprints, regular demos, clean code." },
  { title: "Launch & grow", text: "We ship it, then our AI keeps marketing it." },
];

/** Every full-screen scene, in page order. The particle shapes follow this order. */
export const SCENES = [
  { id: "start", name: "Start" },
  { id: "about", name: "About" },
  ...SERVICE_CHAPTERS.slice(0, 3).map(({ id, name }) => ({ id, name })), // intelligence, products, platforms
  { id: SHOWCASE.id, name: SHOWCASE.name },
  ...SERVICE_CHAPTERS.slice(3).map(({ id, name }) => ({ id, name })), // scale
  { id: GROWTH.id, name: GROWTH.name },
  { id: "journey", name: "Process" },
  { id: "contact", name: "Contact" },
];
