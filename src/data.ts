// Content is sourced from the CV, public repository READMEs, and local copies of the Zikola
// project documentation. No private source code, credentials, client data or screenshots with
// customer data are published here. Edit this file to update the site.

export const profile = {
  name: "Eslam Osama",
  shortName: "Eslam Osama",
  title: "AI & Machine Learning Engineer",
  location: "Egypt",
  email: "eslamosamamahmoud3@gmail.com",
  phone: "+201095178021", // from the CV
  phoneDisplay: "+20 109 517 8021",
  whatsapp: "https://wa.me/201095178021", // personal number, separate from the bot lines
  github: "https://github.com/Eslamusamaaa",
  linkedin: "https://www.linkedin.com/in/eslam-usamaaa",
  upwork: "https://www.upwork.com/freelancers/~014999bcd8fb241ec1?viewMode=1",
  cvUrl: "cv/Eslam-Osama-Mahmoud-CV.pdf" as string | null, // file lives in /public/cv
  cvLabel: "Download CV",
};

// Saudi mobile numbers are 9 digits starting with 5; wa.me needs country code + digits only.
const wa = (local: string) => `https://wa.me/966${local.replace(/\D/g, "")}`;

export const whatsappBots = [
  {
    id: "yuki-cat",
    title: "Yuki Cat",
    number: "55 077 5526",
    href: wa("55 077 5526"),
    blurb: "Cat food and supplies: browse the catalog, ask questions, track an order.",
  },
  {
    id: "clove",
    title: "Clove",
    number: "55 224 8335",
    href: wa("55 224 8335"),
    blurb: "Spices, coffee and tea: product picks and answers from the store's own catalog.",
  },
];

export type Link = { label: string; href: string };
export type Step = { title: string; note: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  group: "professional" | "personal";
  status: string;
  summary: string;
  tags: string[];
  image?: { src: string; alt: string };
  video?: { url: string; id: string; title: string };
  /** Further explanation videos, shown on the case-study page after the main one. */
  moreVideos?: { url: string; id: string; title: string }[];
  samples?: { src: string; text: string; note: string }[];
  proof?: { src: string; alt: string; caption: string };
  diagram?: { src: string; alt: string; caption: string; width: number; height: number };
  overview: string;
  problem: string;
  flowTitle: string;
  flowCaveat?: string;
  flow: Step[];
  implementation: { heading: string; body: string }[];
  stack: { name: string; role: string }[];
  challenges: { challenge: string; solution: string }[];
  results: string[];
  limitations: string[];
  next: string[];
  links: Link[];
  /** Prominent external links, shown on the card and under the page title. */
  actions?: Link[];
  contribution: string;
  role?: string;
  outcome?: string;
  /** Filter categories used by the work section. */
  cats: string[];
  /** Small visual motif drawn on cards. */
  motif: "quiz" | "meeting" | "chat" | "mic" | "call" | "analytics" | "volley" | "pose" | "pharma" | "assess" | "speech" | "scan" | "medllm" | "ecosystem" | "energy" | "topics" | "gear" | "sleep";
  /** One true sentence shown on the collapsed card. */
  oneLine: string;
};

export const projects: Project[] = [
  {
    slug: "rashihli-salla-widget",
    title: "Rashihli: AI shopping quiz for Salla stores",
    kind: "Zikola · multi-tenant SaaS · Salla app",
    group: "professional",
    status: "Approved and listed on the Salla App Store · private repository",
    summary:
      "A Salla app that designs a short quiz from each store's own products, asks shoppers a few questions on the storefront and ends in up to three ranked recommendations, each with the reason it fits. Merchants manage it from a panel inside their Salla dashboard.",
    tags: ["TypeScript", "PostgreSQL", "Salla API", "LLM", "Multi-tenant"],
    image: { src: "img/rashihli-logo.png", alt: "Rashihli logo: a purple tile with a check mark" },
    video: { url: "https://www.youtube.com/watch?v=EIuLRemSntw", id: "EIuLRemSntw", title: "رشّحلي — مساعد تسوّق ذكي لمتاجر سلة" },
    moreVideos: [{ url: "https://www.youtube.com/watch?v=mbIfK9MzrwE", id: "mbIfK9MzrwE", title: "رشّحلي | كويز ذكي يرشّح لعملائك المنتج المناسب — لمتاجر سلة" }],
    overview:
      "Rashihli (رشّحلي) is an app on the Salla App Store. A merchant installs it, the store's catalogue imports automatically, and a launcher appears on the storefront. Shoppers answer a few short questions, written from that store's own products in Arabic, and get up to three ranked recommendations, each with the reason it fits. Merchants manage the quiz from a panel inside their Salla dashboard. One backend serves many stores.",
    problem: "",
    flowTitle: "",
    flow: [],
    cats: ["Agents", "Commerce"],
    motif: "quiz",
    oneLine: "Approved on the Salla App Store: a multi-tenant app whose quiz is designed from each store's own products and costs nothing to serve.",
    implementation: [],
    stack: [
      { name: "TypeScript, Node.js 20, Express", role: "Backend, quiz engine and Salla adapter" },
      { name: "PostgreSQL (pg, JSONB)", role: "Multi-tenant storage: catalogue copy, quiz trees, plans, usage, analytics; tables created on boot" },
      { name: "Salla OAuth, Admin API, webhooks, Embedded SDK", role: "Install flow, catalogue sync, live updates, panel inside the dashboard" },
      { name: "Claude Haiku 4.5 via OpenRouter", role: "Quiz-tree design under a per-build spend cap, plus merchant-question help" },
      { name: "Vanilla JS in a shadow root", role: "Storefront widget with no build step" },
      { name: "React 18, esbuild", role: "Merchant panel, Arabic first, light and dark" },
      { name: "Resend", role: "One-time login codes" },
      { name: "Docker, Traefik", role: "Two-container deployment on a shared VPS" },
      { name: "nginx", role: "Landing page at rashihli.app with a strict CSP" },
      { name: "pg-mem", role: "Real repository queries in verification, with no database to provision" },
    ],
    challenges: [],
    results: [],
    limitations: [],
    next: [],
    links: [
      { label: "View the app on the Salla App Store", href: "https://apps.salla.sa/en/app/332818570" },
      { label: "Landing page (rashihli.app)", href: "https://rashihli.app/" },
    ],
    actions: [
      { label: "Salla App Store", href: "https://apps.salla.sa/en/app/332818570" },
      { label: "Landing page", href: "https://rashihli.app/" },
    ],
    contribution:
      "I built Rashihli end to end: the backend, catalogue adapter, quiz engine, merchant and admin panels, storefront widget, billing and plan logic, and the landing page. Every commit in the repository is from my account.",
  },
  {
    slug: "zikola-meeting-assistant",
    title: "Zikola AI Meeting Assistant",
    kind: "Zikola · browser extension + dashboard + API",
    group: "professional",
    status: "Deployed on Vercel · private repository",
    summary:
      "A Chrome extension that records Google Meet audio, a FastAPI backend that transcribes and analyzes it in Arabic and English, and a dashboard that turns meetings into reviewed reports.",
    tags: ["Chrome MV3", "FastAPI", "Deepgram", "Gemini", "WebAuthn"],
    overview:
      "The system captures a meeting, attributes speech to the right attendees, produces a transcript, summary, action items and sentiment, and exports PDF and Word reports. It is multi-tenant across several Zikola brands, with passwordless authentication and an admin console.",
    problem:
      "Meeting platforms mix everyone's audio into one stream, and Arabic meetings are full of colloquial speech. Useful output needs the right names on the right words, structured results, and access control that fits an organization.",
    flowTitle: "From meeting to report",
    flow: [
      { title: "Extension", note: "Captures tab audio and microphone, scrapes participant names from the Meet DOM" },
      { title: "Upload", note: "Chunked audio and speaker timeline to the FastAPI backend" },
      { title: "Speech-to-text", note: "Deepgram transcription with diarization, Arabic and English" },
      { title: "Alignment", note: "Custom word-alignment maps speaker tags to attendee names" },
      { title: "LLM analysis", note: "Gemini 2.5 Flash via OpenRouter: summary, action items, sentiment" },
      { title: "Reports", note: "PDF for users, Word for admins; stored in PostgreSQL" },
    ],
    cats: ["Voice", "Agents"],
    motif: "meeting",
    oneLine: "Working end to end: browser capture, Arabic and English transcription, reviewed reports in PDF and Word.",
    implementation: [
      {
        heading: "Dual-channel audio capture",
        body: "A Manifest V3 extension records the tab and the local microphone as separate streams, calibrates gain, and mixes them into fragmented WebM chunks. Participant names come from the active tiles in the Meet page.",
      },
      {
        heading: "Names on the right words",
        body: "A custom Python word-alignment algorithm (±1.5 s) combined with DOM metadata filters audio bleed and maps diarization tags to attendees; a fuzzy name-deduplication step merges variants of the same person.",
      },
      {
        heading: "Async analysis pipeline",
        body: "A parallel asyncio pipeline splits multi-hour transcripts into dynamic chunks. A state-machine auto-repair parser guarantees valid JSON for summaries, action items and sentiment, and the backend computes speaking share and participation per attendee.",
      },
      {
        heading: "Serverless constraints",
        body: "Vercel's 4.5 MB payload limit is handled with 3 MB chunked streaming and a direct-transcription path for long recordings; hybrid analytics are persisted via SQLAlchemy for dashboard re-analysis.",
      },
      {
        heading: "Security and administration",
        body: "OTP onboarding with WebAuthn passkeys, refresh-token rotation, multi-tenant role-based access, automated offboarding, JWT invalidation and an immutable audit log. A React dashboard offers meeting folders, review status and notes, and report download.",
      },
    ],
    stack: [
      { name: "Chrome Extension (MV3, TypeScript)", role: "Audio capture and participant metadata" },
      { name: "FastAPI, SQLAlchemy, PostgreSQL", role: "API, persistence, multi-tenancy" },
      { name: "Deepgram", role: "Speech-to-text with diarization" },
      { name: "Gemini 2.5 Flash via OpenRouter", role: "Meeting analysis and speaker-name resolution" },
      { name: "ReportLab, python-docx", role: "PDF and Word report generation" },
      { name: "React + Tailwind, Vercel", role: "Dashboard and hosting" },
    ],
    challenges: [
      { challenge: "Audio bleed between tab and mic", solution: "Dual-stream capture plus time-windowed word alignment against DOM speaker metadata." },
      { challenge: "Model output that must be valid JSON", solution: "Dynamic chunking and a state-machine repair parser." },
      { challenge: "Platform payload limits", solution: "Chunked streaming and a direct-transcription path." },
    ],
    results: ["Working end to end: extension, backend, dashboard, reports and admin console, with simulation scripts that exercise the full flow."],
    limitations: [
      "Meeting data, recordings and the admin screenshots contain employee information and are intentionally not shown.",
      "No accuracy or usage figures are published here.",
    ],
    next: [],
    links: [],
    contribution:
      "I am the main committer and built the extension, alignment, analysis pipeline, security model and reports described above.",
    role: "Main developer: extension, alignment, analysis pipeline, security and reports.",
    outcome: "Working end to end: extension, backend, dashboard, reports and admin console.",
  },
  {
    slug: "whatsapp-ai-chatbots",
    title: "AI customer assistant on WhatsApp",
    kind: "Zikola · multi-tenant SaaS · WhatsApp + web",
    group: "professional",
    status: "Live for online stores at Zikola · try the demo lines below · private repositories",
    summary:
      "A multi-tenant, bilingual (Arabic/English) WhatsApp AI assistant that serves many businesses from one platform, for sales, customer support or general inquiries. It runs today for online stores: a store onboards with just its storefront URL, its catalog syncs automatically, and the bot answers shoppers from that store's real catalog and customer data. A companion mobile app lets merchants watch the bot and step in.",
    tags: ["WhatsApp Cloud API", "LangGraph", "RAG", "Multi-tenant", "PWA"],
    overview:
      "At Zikola I built a WhatsApp AI assistant platform that answers, sells to and supports customers inside the chat app they already use, for many businesses at once. The same engine can answer support questions or general inquiries from any business's own information; its first deployment is for online stores. A merchant onboards by giving the storefront URL; the catalog is imported and kept in sync automatically. Shoppers get deterministic button menus for the steps that must be exact, and a LangGraph agent for open questions that reaches the catalog only through a fixed tool registry, so it cannot invent products or prices. The bot understands voice notes and photos, tracks orders and hands over to a person. Around it sits a control plane for releases, Meta connections, plans and campaigns, and a separate Arabic-first mobile app where merchants monitor the conversations.",
    problem:
      "Free-text-only bots tend to invent products, prices and links, while button-only bots feel rigid. Customers send voice notes and photos instead of typing. And a platform that serves many stores has to keep every store's data, credentials and customers apart, onboard a new store without engineering work, and still let the merchant see what the bot said and take over when it matters.",
    flowTitle: "What happens to a customer message",
    flow: [
      { title: "Signed webhook", note: "Text, a button tap, a voice note or a photo arrives; the signature is verified and the store is resolved" },
      { title: "Understand the input", note: "Voice notes are transcribed; photos are read with OCR and image understanding" },
      { title: "Route", note: "Button taps go to deterministic menus with no model call; free text goes to the LangGraph agent" },
      { title: "Grounded tools", note: "The agent reads catalog, orders and customer data only through a fixed tool registry and RAG" },
      { title: "Reply", note: "Buttons, product cards, photos or text, or a handoff to a person" },
      { title: "Merchant app", note: "The conversation is classified by intent, redacted, and pushed to the merchant's phone" },
    ],
    cats: ["Agents", "Commerce"],
    motif: "chat",
    oneLine: "One platform, many stores: a WhatsApp bot that onboards from a storefront URL, answers only from the real catalog, and keeps the merchant in the loop.",
    implementation: [
      {
        heading: "Onboard with a storefront URL",
        body: "A new store needs only its storefront URL. The catalog is imported and kept in sync automatically, and each store gets its own catalog, settings, WhatsApp connection and plan on the same platform.",
      },
      {
        heading: "Deterministic menus for the exact steps",
        body: "Browsing by category, price or style, product details and order tracking run as button menus. Taps arrive as exact machine ids and are handled without any model call, so they are instant, cheap and cannot mis-identify a product or an order.",
      },
      {
        heading: "An agent that cannot invent products",
        body: "For open questions a stateful LangGraph agent decides what to do, but it reaches the catalog and customer data only through a fixed tool registry backed by RAG over the store's own content. Prices, stock, links and images come from tools, so the database decides what is true and the model decides what to do.",
      },
      {
        heading: "Voice notes, photos and handoff",
        body: "Voice notes go through speech-to-text and are answered like typed messages. Photos are read with OCR and image understanding, so a customer can send a picture and get matching products back. Order tracking and a handoff to a person are built in.",
      },
      {
        heading: "Security built for many tenants",
        body: "Row-level tenant isolation keeps every store's data apart in the database. Store credentials are encrypted at rest, incoming webhooks are signature-checked, and the admin console requires two-factor sign-in.",
      },
      {
        heading: "A control plane for the platform",
        body: "Bot versions are released and rolled out as versioned releases. Each client has its own Meta (WhatsApp) connection, plan allowances limit usage per store, and marketing campaigns only reach customers whose consent is recorded.",
      },
      {
        heading: "A mobile app for merchants",
        body: "A separate Arabic-first mobile PWA lets merchants watch how the bot replies, step in at the right moment, and get a push notification when it responds. Customer messages are classified by intent, for example a return request, and personal data is redacted before any AI call, so the merchant knows a customer wrote in and that the bot already answered.",
      },
    ],
    stack: [
      { name: "WhatsApp Cloud API (Meta)", role: "Messaging channel, per-client connections and signed webhooks" },
      { name: "LangGraph, LangChain", role: "Agent, routing and the fixed tool registry" },
      { name: "RAG with a vector store", role: "Retrieval over each store's catalog and content" },
      { name: "Speech-to-text, OCR and image understanding", role: "Voice notes and photos" },
      { name: "FastAPI, PostgreSQL (row-level security), Redis", role: "Backend, tenant isolation and state" },
      { name: "PWA with Web Push", role: "Arabic-first merchant app and notifications" },
    ],
    challenges: [
      { challenge: "Wrong images and invented URLs or prices", solution: "The model reaches data only through a fixed tool registry; it never types a URL, price or image link." },
      { challenge: "Paying for a model call on every button tap", solution: "Deterministic menus handle taps with no model call; the agent is used only for free text." },
      { challenge: "Many stores on one platform", solution: "Row-level tenant isolation, encrypted per-store credentials and per-client Meta connections." },
      { challenge: "Merchants need to know what the bot said", solution: "A merchant app with intent classification, push notifications and PII redaction before any AI call." },
    ],
    results: [
      "Live for online stores at Zikola, with two demo stores you can message on this page.",
      "New stores onboard from a storefront URL without engineering work.",
    ],
    limitations: [
      "The assistant advises, tracks and links; checkout happens on the store's website.",
      "No conversion or usage figures are published here.",
    ],
    next: [],
    links: [],
    contribution:
      "At Zikola I built the platform: the bot and its agent, the tool registry and retrieval layer, the WhatsApp integration, the multi-tenant security and control plane, and the merchant mobile app.",
  },
  {
    slug: "ai-voice-assistants",
    title: "AI voice assistants",
    kind: "Zikola · real-time voice · RAG",
    group: "professional",
    status: "Working prototypes and integrations · private repositories",
    summary:
      "Real-time Arabic voice assistants that answer from a knowledge base: advising shoppers, explaining things on a website, or adding a voice layer to a chatbot or an existing system.",
    tags: ["Deepgram", "ElevenLabs", "RAG", "LangGraph"],
    overview:
      "A voice assistant is a pattern more than a single product, so I built it as a reusable pipeline: speech in, retrieval over the right knowledge base, a language model, and speech out, all streaming so the conversation feels natural. The same pipeline has been pointed at different problems: advising a shopper and recommending from a catalog, explaining something a visitor does not understand on a website, and adding voice to a chatbot or another system.",
    problem:
      "Typing a question is a barrier for many people. A voice assistant has to be fast enough to feel like a conversation, sound natural in spoken Arabic, let the user interrupt, and only say what its knowledge base supports.",
    flowTitle: "A spoken turn",
    flow: [
      { title: "Microphone", note: "Audio streamed to the server in real time" },
      { title: "Speech-to-text", note: "Streaming Arabic recognition" },
      { title: "Retrieval", note: "RAG over the knowledge base for that use case" },
      { title: "Language model", note: "Streaming answer with tool calling" },
      { title: "Text-to-speech", note: "Synthesised sentence by sentence as the answer is written" },
      { title: "Playback", note: "Barge-in stops the assistant the moment the user speaks" },
    ],
    cats: ["Voice", "Agents"],
    motif: "mic",
    oneLine: "Real-time voice assistants that answer from your own data, built for different problems and plugged into different systems.",
    implementation: [
      {
        heading: "Latency by design",
        body: "Recognition, generation and synthesis all stream. Each complete sentence goes to speech synthesis as soon as it is ready, so time to first audio depends on the first sentence rather than the whole reply.",
      },
      {
        heading: "Barge-in and turn-taking",
        body: "A state machine moves between listening, thinking and speaking. Interrupting the assistant cancels the model request, the speech synthesis and the playback together, because cancelling only part of that leaves audio playing over the user.",
      },
      {
        heading: "One pipeline, many use cases",
        body: "Swapping the knowledge base and the persona turns the same pipeline into a product advisor, a website explainer or the voice layer of a chatbot. The assistant can recommend, take an order, and hand over to a person when it cannot help.",
      },
      {
        heading: "Spoken-Arabic persona",
        body: "Prompts constrain the assistant to a natural spoken register and forbid emoji, markdown and filler, since every word is spoken aloud.",
      },
      {
        heading: "A workflow version with validation",
        body: "A LangGraph variant runs speech-to-text, query understanding, retrieval, a context-validation step, the model response and speech synthesis, with session memory. Uploaded documents are chunked and indexed in a vector store.",
      },
    ],
    stack: [
      { name: "Deepgram", role: "Streaming speech recognition" },
      { name: "ElevenLabs", role: "Streaming speech synthesis" },
      { name: "LLM via OpenRouter", role: "Streaming responses and tool calling" },
      { name: "RAG (LangChain, Qdrant)", role: "Knowledge-base retrieval" },
      { name: "LangGraph", role: "Voice workflow and context validation" },
      { name: "WebSockets, FastAPI, Node.js", role: "Real-time audio transport and backend" },
    ],
    challenges: [
      { challenge: "Perceived latency in a spoken conversation", solution: "End-to-end streaming and sentence-level hand-off to speech synthesis." },
      { challenge: "Users interrupting mid-sentence", solution: "Barge-in that cancels model, synthesis and playback together." },
      { challenge: "Text that sounds wrong when read aloud", solution: "Prompt rules for spoken output and a dialect-aware persona." },
    ],
    results: ["Working real-time voice assistants for several use cases, including product advice for a retailer."],
    limitations: [
      "Some of these are prototypes still being hardened for production.",
      "No latency or conversion figures are published here.",
    ],
    next: ["Harden configuration and webhooks, and ship an embeddable voice widget."],
    links: [],
    contribution:
      "I built the voice pipeline, the retrieval layer and the integrations with each system it plugs into.",
  },
  {
    slug: "ai-voice-calling",
    title: "Arabic voice calling AI",
    kind: "Zikola · real-time voice agents · phone calls",
    group: "professional",
    status: "Real-time Arabic phone agents built at Zikola · private repositories",
    summary:
      "Real-time Arabic voice agents that talk to customers over live phone calls: confirming orders, checking on feedback, cold calling, and win-back calls that offer a discount to customers who have not bought in a while. One generic engine serves every call purpose.",
    tags: ["Vapi", "LiveKit", "Deepgram", "ElevenLabs", "LangGraph", "RAG"],
    overview:
      "At Zikola I built voice agents that place and hold real phone conversations in Arabic. A store event, a schedule or a campaign triggers a call; the agent speaks naturally, answers questions from the business's own information through a RAG system, and writes the outcome back. The speech layer runs on Vapi or LiveKit with Deepgram and ElevenLabs, or on small self-hosted speech-to-text and text-to-speech models when cost or data control matters. The call logic is orchestrated with LangGraph and LangChain, and it is generic: a call purpose is a configuration, not a new system.",
    problem:
      "A cash-on-delivery order refused at the door costs the merchant shipping both ways, silence after delivery means no feedback, and customers who stopped buying are rarely contacted again. Phone calls fix all three, but they do not scale by hand. An AI agent can make them, as long as it sounds natural in spoken Arabic, answers only from real business information, and never says, promises or changes something it should not.",
    flowTitle: "From a trigger to a finished call",
    flow: [
      { title: "Trigger", note: "An order event, a schedule, or a campaign list such as lapsed customers" },
      { title: "Call planning", note: "Checks consent, calling hours, retry limits and the merchant's allowance before dialling" },
      { title: "Live call", note: "Streaming speech-to-text, the agent, and streaming Arabic speech, with barge-in" },
      { title: "Grounded answers", note: "RAG over the business's information: products, policies, delivery and offers" },
      { title: "Tools", note: "Confirm, cancel, reschedule, apply an approved discount or hand over to a person" },
      { title: "Write-back", note: "Outcome, transcript and summary saved; follow-up tasks created for the merchant" },
    ],
    cats: ["Voice", "Agents", "Commerce"],
    motif: "call",
    oneLine: "Live Arabic phone agents for order confirmation, feedback, cold calling and win-back offers, all on one engine.",
    implementation: [
      {
        heading: "One generic engine, any call purpose",
        body: "Each call purpose is a playbook: its goal, the questions to ask, the tools the agent may use and what counts as success. Order confirmation, feedback checks, cold calling and win-back calls all run on the same engine, and a new purpose means a new playbook, not a new system.",
      },
      {
        heading: "Win-back calls with a real offer",
        body: "The engine finds customers who have not bought for a while and calls them with a discount. The offer comes from the merchant's settings through a tool, so the agent can only offer what was approved, and an accepted offer is recorded against the customer.",
      },
      {
        heading: "Grounded in the business, not the model's memory",
        body: "Each agent answers from the business's own information, retrieved through a RAG system over products, policies, delivery terms and current offers. If the answer is not there, the agent says so or hands the call to a person instead of guessing.",
      },
      {
        heading: "Swappable speech stack",
        body: "Telephony and real-time audio run on Vapi or LiveKit, with Deepgram for speech recognition and ElevenLabs for Arabic voices. The same agent can run on small self-hosted STT and TTS models instead, which lowers the cost per minute and keeps audio in-house. The call logic does not depend on which provider is used.",
      },
      {
        heading: "Built for a phone conversation",
        body: "Recognition, generation and synthesis all stream, and speech is synthesised sentence by sentence so the agent starts talking quickly. Barge-in stops the agent the moment the customer speaks, and prompts keep replies short and in a natural spoken register.",
      },
      {
        heading: "Safety rules in code, not in the prompt",
        body: "Tools are the only way a call changes anything. Consent, calling hours and the merchant's limits are re-checked before every attempt, a single opt-out ends further calls, a call never marks an order paid or reads payment details aloud, and discounts are capped by what the merchant allowed.",
      },
      {
        heading: "Orchestrated and resumable",
        body: "Runs are LangGraph workflows checkpointed after every step, so scheduled calls, retries and waits survive restarts, and each call ends with a structured outcome the store can act on.",
      },
    ],
    stack: [
      { name: "Vapi, LiveKit", role: "Telephony and real-time voice transport" },
      { name: "Deepgram", role: "Streaming Arabic speech-to-text" },
      { name: "ElevenLabs", role: "Arabic text-to-speech" },
      { name: "Self-hosted small STT and TTS models", role: "Lower-cost, in-house alternative speech stack" },
      { name: "LangGraph, LangChain", role: "Call orchestration, playbooks and tools" },
      { name: "RAG with a vector store", role: "Grounding answers in the business's information" },
      { name: "Store APIs and webhooks (Salla)", role: "Order events, customer lists and write-back" },
    ],
    challenges: [
      { challenge: "Many call purposes without many systems", solution: "One engine with playbooks; a call purpose is configuration." },
      { challenge: "An agent offering discounts it should not", solution: "Offers come only from the merchant's settings through a capped tool." },
      { challenge: "Latency on a phone line", solution: "End-to-end streaming, sentence-level synthesis and barge-in." },
      { challenge: "Provider cost and lock-in", solution: "A swappable speech layer that also runs on self-hosted STT and TTS." },
      { challenge: "Calls must never exceed what the merchant allowed", solution: "A pre-dial gate re-checked on every attempt, plus consent tracking and opt-out." },
    ],
    results: [
      "Arabic voice agents that hold live phone calls for order confirmation, feedback, cold calling and win-back offers.",
      "The same engine runs on hosted providers or on self-hosted speech models.",
    ],
    limitations: [
      "Call recordings and customer data are private and not shown here.",
      "No success-rate or call-volume figures are published here.",
    ],
    next: ["An inbound calling mode, so customers can call the store and reach the same agent."],
    links: [],
    contribution:
      "I built the calling engine, the playbooks, the RAG grounding, the speech integrations (hosted and self-hosted) and the store integrations.",
  },
  {
    slug: "media-buying-analytics",
    title: "Media-buying analytics automation",
    kind: "Zikola · data pipeline · AI-agent workflows",
    group: "professional",
    status: "Built at Zikola for the media-buying and SEO teams · internal tool",
    summary:
      "An ETL engine that turns ad-platform exports from Meta, TikTok and Snapchat into ROAS, CPA, CTR and CPC, and feeds n8n AI-agent workflows that produce merchant reports automatically.",
    tags: ["ETL", "n8n", "AI agents", "ROAS"],
    overview:
      "Merchants advertise on several platforms at once, and each platform exports its numbers differently. At Zikola I built an automated media-buying ETL engine that takes the CSV exports from Meta, TikTok and Snapchat, calculates the KPIs the team cares about (ROAS, CPA, CTR and CPC) and hands them to n8n AI-agent workflows. The workflows turn the numbers into reports for each merchant, and the same figures help the media-buying and SEO teams see what is working without building spreadsheets by hand.",
    problem:
      "Reading ROAS and cost per acquisition across three ad platforms means opening three dashboards, exporting three differently shaped files and recalculating the same metrics each time. Doing that for every merchant is slow and easy to get wrong, and the reports arrive late.",
    flowTitle: "From ad exports to merchant reports",
    flow: [
      { title: "Platform exports", note: "CSV files from Meta, TikTok and Snapchat" },
      { title: "Unify", note: "Each platform's columns are mapped into one common structure" },
      { title: "Calculate KPIs", note: "ROAS, CPA, CTR and CPC computed the same way for every platform and merchant" },
      { title: "AI-agent workflows", note: "n8n workflows read the metrics and write the analysis" },
      { title: "Reports", note: "Merchant reports generated automatically for the media-buying and SEO teams" },
    ],
    cats: ["Agents", "Commerce"],
    motif: "analytics",
    oneLine: "Ad-platform exports in, ROAS, CPA, CTR and CPC out, and merchant reports generated automatically.",
    implementation: [
      {
        heading: "One structure for three platforms",
        body: "Meta, TikTok and Snapchat name and format their columns differently. The engine maps each export into one common structure, so every later step works the same way whichever platform the data came from.",
      },
      {
        heading: "KPIs calculated the same way every time",
        body: "ROAS, CPA, CTR and CPC are computed by the engine rather than in a spreadsheet, so the formulas are defined once and the numbers match across merchants, platforms and reports.",
      },
      {
        heading: "AI-agent workflows in n8n",
        body: "The calculated metrics feed n8n workflows built around AI agents, which read the figures and produce the written analysis. Keeping the arithmetic in the engine and the interpretation in the agents means the model never has to calculate a number.",
      },
      {
        heading: "Reports for merchants and internal teams",
        body: "Merchant reports are generated automatically. The same metrics support the media-buying team deciding where spend works, and the SEO team seeing how paid and organic results compare.",
      },
    ],
    stack: [
      { name: "ETL engine", role: "Ingesting and unifying multi-platform CSV exports" },
      { name: "Meta, TikTok, Snapchat exports", role: "Source data for every merchant" },
      { name: "n8n", role: "AI-agent workflows and report automation" },
      { name: "LLM agents", role: "Written analysis on top of calculated KPIs" },
    ],
    challenges: [
      { challenge: "Every platform exports different columns", solution: "A common structure that each export is mapped into before any calculation." },
      { challenge: "Models should not do arithmetic", solution: "KPIs are calculated in the engine; the agents only interpret the finished numbers." },
    ],
    results: ["A working pipeline that produces merchant reports automatically and supports the media-buying and SEO teams."],
    limitations: [
      "Merchant data and campaign figures are private and not shown here.",
      "No time-saved or revenue figures are published.",
    ],
    next: [],
    links: [],
    contribution:
      "I developed the ETL engine, the KPI calculations and the integration with the n8n AI-agent workflows.",
  },
  {
    slug: "volleyball-group-activity-recognition",
    title: "Volleyball group activity recognition",
    kind: "Computer vision · video understanding · web platform",
    group: "personal",
    status: "Public repository · live demo · educational and experimental project",
    summary:
      "A hierarchical deep temporal model (CVPR 2016) reproduced and extended in PyTorch: it classifies team-level plays and individual player actions, and a pipeline turns raw match footage into a timestamped event timeline.",
    tags: ["PyTorch", "ResNet50", "LSTM", "YOLOv8", "ByteTrack", "FastAPI"],
    overview:
      "A reproduction and extension of \"A Hierarchical Deep Temporal Model for Group Activity Recognition\" (Ibrahim et al., CVPR 2016) on the official Volleyball dataset, written fresh in PyTorch. For a 9-frame clip it predicts the team's group activity (8 classes, such as right spike or left winpoint) and each player's action (9 classes). A detector, tracker and sliding window then turn a raw match video into a timeline of events, served through a FastAPI backend and a web studio.",
    problem:
      "A single accuracy number says that a model works, not why. Group activity depends on who is where and how they move, and a new video has no player boxes at all. The project had to isolate which design choices matter (players, time, pooling) and then find the players automatically on unseen footage.",
    flowTitle: "From match video to event timeline",
    flowCaveat: "Accuracy figures are measured on the official test split (videos never used for training). Predictions on new footage are not yet evaluated at dataset scale.",
    flow: [
      { title: "Player detector", note: "YOLOv8n fine-tuned on the dataset's own player boxes: 95.3% precision, 94.2% recall, 0.98 mAP50" },
      { title: "Tracker", note: "ByteTrack gives each player a consistent ID; 97.7% of ground-truth players matched on 18 validation clips" },
      { title: "Sliding window", note: "9-frame windows; per-player crops from the tracked boxes" },
      { title: "Player LSTM", note: "ResNet50 features per crop, one LSTM per player over the 9 frames" },
      { title: "Team pooling", note: "Max-pool each team's 6 players separately, concatenate, scene-level LSTM" },
      { title: "Timeline", note: "Frames converted to seconds; consecutive windows with the same class merged into one event" },
    ],
    cats: ["Vision"],
    motif: "volley",
    oneLine: "88.8% group-activity accuracy on the test split with team-separated pooling; 6.9 points above the paper's 81.9%.",
    implementation: [
      {
        heading: "An eight-step ablation ladder",
        body: "Instead of one model, eight baselines (B1 to B8) were built, each changing exactly one thing: whole image against player crops, frozen against fine-tuned backbone, adding time with an LSTM, pooling before or after the temporal model, a second scene-level LSTM, and finally pooling each team separately. Every jump or drop in accuracy points to one isolated cause.",
      },
      {
        heading: "Team-separated pooling fixed the hardest confusion",
        body: "B1 to B7 all confused left and right winpoint, because pooling all 12 players into one vector loses which side of the court a signal came from. Pooling each team's 6 players separately and concatenating them (B8) raised left winpoint recall from 0.63 to 0.88 and right winpoint from 0.46 to 0.86, and every one of the 8 classes scores above 0.81 recall.",
      },
      {
        heading: "Real tracking, not a static box",
        body: "Player boxes are taken per frame from the tracking annotations (IoU-matched to ground-truth players, 99.8% matched) instead of reusing the centre-frame box nine times, as the paper does. Aggregate accuracy barely changes, but per-class recall shifts, so tracked boxes were kept.",
      },
      {
        heading: "Joint scene and player-action model",
        body: "The final model (B8-mt) attaches a 9-way action head to the player LSTM and trains both heads together, so one forward pass gives the team activity and every player's action. The rare classes jumping, digging and waiting all improve over the standalone player model.",
      },
      {
        heading: "Honest handling of failures",
        body: "A focal-loss and balanced-sampler fix for class imbalance made the rare class worse and was rejected. The pool-before-LSTM baseline first underperformed, then was diagnosed (the winning player changes frame to frame) and trained longer. A resume bug that restarted the cosine schedule was found and fixed.",
      },
      {
        heading: "Web platform",
        body: "A FastAPI backend with background jobs and a plain HTML, CSS and ES-module frontend, with no framework or charting library: upload or import a video, watch pipeline stages, get an annotated video with a synced event timeline and charts. Sample frames are shown only when the pipeline's prediction matches the ground truth, and are labelled as illustrations, not an accuracy measurement.",
      },
    ],
    stack: [
      { name: "PyTorch, ResNet50", role: "Backbone fine-tuning and temporal models" },
      { name: "LSTM", role: "Player-level and scene-level temporal modelling" },
      { name: "YOLOv8n, ByteTrack", role: "Player detection and tracking on new video" },
      { name: "FastAPI", role: "Analysis jobs and API" },
      { name: "HTML, CSS, JavaScript, SVG", role: "Studio front end with hand-written charts" },
      { name: "Modal, Vercel, Docker", role: "Backend and front-end deployment" },
    ],
    challenges: [
      { challenge: "Severe class imbalance (standing outnumbers jumping about 100 to 1)", solution: "Class-weighted loss; focal loss with a balanced sampler was tried, measured worse and rejected." },
      { challenge: "Pooling all players mixes the two teams", solution: "Team-separated pooling, concatenated per frame." },
      { challenge: "Off-the-shelf detector also fires on referees and coaches", solution: "Fine-tuned YOLOv8n on the project's own player boxes, raising tracker match from 72.1% to 97.7%." },
      { challenge: "Limited 4 GB GPU memory", solution: "Cached backbone features and trained the temporal models on them." },
    ],
    results: [
      "Group activity, test split (4,830 clips, 55 videos): B1 72.2%, B4 73.4%, B5 79.0%, B7 78.8%, and B8 with team-separated pooling 88.8%, against 81.9% reported for the same configuration in the paper.",
      "Final joint model B8-mt: 87.4% scene accuracy and 75.7% player-action accuracy from a single forward pass.",
      "End to end smoke test: a clip with ground truth right spike produced a right spike event with 0.999 confidence.",
    ],
    limitations: [
      "Jumping has about 28% recall and digging about 51%; the 75.7% player-action accuracy is dominated by the standing class.",
      "No dataset-scale accuracy exists for raw-video inference: the detector and tracker are validated individually, the full pipeline by a smoke test.",
      "Trained on broadcast footage with a full-court view; other camera angles are out of distribution. CPU inference is slow.",
      "The paper's own smaller dataset gives different numbers from the later released dataset used here, so comparisons are against the later reference table.",
    ],
    next: ["Evaluate the full video pipeline on unseen match footage.", "Add the raw backbone feature to the player representation, as in the paper."],
    links: [
      { label: "Live demo", href: "https://volleyball-group-activity-recogniti.vercel.app" },
      { label: "View source code", href: "https://github.com/Eslamusamaaa/Volleyball-group-activity-recognition" },
    ],
    actions: [{ label: "Live demo", href: "https://volleyball-group-activity-recogniti.vercel.app" }],
    contribution: "Repository owned by my GitHub account: all training code, baselines, detector and tracker integration, inference pipeline, backend and web interface.",
  },
  {
    slug: "pharmavique-drug-intelligence",
    title: "Pharmavique: drug intelligence platform",
    kind: "Drug information · LLM agent · mobile and web app",
    group: "personal",
    status: "Public repository · live demo · information only, not medical advice",
    summary:
      "A bilingual (Arabic and English) platform on the Saudi SFDA drug registry: search or photograph a medicine, see other products with the same active ingredient sorted by price, and ask an assistant that answers from retrieved records with numbered citations.",
    tags: ["LangGraph", "LangChain", "FastAPI", "pgvector", "PostgreSQL", "React Native", "RAG"],
    overview:
      "Pharmavique helps people in Saudi Arabia understand the medicines they use, and serves patients, pharmacists and pharmaceutical companies. It holds 9,265 registered products from the Saudi Food and Drug Authority, each stored with its source. A user can search by name, point the camera at a medicine box or a prescription, or ask a question and hear the answer in a Saudi Arabic voice. It runs as one FastAPI service with a React Native (Expo) app that also works as a website.",
    problem:
      "Medicine names are long, bilingual and easy to misspell, and a wrong answer about a drug can do harm. The platform has to find the right product from a typo or a photo, keep official data apart from unverified sources, and use a language model without letting it invent a number, give a dose or decide that two products are interchangeable.",
    flowTitle: "From question to cited answer",
    flowCaveat: "Pharmavique gives information, not medical advice. It never gives a personal dose and never tells anyone to stop or switch a medicine.",
    flow: [
      { title: "Guardrails in", note: "Emergency detection, English and Arabic injection rules and a prompt-injection classifier run before the model" },
      { title: "Triage", note: "Rules, with no model, sort the question: drug information, safety, interaction, treatment request or red flag" },
      { title: "Agent", note: "A LangGraph agent calls read-only tools within a budget of 8 calls, 20 steps and 75 seconds" },
      { title: "Retrieval", note: "Registry records plus hybrid search over document chunks (bge-m3 vectors and full text) with a reranker" },
      { title: "Checks out", note: "Dose and stop rules, numeric grounding and citation integrity are enforced in code" },
      { title: "Answer", note: "Numbered citations at three levels of detail, as text or in a Saudi Arabic voice" },
    ],
    cats: ["Agents", "LLM", "Vision", "Voice"],
    motif: "pharma",
    oneLine: "9,265 SFDA-registered medicines: scan a box, compare same-ingredient products by price, and get answers with numbered citations.",
    implementation: [
      {
        heading: "Typo-tolerant bilingual search",
        body: "Arabic and Latin text is normalised (diacritics, letter variants, Arabic-Indic digits), then an exact signal and a PostgreSQL trigram signal are merged by reciprocal rank fusion. Making the brand part of a registry name searchable raised first-result recall on 300 generated misspellings from 76% to 96%.",
      },
      {
        heading: "Equivalence decided by rules, never by a model",
        body: "Products with exactly the same set of active ingredients are listed cheapest first. Strength is normalised with exact fractions and the dosage-form family is compared, giving one of three verdicts: equivalent, not equivalent, or needs a pharmacist's check.",
      },
      {
        heading: "Box and prescription scanning",
        body: "A vision-language model only transcribes the text it sees. A second model searches the registry with that text, and code checks its answer: the line must exist in the text and a corrected name must be one the search returned. Every line goes to the user for review, doses are never read, and the image is not stored.",
      },
      {
        heading: "Cited retrieval over official and label documents",
        body: "35,955 chunks from SFDA safety documents and US drug labels are embedded with bge-m3 in pgvector, retrieved by vector and full-text search together, then reranked. Outside sources are marked unverified, and US label text is always quoted as a US label.",
      },
      {
        heading: "Interaction and contraindication checks",
        body: "Matching is by active ingredient, never by trade name: 234,757 recorded drug pairs and 3,960 drug-disease records. An ingredient the source does not know is reported as unmatched, and finding nothing is never shown as safe.",
      },
      {
        heading: "Modular monolith with enforced boundaries",
        body: "Bounded contexts follow Domain-Driven Design and an onion architecture, checked by import rules in CI. Every external capability (model, voice, vision, database) sits behind a port with a fake adapter, so AI behaviour is tested without a network or keys.",
      },
      {
        heading: "Voice, accounts and daily data",
        body: "Whisper handles speech-to-text and ElevenLabs speaks the answers. Accounts have roles for patients, pharmacists and companies, with saved medicines, allergies and price alerts. A nightly GitHub Actions job refreshes the registry and safety lists into a managed PostgreSQL database.",
      },
    ],
    stack: [
      { name: "Python 3.12, FastAPI, Pydantic", role: "API and domain logic" },
      { name: "PostgreSQL (pg_trgm, pgvector), SQLAlchemy, Alembic", role: "Registry, fuzzy search and vector retrieval" },
      { name: "LangGraph", role: "Agent graph: the model and tool loop with a step limit" },
      { name: "LangChain (Core, OpenAI)", role: "Messages, tool definitions and the chat client for OpenAI-compatible model providers" },
      { name: "gpt-oss-120b via Groq, with fallbacks", role: "Assistant model" },
      { name: "bge-m3, bge-reranker (Cloudflare Workers AI)", role: "Embeddings and reranking" },
      { name: "Vision-language models (Llama 4 Scout, then fallbacks)", role: "Reading medicine boxes and prescriptions" },
      { name: "Whisper, ElevenLabs", role: "Speech-to-text and Saudi Arabic voice" },
      { name: "React Native, Expo, TypeScript", role: "Right-to-left mobile and web app" },
      { name: "Vercel, Neon, GitHub Actions, Docker", role: "Deployment, database, CI and nightly refresh" },
    ],
    challenges: [
      { challenge: "A language model can invent drug facts", solution: "Every dose-like number, price and register number must appear in what the tools returned, or the sentence is removed or the answer withheld." },
      { challenge: "Arabic questions about English documents retrieve poorly", solution: "Searching with an English form of the question lifted hybrid retrieval from 70% to 91% of Arabic questions with the right passage in the top six." },
      { challenge: "The injection classifier is weak on Arabic", solution: "It caught an English attack and missed an Arabic one, so deterministic Arabic and English rules stay in front of it." },
      { challenge: "Slow first response on serverless", solution: "The model stack loads on the first question and public answers are cached at the edge: cold start fell from 8.2 s to 0.45 s." },
    ],
    results: [
      "9,265 registered products loaded and searchable in Arabic and English, refreshed daily.",
      "Search: 96% first-result recall and 100% top-ten recall on 300 generated misspellings of real names.",
      "Retrieval: the right passage is among what the assistant reads for 94% of English and 95% of Arabic evaluation questions (MRR 0.84).",
      "About 1,340 automated tests, with 83% line coverage on the unit tests.",
    ],
    limitations: [
      "Scan accuracy is measured on generated pictures only; real photos with glare, angles or handwriting are not measured yet.",
      "Answers are less reliable than retrieval: the same question is not always answered correctly on repeated runs, and the second claim check often runs out of time.",
      "Interaction and contraindication data come from outside sources and are marked unverified; only 75% of ingredient occurrences are known to the interaction source.",
      "The SFDA list states no currency, so prices are labelled as assumed to be in Saudi riyals.",
    ],
    next: [
      "Measure the scans on real box, prescription and shelf photos.",
      "Have a pharmacist review the similar-name warnings.",
      "Add alerts for new shortages and safety notices.",
    ],
    links: [
      { label: "Live demo", href: "https://pharmavique.vercel.app" },
      { label: "View source code", href: "https://github.com/Eslamusamaaa/Pharmavique" },
    ],
    actions: [{ label: "Live demo", href: "https://pharmavique.vercel.app" }],
    contribution: "Repository owned by my GitHub account: data pipeline, search, assistant and guardrails, scanning and voice, API, app and deployment.",
  },
  {
    slug: "sports-pose-analysis",
    title: "Sports pose analysis: karate and swimming",
    kind: "Proof of concept · computer vision · pose estimation",
    group: "personal",
    status: "Proof of concept · public repository · runs locally on a 4 GB GPU, no hosted demo",
    summary:
      "A proof of concept that reads sport from body movement: one shared pipeline finds the skeletons in a video, follows each athlete and classifies the motion. It includes a swimming-stroke model trained on synthetic data and a zero-shot vision-language prototype for karate techniques.",
    tags: ["OpenPose", "ST-GCN", "ByteTrack", "Qwen3-VL", "PyTorch", "FastAPI", "React"],
    overview:
      "This project tests how far skeleton-based action analysis can go for two sports, karate kumite and swimming, when almost no labelled video exists. A web app takes an uploaded video or a live webcam, extracts body joints, keeps each player's identity through the clip, converts the skeletons and classifies them over sliding windows, then shows a timeline per player in the browser. On top of that shared pipeline I tried several ways around the missing labels: pretrained skeleton models, synthetic training data and a local vision-language model.",
    problem:
      "The hard part is labels, not infrastructure. No labelled karate video dataset turned out to be publicly downloadable, and there was no labelled real swimming footage to train on. A kumite match also puts a referee, a coach and teammates in the frame, and the two fighters cross and clinch, so the system must first know who is who before it can say what anyone is doing.",
    flowTitle: "From video to a timeline per player",
    flowCaveat: "This is a proof of concept. There is no trained karate model yet, and the swimming model has only been measured on synthetic data, so no real-world accuracy is claimed for either sport.",
    flow: [
      { title: "Video", note: "Upload a clip or use the live webcam mode at about 10 fps" },
      { title: "Pose engine", note: "OpenPose BODY_25 on the GPU, or RTMPose or YOLO11-pose, all writing the same JSON format" },
      { title: "Tracking", note: "ByteTrack adapted to skeletons, with OSNet re-identification and a Viterbi pass that repairs identity swaps" },
      { title: "Conversion", note: "BODY_25 to COCO-17: a pure subset and reorder of joints, with no interpolation" },
      { title: "Classification", note: "Sliding windows into ST-GCN and PoseC3D, or numbered frame grids into a vision-language model" },
      { title: "Report", note: "A timeline per player in the browser, plus HTML reports for the vision-language runs" },
    ],
    diagram: {
      src: "img/projects/sports-pose-analysis/pipeline.webp",
      alt: "Pipeline diagram: video, pose engine, tracking and players, BODY_25 to COCO-17 conversion and 1 to 2 second windows feed a skeleton classifier and a vision-language model, which produce a timeline per player, an HTML report and a live view",
      caption: "The analysis pipeline shared by karate and swimming.",
      width: 1960,
      height: 660,
    },
    cats: ["Vision"],
    motif: "pose",
    oneLine: "Proof of concept: skeleton tracking for karate and swimming, with a stroke model trained on synthetic data and not yet measured on real video.",
    implementation: [
      {
        heading: "End-to-end web app",
        body: "A FastAPI backend runs each stage as an isolated step and a React and TypeScript frontend shows pipeline status, the skeleton overlay, the timeline and previous jobs. If the classifier fails, the pose results are still kept. Live webcam mode streams the camera frame and the skeleton over a WebSocket.",
      },
      {
        heading: "Pose estimation on a small GPU",
        body: "Moving OpenPose from CPU to an RTX 3050 with 4 GB cut the time per frame from 2.19 s to 0.071 s, about 30 times faster. RTMPose and YOLO11-pose were added as alternative engines behind the same output format, so tracking and classification do not change when the engine does.",
      },
      {
        heading: "Following the two fighters",
        body: "A simple centroid tracker produced 21 tracks for 2 fighters on one 4,865-frame match. It was replaced with ByteTrack adapted to skeleton boxes. The players are chosen by how much their hands and feet move, which excludes the coach and spectators, and a two-state Viterbi pass undoes identity swaps after a clinch.",
      },
      {
        heading: "Swimming strokes from synthetic data",
        body: "An ST-GCN pretrained on NTU RGB+D 60 was fine-tuned on SwimXYZ, a public set of synthetic swimmers, to recognise freestyle, backstroke, breaststroke and butterfly. Training adds dropped limbs, jitter and scaling so the clean joints look like real detector output, and the data is split by underlying motion so renders of one motion never appear in both train and validation.",
      },
      {
        heading: "Zero-shot karate labelling with a vision-language model",
        body: "Each 1.2-second window becomes one grid of 8 numbered frames, with the players boxed in blue and orange. A local model served by llama.cpp fills a JSON schema step by step and ends in one of 12 World Karate Federation labels. Qwen3-VL-4B, Qwen3.5-4B and Gemma 3 4B were compared on the same 138 windows of one match.",
      },
      {
        heading: "Pretrained models tested, and rejected when they failed",
        body: "ST-GCN and PoseC3D trained on everyday actions run as an ensemble, but they do not know karate and cannot name a technique. HMDB51, UCF101 and Kinetics-400 checkpoints returned labels such as HulaHoop on a kumite clip, so they were disabled.",
      },
      {
        heading: "Dataset research",
        body: "A written survey of karate datasets records what is usable, what is gated and whom to contact, with a label taxonomy, an annotation plan and a protocol for preventing leakage between athletes, matches and cameras.",
      },
    ],
    stack: [
      { name: "OpenPose, RTMPose, YOLO11-pose", role: "Interchangeable pose engines" },
      { name: "ByteTrack, OSNet, Viterbi", role: "Player tracking, re-identification and swap repair" },
      { name: "PyTorch, MMAction2 (ST-GCN, PoseC3D)", role: "Skeleton action classification and fine-tuning" },
      { name: "SwimXYZ (CC BY 4.0)", role: "Synthetic swimming data for training" },
      { name: "Qwen3-VL, Qwen3.5, Gemma 3 via llama.cpp", role: "Local vision-language models for zero-shot labels" },
      { name: "FastAPI, WebSockets", role: "Backend, jobs and live sessions" },
      { name: "React, TypeScript, Vite", role: "Upload, timeline, live view and sport pages" },
    ],
    challenges: [
      { challenge: "No labelled karate video to train on", solution: "Compared three routes (pretrained skeletons, synthetic data and a vision-language model) and kept the last one as a source of suggestions for a human to confirm." },
      { challenge: "Stationary referees outranked the athletes", solution: "People are ranked by confidence, presence and motion together, and the players by hand and foot movement." },
      { challenge: "Choosing the window length", solution: "Measured on real kumite footage: 1-second windows surfaced 6 strikes, against 1 with 3.3 seconds and 0 with 0.4 seconds." },
      { challenge: "Swimmers are hard to see through water and splash", solution: "Three engines were compared on a front-view clip: RTMPose found the swimmer in 69% of frames, YOLO11-pose in 34% and OpenPose in 25%." },
    ],
    results: [
      "The full path from upload to pose, tracking, classification and browser timeline works end to end, along with the live webcam mode.",
      "Swimming model: 99.93% top-1 on 4,197 held-out synthetic windows (16,647 used for training). This is a synthetic-data figure only.",
      "Pose extraction runs at 0.071 s per frame on the GPU, against 2.19 s on the CPU.",
    ],
    limitations: [
      "There is no trained karate classifier. The system does not recognise karate techniques reliably and is not presented as doing so.",
      "Swimming accuracy on real pool video is unknown, because no labelled real footage was available.",
      "The three vision-language models disagree strongly and there is no ground truth, so no accuracy is reported for them.",
      "Match and swimming videos are not published because their usage rights are unclear.",
    ],
    next: [
      "Build an annotation tool where a person confirms or corrects the model's suggestions.",
      "Train a karate model on Kyokushin motion-capture data projected to 2D, tested on athletes it has never seen.",
      "Label a small set of real swimming video to measure the gap from synthetic data.",
    ],
    links: [{ label: "View source code", href: "https://github.com/Eslamusamaaa/sports-pose-analysis" }],
    contribution: "Repository owned by my GitHub account: the web app, tracking and player identity, swimming model training, vision-language prototype and dataset research.",
  },
  {
    slug: "elara-tts-egyptian-arabic",
    title: "Elara-TTS: Egyptian Arabic speech synthesis",
    kind: "Elara · speech AI",
    group: "personal",
    status: "Public repository",
    summary:
      "Spark-TTS (0.5B) adapted to Egyptian Arabic with a 14-hour curated dataset, a number, currency and time normalization engine, and discrete audio tokens.",
    tags: ["Spark-TTS", "Unsloth", "Wav2Vec2", "BiCodec", "faster-whisper"],
    overview:
      "The text-to-speech engine for the Elara educational platform. It teaches a general TTS model to speak Egyptian Arabic, a non-standardized dialect, with a pipeline focused on data quality, linguistic normalization and memory-efficient fine-tuning.",
    problem:
      "A TTS model reads exactly what it is given. Egyptian Arabic text is full of digits, symbols and currencies that are spoken differently than written, and there is no clean standardized corpus to train on.",
    flowTitle: "Training pipeline",
    flow: [
      { title: "Raw audio", note: "Standardized to 16 kHz mono WAV" },
      { title: "Segment", note: "faster-whisper large-v3 + VAD, 1.5–15 s chunks" },
      { title: "Normalize", note: "Egyptian numbers, currency, time" },
      { title: "Tokenize", note: "Wav2Vec2 features → BiCodec semantic + global tokens" },
      { title: "Fine-tune", note: "Spark-TTS 0.5B via Unsloth, bf16" },
    ],
    samples: [
      { src: "audio/elara-sample-1.mp3", text: "من بين كل عشرين شخصة حواليك هتلاقي شخص منهم مصاب", note: "Sample 1 · input text as shown in the notebook" },
      { src: "audio/elara-sample-2.mp3", text: "وبتلاقوا صعوبة في اتخاذ القرارات اللي تخص الاستثمارات بتاعتكم", note: "Sample 2 · input text as shown in the notebook" },
    ],
    proof: {
      src: "img/elara-notebook-proof.jpg",
      alt: "Colab notebook TEST_ELARA running generate_elara_speech on an Arabic input text, logging 32 global tokens and 186 semantic tokens, with an audio player",
      caption: "Frame from a screen recording of my test notebook: Arabic text goes in, the model generates global and semantic tokens, and the notebook detokenizes them into audio.",
    },
    cats: ["Voice"],
    motif: "speech",
    oneLine: "About 18,900 Egyptian Arabic samples; generated audio is on the page.",
    implementation: [
      {
        heading: "Dataset",
        body: "A curated 14-hour Egyptian speech dataset (about 18,900 samples). Audio was transcribed and sliced with faster-whisper large-v3; a VAD filter (500 ms minimum silence) trimmed dead air, and chunks were limited to 1.5–15 seconds for stable attention. Metadata uses a pipe-separated CSV to avoid clashes with Arabic punctuation.",
      },
      {
        heading: "Egyptian normalization engine",
        body: "Digits are expanded into their Egyptian spoken forms, currencies (EGP, USD, EUR) get correct singular, dual and plural forms depending on the preceding number, and clock times become natural conversational phrases.",
      },
      {
        heading: "Discrete audio tokens",
        body: "Hidden states from Wav2Vec2 layers 11, 14 and 16 feed BiCodec tokenization, producing semantic tokens (content and pronunciation) and global tokens (speaker timbre and prosody). Audio is upsampled to 24 kHz to match the tokenizer.",
      },
      {
        heading: "Fine-tuning strategy",
        body: "Full fine-tuning was chosen over LoRA to change the model's phonetic representations rather than overlay an accent. Unsloth's FastModel cuts VRAM use, bf16 is used where hardware allows to counter NaN losses, and the SFT prompt combines normalized text with global and semantic tokens inside control tags.",
      },
    ],
    stack: [
      { name: "Spark-TTS (0.5B)", role: "Base text-to-speech model" },
      { name: "Unsloth", role: "Memory-efficient fine-tuning" },
      { name: "Wav2Vec2 + BiCodec", role: "Acoustic features and discrete tokenization" },
      { name: "faster-whisper", role: "Transcription and segmentation with VAD" },
    ],
    challenges: [
      { challenge: "Dialect text is spoken differently than written", solution: "A custom normalization engine for numbers, currency pluralization and time formats." },
      { challenge: "Silence and long clips destabilize training", solution: "VAD trimming plus strict 1.5–15 s duration filtering." },
      { challenge: "NaN losses and limited GPU memory", solution: "bf16 precision where supported and Unsloth optimizations." },
    ],
    results: ["Dataset of roughly 18,900 samples built from 14 hours of Egyptian speech, used as the speech engine of the Elara platform per the repository."],
    limitations: ["The repository does not publish objective or listening-test scores (e.g. MOS), so no quality figure is claimed here."],
    next: [],
    links: [
      { label: "View source code", href: "https://github.com/Eslamusamaaa/Elara-TTS-Egyptian" },
      {
        label: "LinkedIn write-up",
        href: "https://www.linkedin.com/posts/eslam-osama-b30a4631b_machinelearning-nlp-texttospeech-ugcPost-7439014881602871296-RpCg",
      },
    ],
    contribution: "Dataset curation, normalization engine and fine-tuning pipeline, as listed on my CV and documented in the repository owned by my GitHub account.",
  },
  {
    slug: "luna16-lung-nodule-detection",
    title: "LUNA16 3D pulmonary nodule detection",
    kind: "Computer vision · medical imaging",
    group: "personal",
    status: "Public repository, false-positive reduction in progress",
    summary:
      "A three-stage 3D pipeline on 888 CT scans: classical lung segmentation, a high-recall DenseNet-121 candidate detector, and a second DenseNet-121 for false-positive reduction.",
    tags: ["PyTorch", "DenseNet-121", "3D CT", "NumPy / SciPy"],
    overview:
      "An end-to-end pipeline for detecting pulmonary nodules in 3D CT scans from the public LUNA16 benchmark, from raw volumes through lung masks, patch extraction, two trained classifiers and full-scan sliding-window inference.",
    problem:
      "Nodules are small and rare inside a huge volume. A detector tuned for recall produces many false positives, so a second stage is needed to separate true nodules from look-alikes without losing sensitivity.",
    flowTitle: "Detection pipeline",
    flow: [
      { title: "CT volume", note: "888 scans, converted to Hounsfield Units" },
      { title: "Lung mask", note: "7-step classical morphology (NumPy / SciPy)" },
      { title: "Sliding window", note: "64×64×64 voxel patches" },
      { title: "Stage 1", note: "DenseNet-121, low threshold for high recall" },
      { title: "Stage 2", note: "DenseNet-121 false-positive reduction" },
    ],
    diagram: {
      src: "img/luna16-pipeline.jpg",
      alt: "Pipeline diagram in three panels: Stage 0 data acquisition and preprocessing with Stage 1 DenseNet-121 detector training on 64x64x64 patches; Stage 1 full-scan inference with a lung mask, sliding window and a very low threshold producing many candidates; Stage 2 false-positive reduction training with a second DenseNet-121 producing final predictions",
      caption: "The full pipeline: data acquisition and Stage 1 detector training, full-scan inference with a sliding window inside the lung mask, and Stage 2 false-positive reduction.",
      width: 1233,
      height: 848,
    },
    cats: ["Vision"],
    motif: "scan",
    oneLine: "The full detection pipeline is implemented; no final FROC score is claimed.",
    implementation: [
      {
        heading: "Lung segmentation without deep learning",
        body: "HU thresholding at -400, 3D morphological closing, 26-connected component labelling, border-component removal, keeping the two largest lobes, slice-wise hole filling and a 2-voxel dilation so subpleural nodules are not cut off.",
      },
      {
        heading: "DenseNet-121 written from scratch",
        body: "A custom PyTorch implementation (bottleneck layers, dense blocks, transition layers) instead of a pretrained backbone, used for both stages.",
      },
      {
        heading: "Stage 1: candidate detector",
        body: "Trained on 64³ patches with class-weighted binary cross-entropy and a deliberately low decision threshold (0.1–0.3) to maximize recall at the cost of precision.",
      },
      {
        heading: "Stage 2: false-positive reduction",
        body: "Hard negatives mined from Stage 1 false positives train a second DenseNet-121 that learns to reject them.",
      },
    ],
    stack: [
      { name: "PyTorch", role: "Custom DenseNet-121 and training loops" },
      { name: "NumPy / SciPy", role: "Lung segmentation and volume handling" },
      { name: "LUNA16 (LIDC-IDRI)", role: "Public benchmark dataset" },
    ],
    challenges: [
      { challenge: "Extreme class imbalance", solution: "Class-weighted loss and hard-negative mining." },
      { challenge: "Nodules near the pleura get masked out", solution: "Outward dilation of the lung mask." },
    ],
    results: ["The complete pipeline from volumes to full-scan predictions is implemented in the repository."],
    limitations: [
      "The README sets a FROC target (average sensitivity ≥ 0.85) and lists false-positive-reduction improvements as next steps; no final FROC score is published, so none is claimed.",
      "A research project on a public benchmark, not a clinical tool.",
    ],
    next: ["Enhance the false-positive reduction stage and evaluate with FROC at 0.125–8 false positives per scan."],
    links: [{ label: "View source code", href: "https://github.com/Eslamusamaaa/LUNA16-Lung-Nodule-Detection" }],
    contribution: "Repository owned by my GitHub account; listed on my CV as a project I built.",
  },
  {
    slug: "arabic-medical-llm",
    title: "Arabic medical LLM fine-tuning and serving",
    kind: "Generative AI · LLM fine-tuning",
    group: "personal",
    status: "Public repository",
    summary:
      "Qwen2.5-1.5B fine-tuned with LoRA on merged Arabic medical Q&A data, served through an async FastAPI backend with a chat UI.",
    tags: ["Qwen2.5", "LoRA", "Unsloth", "FastAPI"],
    overview:
      "An Arabic medical question-answering assistant built to give cautious, general medical information in Arabic. It is explicitly designed not to diagnose or prescribe.",
    problem:
      "General LLMs are weak at Arabic medical question answering, and medical settings demand conservative behaviour and clear disclaimers.",
    flowTitle: "Request path",
    flow: [
      { title: "Chat UI", note: "Static front end" },
      { title: "POST /api/chat", note: "message, max_tokens, temperature (default 0.2)" },
      { title: "FastAPI", note: "Async backend" },
      { title: "Qwen2.5-1.5B + LoRA", note: "CUDA inference via PyTorch" },
      { title: "Response", note: "Text, elapsed seconds, device" },
    ],
    cats: ["LLM"],
    motif: "medllm",
    oneLine: "Fine-tuned model served through FastAPI with a chat UI; no benchmark scores are claimed.",
    implementation: [
      {
        heading: "Data",
        body: "A merged Arabic medical QA dataset with EDA and preprocessing: missing-value handling, Arabic text normalization and instruction/output length analysis to set tokenization limits.",
      },
      {
        heading: "Fine-tuning",
        body: "LoRA fine-tuning with Unsloth and the Hugging Face stack (Transformers, PEFT, TRL) on Lightning AI Studios.",
      },
      {
        heading: "Serving",
        body: "A FastAPI backend that loads the model with automatic device placement and returns the answer plus latency and device metadata.",
      },
    ],
    stack: [
      { name: "Qwen2.5-1.5B", role: "Base model" },
      { name: "Unsloth, PEFT, TRL", role: "LoRA fine-tuning" },
      { name: "FastAPI", role: "Inference API" },
      { name: "PyTorch / CUDA", role: "Model execution" },
    ],
    challenges: [
      { challenge: "Safety in a medical domain", solution: "Low default temperature, informational-only framing and an explicit disclaimer; no diagnosis or prescriptions." },
    ],
    results: ["The full FastAPI backend and chat front end are in the repository."],
    limitations: ["No benchmark scores are published in the repository. Informational and educational use only."],
    next: [],
    links: [{ label: "View source code", href: "https://github.com/Eslamusamaaa/Medical-LLM-Finetuning" }],
    contribution: "Repository owned by my GitHub account; listed on my CV.",
  },
  {
    slug: "elara-ecosystem",
    title: "Elara: AI-powered educational ecosystem",
    kind: "Multi-module system · LLM, RAG, speech, ML",
    group: "personal",
    status: "One public repository; other modules not publicly visible",
    summary:
      "An educational platform with several AI modules: Egyptian Arabic TTS, an LLM cognitive evaluation engine, a RAG learning assistant and student-performance analytics.",
    tags: ["QLoRA", "vLLM", "FAISS", "Random Forest"],
    overview:
      "Elara combines several AI components around one learning product. Elara-TTS has its own page; this page covers the remaining modules.",
    problem: "Instructors need to understand where students struggle, and students need answers grounded in their course material.",
    flowTitle: "Module map",
    flowCaveat: "Modules listed on my CV and, for Student KPIs, its public README.",
    flow: [
      { title: "Elara-TTS", note: "Egyptian Arabic speech" },
      { title: "Cognitive evaluation", note: "Fine-tuned Qwen2.5-14B reports" },
      { title: "RAG assistant", note: "Cited, course-grounded answers" },
      { title: "Student KPIs", note: "Performance level classifier" },
    ],
    cats: ["LLM", "Voice"],
    motif: "ecosystem",
    oneLine: "Four modules around one learning product; module details come from my CV.",
    implementation: [
      {
        heading: "LLM cognitive evaluation engine",
        body: "Qwen2.5-14B fine-tuned with QLoRA (4-bit NF4) on 3,946 sessions, deployed on Modal with vLLM and guided JSON decoding to produce schema-validated reports on student misconceptions. Source: my CV; repository not publicly visible.",
      },
      {
        heading: "RAG learning assistant",
        body: "An ingestion pipeline with recursive chunking and FAISS vector retrieval so LLM answers are grounded in course materials with source citations. Source: my CV; repository not publicly visible.",
      },
      {
        heading: "Student KPIs classifier",
        body: "A Random Forest classifier maps 11 learning KPIs (accuracy, hint usage, time per question, learning velocity and others) to five performance levels, enabling adaptive hints. It started from 300 records from app logs and was augmented to roughly 90–100k records with noise and about 12% contradictory edge cases.",
      },
    ],
    stack: [
      { name: "Qwen2.5-14B, QLoRA", role: "Cognitive evaluation model" },
      { name: "Modal + vLLM", role: "Serving with guided JSON decoding" },
      { name: "FAISS", role: "Vector retrieval for RAG" },
      { name: "scikit-learn", role: "Student KPI classifier" },
    ],
    challenges: [{ challenge: "Reliable structured output from an LLM", solution: "Guided JSON decoding in vLLM so reports validate against a schema." }],
    results: ["The Student KPIs README reports 95% accuracy on its test data."],
    limitations: ["That 95% is measured on data that includes synthetic augmentation of a 300-record seed set, so it should not be read as real-world accuracy."],
    next: [],
    links: [
      { label: "Student KPIs source code", href: "https://github.com/Eslamusamaaa/Student-KPIs-" },
      { label: "Elara-TTS case study", href: "#/projects/elara-tts-egyptian-arabic" },
    ],
    contribution: "Modules as listed on my CV; the Student KPIs and Elara-TTS repositories are owned by my GitHub account.",
  },
  {
    slug: "akhessai-platform",
    title: "Akhessai: AI-assisted special-education assessment",
    kind: "Full-stack · RAG · clinical decision support",
    group: "personal",
    status: "Public repository · live deployment · proof of concept",
    summary:
      "An Arabic-first, multi-role platform: parents, teachers and specialists answer a structured screening, a transparent rule engine scores 17 developmental domains, and a RAG-grounded LLM drafts a report that a licensed specialist must approve.",
    tags: ["RAG", "FastAPI", "Rule engine", "Qdrant"],
    overview:
      "Akhessai (أخصائي) is a case-management platform for special education. A child goes through a multi-informant screening in which a parent, a teacher and a licensed specialist each answer questions across 17 developmental domains. A deterministic rule engine scores the domains and flags which of 6 clinical specialties are relevant and how urgent the case is. Retrieval over a 120-document Arabic clinical corpus then grounds an LLM that drafts a structured report, which a specialist reviews, edits and approves. The interface and clinical content are in Arabic (RTL).",
    problem:
      "Specialists need a consistent, auditable way to turn several people's observations into a report, and they cannot trust a black-box score or a model that invents clinical claims. The design goal was transparent scoring, AI limited to drafting from retrieved guidelines, and a human signing off on every report.",
    flowTitle: "How a report is built",
    flowCaveat: "A proof of concept: the repository states it is not certified for clinical deployment, and the AI never outputs a standalone diagnosis.",
    flow: [
      { title: "Multi-informant screening", note: "Parent, teacher and specialist answer a weighted question bank tagged by domain" },
      { title: "Rule engine", note: "A YAML rules file scores 17 domains, triggers 6 specialties and sets a priority tier" },
      { title: "Discrepancy check", note: "Large parent and teacher gaps on a domain are flagged as a clinical signal" },
      { title: "Retrieval", note: "The top domains and specialties become a query over the Arabic guideline corpus; the best 6 documents are kept" },
      { title: "LLM draft", note: "Gemini 2.5 Flash returns a JSON report validated against a Pydantic schema" },
      { title: "Specialist sign-off", note: "The specialist edits and approves; only then is it saved as an official report" },
    ],
    cats: ["LLM"],
    motif: "assess",
    oneLine: "A rule engine scores 17 domains, RAG over 120 Arabic documents grounds the draft, and a specialist approves every report.",
    implementation: [
      {
        heading: "An adaptive questionnaire with a fixed order of informants",
        body: "An 80-question bank, each question tagged with its domains, specialties, age bands, weight and informant, drives the screening. Core questions always come first, follow-ups appear only when an earlier answer calls for them, and each informant has a cap (35 for the parent, 20 for the teacher, 15 for the specialist) to avoid questionnaire fatigue. Sequencing lives on the server, so the front end just renders one question at a time.",
      },
      {
        heading: "A session state machine",
        body: "Each case moves through core screening by the parent, specialised screening by the teacher and a clinical observation by the specialist, then report generation and approval. The server enforces whose turn it is, and an answer posted out of turn is rejected with the expected informant named in the error.",
      },
      {
        heading: "An auditable rule engine, not ML",
        body: "Every threshold and weight is a readable value in a YAML file, so a clinician can see exactly why a specialty triggered or a case became urgent. Domains get a 1 to 5 severity, the highest severities roll up into a Priority 1, 2 or 3 tier with a written rationale, and domains with very low scores are surfaced as strengths, not only challenges.",
      },
      {
        heading: "RAG over an Arabic clinical corpus",
        body: "A 120-document Arabic corpus, adapted from published clinical guidelines, is filtered by specialty and age band, embedded with a multilingual MiniLM model and searched by cosine similarity through Qdrant, with an in-memory fallback when Qdrant is not running.",
      },
      {
        heading: "Constrained report generation",
        body: "The model works at a low temperature under fixed rules: no independent diagnosis, no invented numbers, and an explicit flag when data is insufficient. Its output must match a strict ten-field schema, and a safe fallback draft is returned if the call or the validation fails.",
      },
      {
        heading: "Privacy and security",
        body: "Child identifiers and specialist notes are encrypted column by column, identifying details are redacted before anything reaches the external LLM, passwords use Argon2id, access is role-based with JWT, and an audit log records logins, generations and approvals without raw patient data.",
      },
      {
        heading: "Authentication and abuse protection",
        body: "Short-lived JWT access tokens (30 minutes) with refresh tokens (7 days), self-registration limited to the parent and teacher roles, five failed logins locking a username for 15 minutes, and strict security headers with no-store caching on every API response.",
      },
      {
        heading: "Deployment",
        body: "The front end and the API are two separate Vercel projects joined by a same-origin /api rewrite, so the browser never makes a cross-origin call. Data lives in managed PostgreSQL (Neon), and a Docker Compose stack runs PostgreSQL, Qdrant, the API and the front end locally.",
      },
      {
        heading: "Four role-scoped dashboards",
        body: "A React and TypeScript front end with RTL-first Tailwind layouts serves parents, teachers, specialists and admins, each seeing only what their role allows.",
      },
    ],
    stack: [
      { name: "React, TypeScript, Vite, Tailwind", role: "Arabic RTL front end and four role dashboards" },
      { name: "FastAPI, SQLAlchemy, PostgreSQL", role: "API, persistence and role-based access" },
      { name: "YAML rule engine (Python)", role: "Transparent domain scoring and triage" },
      { name: "sentence-transformers, Qdrant", role: "Multilingual embeddings and vector search" },
      { name: "Gemini 2.5 Flash via OpenRouter, Pydantic", role: "Schema-validated report drafting" },
      { name: "Docker Compose, Vercel", role: "Local stack and deployment" },
    ],
    challenges: [
      { challenge: "Clinicians must be able to audit the scoring", solution: "A deterministic rules file instead of a learned model, with a written rationale for every priority tier." },
      { challenge: "An LLM must not invent clinical claims", solution: "Retrieval-grounded prompts, hard rules, schema validation, a safe fallback and mandatory specialist approval." },
      { challenge: "Sensitive data about children", solution: "Field-level encryption, redaction before the LLM call and an audit trail without raw patient data." },
    ],
    results: [
      "The full pipeline is implemented and deployed: an 80-question adaptive screening, 17-domain scoring across 6 specialties, retrieval over 120 documents, a drafted report and specialist approval.",
      "The screenshots below come from one complete case, including a run against the live deployment.",
    ],
    limitations: [
      "A proof of concept, not certified for clinical deployment or HIPAA/GDPR compliance, and not a diagnostic tool.",
      "The live platform needs a login: parents and teachers can register, while specialist and admin accounts are created by an administrator.",
      "No clinical validation or accuracy figures are published.",
    ],
    next: [],
    links: [
      { label: "Live platform", href: "https://frontend-rust-rho-unmixly180.vercel.app" },
      { label: "View source code", href: "https://github.com/Eslamusamaaa/akhessai-platform" },
    ],
    contribution: "Repository owned by my GitHub account; listed on my CV.",
  },
  {
    slug: "building-energy-digital-twin",
    title: "Building energy digital twin",
    kind: "Machine learning · forecasting · full-stack dashboard",
    group: "personal",
    status: "Public repository",
    summary:
      "XGBoost models predict hourly HVAC, lighting and plug-load energy for a smart building, served by a Flask API to a React dashboard with what-if scenarios and an efficiency optimizer.",
    tags: ["XGBoost", "Flask", "React", "Time series"],
    overview:
      "A digital twin of a smart building. It predicts hourly energy use per sub-system, simulates scenarios such as a heatwave, remote work or an energy crisis, and ranks efficiency strategies by energy and cost saved. Everything is explorable in a five-tab dashboard.",
    problem:
      "Facility managers want to know what a change in weather, occupancy or tariff will do to consumption and cost before it happens, and which efficiency measure is worth doing first.",
    flowTitle: "How the twin works",
    flowCaveat: "Total energy in the data is exactly HVAC + lighting + plug + other, so the total is a sum of the three model outputs plus the base load; no extra model is needed.",
    flow: [
      { title: "Inputs", note: "Weather, occupancy, tariff and calendar features" },
      { title: "Three XGBoost models", note: "One each for HVAC, lighting and plug loads" },
      { title: "Total energy", note: "Sum of the three predictions plus the base load, in Wh" },
      { title: "Scenarios and optimizer", note: "Cost, what-if simulation and ranked efficiency strategies" },
      { title: "Flask API", note: "Predict, simulate, compare, optimize, history, health" },
      { title: "React dashboard", note: "Live sensors, predictions, simulation, optimization, analytics" },
    ],
    cats: ["ML"],
    motif: "energy",
    oneLine: "Per-system energy forecasts with scenarios and an optimizer; trained on synthetic data.",
    implementation: [
      {
        heading: "Data",
        body: "A seeded synthetic hourly dataset for 2022 to 2025 with calendar, weather, occupancy, thermal, lighting and plug-load columns. Because the generator is seeded, the same file is produced every run.",
      },
      {
        heading: "Models and evaluation",
        body: "Three XGBoost regressors, one per sub-system. The split is chronological, not random: train 2022 to 2023, validation 2024 for early stopping and test 2025, which is the honest choice for a time series.",
      },
      {
        heading: "One definition of the physics",
        body: "A single recompute_physics() function defines the derived columns (temperature deviation, HVAC load estimate, occupancy interaction, ratios) for the dataset, the simulator and the optimizer, so training and serving agree and a scenario updates every dependent feature.",
      },
      {
        heading: "API and dashboard",
        body: "A Flask API exposes sensor, predict, simulate, comparison, optimize and historical endpoints with nine scenarios (baseline, heatwave, cold snap, high occupancy, remote work, energy crisis, green mode, solar peak, peak demand). A React and Recharts dashboard reads it.",
      },
      {
        heading: "Optimizer",
        body: "Efficiency strategies act on model inputs (set-points, load estimates, usage factors); the LED upgrade is a lighting multiplier applied after prediction. Each is scored on annual energy and cost.",
      },
    ],
    stack: [
      { name: "XGBoost, scikit-learn", role: "Per-system regression models" },
      { name: "pandas", role: "Data generation and feature engineering" },
      { name: "Flask, Flask-CORS", role: "Prediction and simulation API" },
      { name: "React, Vite, Recharts", role: "Dashboard" },
    ],
    challenges: [
      { challenge: "Training and serving drifting apart", solution: "One shared feature definition used by training, the API, the simulator and the optimizer." },
      { challenge: "Leaking the future in a time series", solution: "A chronological train, validation and test split instead of a random one." },
    ],
    results: [
      "On the held-out year 2025: HVAC R² 0.998, lighting 0.665, plug loads 0.801, and total energy R² 0.9965 with a mean absolute error of about 13,774 Wh.",
      "Lighting and plug loads are noisier in the generator (35% multiplicative noise on lighting), which caps their R².",
    ],
    limitations: [
      "The data is synthetic, so these numbers show how well the models recover the generator, not accuracy on a real building.",
      "In this data HVAC energy does not depend on the indoor set-point, so the HVAC set-point strategy shows about 0% saving. That is a property of the generator.",
    ],
    next: ["Validate against real building meter data.", "Add uncertainty intervals to the predictions."],
    links: [{ label: "View source code", href: "https://github.com/Eslamusamaaa/Building-Energy-Consumption-Twin-" }],
    contribution: "Repository owned by my GitHub account: data generator, models, API and dashboard.",
  },
  {
    slug: "topic-classification-ag-news",
    title: "News topic classification (AG News)",
    kind: "NLP · classical machine learning · Flask app",
    group: "personal",
    status: "Public repository",
    summary:
      "A four-topic news classifier built end to end: text cleaning, hand-built n-gram language models, a vectorizer and classifier comparison, and a Flask app with calibrated confidence.",
    tags: ["NLP", "TF-IDF", "Linear SVC", "Flask"],
    overview:
      "An NLP project that classifies news into World, Sports, Business and Sci/Tech. It covers preprocessing, manually implemented unigram, bigram and trigram language models, a systematic model comparison and a web app for live predictions.",
    problem:
      "News needs to be routed to topics automatically, and a good project here has to evaluate honestly, without letting sentences of the same article leak between training and validation.",
    flowTitle: "Pipeline",
    flow: [
      { title: "AG News", note: "120,000 training articles and 7,600 test articles, balanced across topics" },
      { title: "Cleaning", note: "Lowercase, strip URLs, emails and numbers, tokenize, remove stop words, lemmatize" },
      { title: "Vectorize", note: "Binary, count and TF-IDF features compared" },
      { title: "Classify", note: "Linear SVC, logistic regression and Naive Bayes compared" },
      { title: "Calibrate", note: "Linear SVC wrapped so the app shows a real probability" },
      { title: "Flask app", note: "Paste a headline, get a topic and confidence" },
    ],
    cats: ["NLP"],
    motif: "topics",
    oneLine: "TF-IDF with Linear SVC reaches 91.0% on the external test set; evaluated at article level.",
    implementation: [
      {
        heading: "Preprocessing",
        body: "One clean_text() function is used by both training and the app. Descriptions are split into sentences first, and training works on sentences.",
      },
      {
        heading: "Honest evaluation",
        body: "All sentences of one article stay on the same side of the split (GroupShuffleSplit), so validation is independent of training articles. The best vectorizer and classifier pair is chosen on validation data only, and the external test file is used once at the end.",
      },
      {
        heading: "Model comparison",
        body: "Three vectorizers against three classifiers. TF-IDF with Linear SVC was best on validation. The final model is refit on all training sentences and wrapped in CalibratedClassifierCV, so the confidence in the app is a calibrated probability, not a softmax of raw scores.",
      },
      {
        heading: "Manual n-gram language models",
        body: "Unigram, bigram and trigram counts built by hand with Laplace smoothing and scored in log space, since raw probability products underflow on long sentences.",
      },
    ],
    stack: [
      { name: "scikit-learn", role: "Vectorizers, classifiers, calibration" },
      { name: "NLTK", role: "Tokenization, stop words, lemmatization" },
      { name: "NumPy, pandas", role: "Data handling and n-gram models" },
      { name: "Flask", role: "Web app" },
    ],
    challenges: [
      { challenge: "Sentence-level training can leak across the split", solution: "Group by article so no article appears on both sides." },
      { challenge: "Linear SVC has no probabilities", solution: "Calibrated with CalibratedClassifierCV so the displayed confidence is meaningful." },
    ],
    results: [
      "Best model on validation (TF-IDF with Linear SVC): 88.3%. On the external test set of 7,600 unseen articles: 91.0%.",
      "Business and Sci/Tech are the hardest pair to separate (about 87 to 89% F1); Sports is the easiest (about 96%).",
      "Perplexity on 2,000 unseen sentences: unigram 5,423, bigram 13,963, trigram 33,198.",
    ],
    limitations: [
      "Higher-order n-gram models score worse here: with a vocabulary of about 73,000 words, add-one smoothing gives huge probability mass to unseen n-grams. Kneser-Ney or backoff smoothing would reverse the order.",
      "The classifier only knows the four AG News topics and its vocabulary is bag-of-words.",
    ],
    next: ["Better smoothing for the language models.", "Compare against a fine-tuned transformer."],
    links: [{ label: "View source code", href: "https://github.com/Eslamusamaaa/Topic-Classification-" }],
    contribution: "Repository owned by my GitHub account: preprocessing, n-gram models, training, evaluation and the Flask app.",
  },
  {
    slug: "equipment-failure-prediction",
    title: "Equipment failure prediction",
    kind: "Predictive maintenance · imbalanced classification · Flask app",
    group: "personal",
    status: "Public repository",
    summary:
      "A Flask app that predicts the type of machine failure from sensor readings on the AI4I 2020 dataset, with the work focused on the rare failure classes.",
    tags: ["Imbalanced data", "Ensembles", "Feature engineering", "Flask"],
    overview:
      "A predictive-maintenance system that takes product type, temperatures, rotational speed, torque and tool wear, and returns a failure type or No Failure, with a stability confidence and a recommended action.",
    problem:
      "In this dataset 96.5% of rows are No Failure, so accuracy is high from the start and says nothing about the failures that matter. The goal is to do well on the rare classes and measure with macro-F1.",
    flowTitle: "Approach",
    flow: [
      { title: "Sensor inputs", note: "Product type, air and process temperature, speed, torque, tool wear" },
      { title: "Feature engineering", note: "Power, wear times torque, overstrain margin, heat-dissipation condition" },
      { title: "Ensemble", note: "RandomForest, ExtraTrees and HistGradientBoosting with oversampling" },
      { title: "Class weights", note: "Per-class probability weights tuned on out-of-fold predictions" },
      { title: "Tool Wear rule", note: "Alert when the model says no failure but wear is 198 minutes or more" },
      { title: "Recommendation", note: "Status, confidence and a maintenance action in the Flask app" },
    ],
    cats: ["ML"],
    motif: "gear",
    oneLine: "Macro-F1 0.81 on five learnable classes; the Tool Wear alert trades precision for recall.",
    implementation: [
      {
        heading: "Imbalance",
        body: "Resampling strategies were compared (random oversampling, SMOTE, undersampling, SMOTE plus undersampling, noise-based augmentation), applied to the train split only so the test split stays untouched.",
      },
      {
        heading: "Physics-based features",
        body: "Failure modes follow physical rules, for example overstrain is wear times torque above a per-type limit. Giving the model those quantities directly lifts Heat Dissipation, Overstrain and Power failure detection.",
      },
      {
        heading: "Ensemble and tuning",
        body: "An ensemble of three tree models with oversampling and per-class probability weights tuned on cross-validation out-of-fold predictions, never on the test set.",
      },
      {
        heading: "One feature definition",
        body: "The app loads the final model and uses the same feature code as training, so serving matches what was evaluated.",
      },
    ],
    stack: [
      { name: "scikit-learn", role: "RandomForest, ExtraTrees, HistGradientBoosting" },
      { name: "Resampling", role: "Oversampling and SMOTE comparison" },
      { name: "pandas", role: "Feature engineering" },
      { name: "Flask", role: "Web form and prediction" },
    ],
    challenges: [
      { challenge: "96.5% of rows are No Failure", solution: "Judge by macro-F1 and per-class F1, and resample only the training split." },
      { challenge: "Tool Wear is not separable from normal operation by sensors alone", solution: "A transparent alert rule on tool wear that trades precision for recall." },
    ],
    results: [
      "Baseline (6 classes) macro-F1 0.61. Final model on 5 classes: macro-F1 0.81 with accuracy 0.984.",
      "Per class F1: Heat Dissipation 1.00, Power 1.00, Overstrain 0.97, No Failure 0.99.",
      "With the Tool Wear alert the app catches 8 of 9 Tool Wear failures (recall 0.89), at about 157 false alarms on the test set and macro-F1 about 0.80.",
    ],
    limitations: [
      "Random Failures (18 rows) are random by construction in this dataset and cannot be predicted, so they are excluded; on all 6 classes the best result is about 0.66.",
      "Tool Wear has only 9 test samples, so its metrics move by a few points if the split changes.",
    ],
    next: ["Evaluate on a different predictive-maintenance dataset.", "Make the alert threshold adjustable in the interface."],
    links: [{ label: "View source code", href: "https://github.com/Eslamusamaaa/equipment_failure_Prediction" }],
    contribution: "Repository owned by my GitHub account: resampling study, features, model and Flask app.",
  },
  {
    slug: "sleep-quality-consultant",
    title: "Personalized sleep quality consultant",
    kind: "Machine learning · what-if simulation · Flask app",
    group: "personal",
    status: "Public repository",
    summary:
      "A Random Forest sleep-quality predictor with a smooth score, a what-if simulation of lifestyle changes and a personalised action plan, behind a custom web interface.",
    tags: ["Random Forest", "Synthetic data", "Flask", "What-if analysis"],
    overview:
      "A web app that analyses daily habits and returns a predicted sleep-quality score from 1 to 9, a breakdown of the habits, a simulation of which single change helps most, and an action plan tailored to the numbers and occupation.",
    problem:
      "People get raw health numbers from wearables but no clear answer to what to change tonight. The app turns the inputs into a score and ranked, concrete changes.",
    flowTitle: "How a consultation is produced",
    flow: [
      { title: "Habits form", note: "Personal, work, sleep and health metrics" },
      { title: "Random Forest", note: "Probability for each quality class from 1 to 9" },
      { title: "Smooth score", note: "Probability-weighted average of the classes" },
      { title: "What-if", note: "Each change scored alone: sleep +1 h, stress -2, caffeine -100 mg, screen time -2 h" },
      { title: "Action plan", note: "Rule-based advice from the numbers and occupation" },
    ],
    cats: ["ML"],
    motif: "sleep",
    oneLine: "88.0% accuracy on unseen real rows; about 98% of the training rows are synthetic.",
    implementation: [
      {
        heading: "The score",
        body: "The model is a classifier, but the number shown is the probability-weighted average of all classes. Quality classes are ordered, and a smooth score lets the what-if simulation show the effect of a small change even when the most likely class does not move.",
      },
      {
        heading: "Data",
        body: "The original dataset has 374 rows, only 132 unique, with scores 4 to 9. Three behavioural columns were added (caffeine intake, daily work hours, screen time) and about 24,300 records were generated to cover scores 1 to 3 and balance all nine classes. Every row has an Is Synthetic flag and generation is seeded.",
      },
      {
        heading: "Evaluation on real rows",
        body: "Because most rows are synthetic, a random split mostly measures how well the model relearns the generator (93.8%). So the model is also tested on real rows it never saw, over 5 repeated hold-outs, with the real rows given a higher sample weight in training.",
      },
      {
        heading: "Advice and simulation",
        body: "A predictor module validates input and runs the what-if simulation; an advice module produces the analysis and action plan text from rules.",
      },
    ],
    stack: [
      { name: "scikit-learn", role: "Random Forest, 200 trees, depth 15" },
      { name: "pandas, NumPy", role: "Data preparation and generation" },
      { name: "Flask", role: "Serving the UI and /predict" },
      { name: "HTML, CSS, JavaScript", role: "Custom front end" },
    ],
    challenges: [
      { challenge: "Almost all training data is synthetic", solution: "Flag synthetic rows, weight real rows higher and evaluate separately on held-out real rows." },
      { challenge: "A class label does not respond to small habit changes", solution: "Use the probability-weighted score so the what-if effects are visible." },
    ],
    results: [
      "On unseen real rows, the model trained on synthetic plus weighted real rows reaches 88.0% accuracy, 96.5% within one point and a mean absolute error of 0.16, against 26.5% for synthetic rows only.",
      "A random split of all data gives 93.8%, reported for reference only.",
    ],
    limitations: [
      "The synthetic rows are rule-generated, so the model reflects those rules, not clinical sleep science.",
      "Scores 1 to 3 exist only in synthetic data and cannot be validated on real people. Hold-out sets are small, about 40 rows each.",
      "Not a medical device and does not diagnose sleep disorders; the advice texts are generic rules.",
    ],
    next: ["Collect more real sleep records.", "Connect to wearable data sources."],
    links: [{ label: "View source code", href: "https://github.com/Eslamusamaaa/Sleeping-Quality-Prediction-Optimization" }],
    contribution: "Repository owned by my GitHub account: data generation, model, evaluation, advice engine, API and interface.",
  },
];

/** Experience bullets mirror the CV, in the same order and wording. */
export type ExperienceLink = { label: string; to?: string; href?: string };
export const zikolaWork: { title: string; body: string; links: ExperienceLink[] }[] = [
  {
    title: "AI Customer Assistant (WhatsApp + Web)",
    body: "Built a multi-tenant, bilingual (Arabic/English) WhatsApp AI assistant platform for sales, support and inquiries, serving many businesses from one platform; for online stores, a store onboards with just its storefront URL and its catalog syncs automatically. Answers from each store's real catalog with LangGraph, LangChain, and RAG: deterministic menus handle taps with no model call, and the LLM reaches the catalog only through a fixed tool registry. Handles voice notes, photos, order tracking, and human handoff; secured with row-level tenant isolation, encrypted credentials, signed webhooks, and a two-factor admin console, plus a control plane for releases, Meta connections, plans, and consent-tracked campaigns. Also built an Arabic-first mobile PWA where merchants monitor the bot, step in, and get push notifications, with intent classification and PII redaction before any AI call.",
    links: [{ label: "Case study", to: "/projects/whatsapp-ai-chatbots" }],
  },
  {
    title: "Real-Time Audio & Meeting Intelligence Engine",
    body: "Built a Chrome extension that records and transcribes meetings and attributes speech to the right attendees, with an asynchronous LLM pipeline that turns multi-hour transcripts into validated action items, summaries, and sentiment reports. Secured with passwordless WebAuthn authentication, multi-tenant RBAC, and audit logging.",
    links: [{ label: "Case study", to: "/projects/zikola-meeting-assistant" }],
  },
  {
    title: "Salla App for AI Product Recommendations (Rashihli)",
    body: "Built and shipped a multi-tenant Salla app that adds an Arabic-first shopping quiz to storefronts, generated from each store's own catalogue, with subscription plans and a merchant panel inside the Salla dashboard.",
    links: [
      { label: "Case study", to: "/projects/rashihli-salla-widget" },
      { label: "Demo video", href: "https://www.youtube.com/watch?v=EIuLRemSntw" },
      { label: "Salla App Store", href: "https://apps.salla.sa/en/app/332818570" },
      { label: "Landing page", href: "https://rashihli.app/" },
    ],
  },
  {
    title: "Arabic Voice Calling AI (Real-Time Voice Agents)",
    body: "Built real-time Arabic voice-calling agents that talk to customers over live phone calls, using Vapi, LiveKit, Deepgram, and ElevenLabs, or self-hosted small STT and TTS models. Each agent is grounded in business information through RAG and orchestrated with LangGraph and LangChain. One generic engine serves any call purpose: order confirmation, feedback checks, cold calling, and win-back calls that offer a discount to customers who have not purchased for a while.",
    links: [
      { label: "Voice calling", to: "/projects/ai-voice-calling" },
      { label: "Voice assistants", to: "/projects/ai-voice-assistants" },
    ],
  },
  {
    title: "Multi-Platform Media Analytics & Automation",
    body: "Developed an automated media-buying ETL engine processing multi-platform CSVs (Meta, TikTok, Snapchat) with auto-calculated KPIs (ROAS, CPA, CTR, CPC) integrated into n8n AI-agent workflows.",
    links: [{ label: "Case study", to: "/projects/media-buying-analytics" }],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Programming",
    items: ["Python", "TypeScript", "JavaScript", "C", "C++", "PHP", "SQL"],
  },
  {
    group: "Machine Learning",
    items: [
      "Scikit-learn", "XGBoost", "TensorFlow / Keras", "Pandas, NumPy",
      "Supervised classification and regression", "Feature engineering", "Model evaluation and validation",
      "Cross-validation and hyperparameter tuning", "Imbalanced-data learning (SMOTE, class weights)", "Time-series forecasting",
      "Recommendation systems", "Model explainability (feature importance)", "Exploratory data analysis",
      "Data preprocessing and augmentation", "Ensemble methods", "Data visualisation (Matplotlib, Seaborn)",
    ],
  },
  {
    group: "Deep Learning",
    items: [
      "PyTorch", "Convolutional networks (DenseNet-121 from scratch)", "Recurrent networks (LSTM)", "Transformer fine-tuning", "Transfer learning",
      "Class-imbalance handling", "Mixed-precision (bf16) training", "GPU memory optimisation", "Training loops and checkpointing",
    ],
  },
  {
    group: "Computer Vision",
    items: [
      "OpenCV", "Image classification", "Object detection", "Keypoint and pose estimation", "Action recognition in video", "Object detection and tracking (YOLOv8, ByteTrack)",
      "OCR (text extraction from images)", "Image understanding and image-based recommendation", "Image segmentation", "3D medical image processing",
      "Candidate detection and false-positive reduction", "Patch extraction and sliding-window inference", "Image preprocessing and normalisation", "Dataset annotation and augmentation",
    ],
  },
  {
    group: "NLP and Speech",
    items: [
      "Hugging Face Transformers", "NLTK", "Text classification (TF-IDF, n-grams)", "Arabic text normalisation",
      "Embeddings and semantic search", "Speech-to-text and diarization (faster-whisper, Deepgram, Wav2Vec2)",
      "Text-to-speech and voice synthesis (Spark-TTS, ElevenLabs)", "Voice activity detection",
      "Real-time voice assistants (streaming, barge-in)", "Voice-note understanding", "Telephony and AI voice calling (Vapi)",
    ],
  },
  {
    group: "Generative AI and Agents",
    items: [
      "LLM fine-tuning (LoRA, QLoRA, Unsloth, PEFT / TRL)", "Prompt engineering", "Retrieval-augmented generation (FAISS, Qdrant, Chroma)",
      "Chunking and retrieval tuning", "Tool and function calling", "Stateful agents (LangGraph, LangChain)",
      "Multi-modal agents (text, voice, images)", "Conversational design (guided workflows plus free text)", "Human handoff and human-in-the-loop",
      "Guardrails and safety rules enforced in code", "Structured and schema-validated output", "Streaming LLM responses",
      "LLM serving (vLLM)", "LLM APIs (Gemini, OpenRouter)",
    ],
  },
  {
    group: "Tools and Infrastructure",
    items: [
      "FastAPI, Flask, Streamlit, Node.js, Express", "REST APIs, WebSockets and webhooks",
      "Async and concurrent programming", "PostgreSQL, SQL Server, SQLite, SQLAlchemy, Redis", "OAuth, JWT, WebAuthn passkeys and role-based access",
      "Multi-tenant architecture", "Docker, Vercel, Modal", "CI/CD with GitHub Actions", "n8n workflow automation and AI-agent workflows",
      "Salla and WhatsApp Cloud API integrations", "Chrome extensions (Manifest V3)", "React and Tailwind CSS",
      "Web scraping (Playwright)", "Google Apps Script", "Git, GitHub, Jupyter / Colab",
    ],
  },
];

export const education = {
  degree: "Bachelor of Computer Science",
  school: "Faculty of Computers and Information, Mansoura University, Egypt",
  years: "2022 – 2026",
  status: "Graduated",
};

export const training = [
  { title: "Machine Learning Diploma, CSkilled Academy", when: "Sep 2026" },
  { title: "Data Science & Web Development, MCIT", when: "Jul–Aug 2025 · 120 hrs" },
  { title: "Data Analysis & Freelancing, ITIDA & NTI", when: "Aug–Sep 2024 · 120 hrs" },
];

export const hero = {
  kicker: "AI & Machine Learning Engineer · Egypt",
  title: "I design and build AI systems that solve real-world problems.",
  lede:
    "From LLM agents and retrieval-augmented generation to speech models, computer vision and classic machine learning, I take AI from prototype to working product. Currently an AI & Machine Learning Engineer at Zikola.",
};

export const about = [
  "I'm Eslam Osama, an AI & Machine Learning Engineer focused on building intelligent systems that turn complex problems into practical AI-powered solutions. My interests span Machine Learning, Deep Learning, Computer Vision, Natural Language Processing and Generative AI.",
  "I studied Computer Science at the Faculty of Computers and Information, Mansoura University (2022 to 2026), and I have worked as an AI & Machine Learning Engineer at Zikola since April 2026.",
  "Much of my recent work is in Arabic: WhatsApp and voice assistants for online stores, automated AI calls, and an Egyptian Arabic text-to-speech model.",
];

/** Skills mapped to projects by matching keywords against each project's tags, stack and kind. */
export const skillMap: { skill: string; keys: string[] }[] = [
  { skill: "Machine learning", keys: ["scikit", "xgboost", "random forest", "classifier", "regression"] },
  { skill: "Deep learning", keys: ["pytorch", "densenet", "keras", "neural", "fine-tun"] },
  { skill: "Computer vision", keys: ["densenet", "3d ct", "vision", "segmentation"] },
  { skill: "OCR and image understanding", keys: ["ocr", "image understanding"] },
  { skill: "Chatbots and conversational AI", keys: ["whatsapp", "chatbot", "conversational", "assistant"] },
  { skill: "Voice AI", keys: ["voice", "vapi", "deepgram", "elevenlabs"] },
  { skill: "Recommendation systems", keys: ["recommend", "quiz"] },
  { skill: "Time-series forecasting", keys: ["time series"] },
  { skill: "NLP", keys: ["nlp", "arabic", "text", "token"] },
  { skill: "LLM agents", keys: ["langgraph", "agent", "tool calling", "llm"] },
  { skill: "AI automation", keys: ["n8n", "automation", "webhook", "workflow"] },
  { skill: "n8n", keys: ["n8n"] },
  { skill: "RAG", keys: ["rag", "retrieval", "faiss", "qdrant", "chroma"] },
  { skill: "Vector databases", keys: ["faiss", "qdrant", "chroma"] },
  { skill: "Prompt engineering", keys: ["prompt", "wording", "persona"] },
  { skill: "LLM fine-tuning", keys: ["lora", "qlora", "unsloth", "fine-tun"] },
  { skill: "Speech-to-text", keys: ["deepgram", "whisper", "speech recognition"] },
  { skill: "Text-to-speech", keys: ["tts", "elevenlabs", "spark-tts", "speech synthesis", "voices"] },
  { skill: "Model serving", keys: ["fastapi", "vllm", "modal", "serving", "inference"] },
  { skill: "Data pipelines", keys: ["scrap", "sync", "ingestion", "pipeline", "etl"] },
  { skill: "Evaluation and testing", keys: ["verif", "assertion", "checks", "evaluat"] },
  { skill: "Python", keys: ["python", "fastapi", "pytorch", "flask"] },
  { skill: "PyTorch", keys: ["pytorch"] },
  { skill: "FastAPI", keys: ["fastapi"] },
  { skill: "TypeScript and Node.js", keys: ["typescript", "node.js"] },
  { skill: "PostgreSQL", keys: ["postgres"] },
  { skill: "Docker", keys: ["docker"] },
  { skill: "WhatsApp API", keys: ["whatsapp"] },
  { skill: "Salla API", keys: ["salla"] },
  { skill: "Telephony (Vapi)", keys: ["vapi"] },
];
