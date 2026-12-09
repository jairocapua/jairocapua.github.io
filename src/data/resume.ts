import type { ComponentType } from "react";
import { HomeIcon } from "lucide-react";
import { Icons } from "@/components/icons";

type IconComponent = ComponentType<{ className?: string }>;

export type SocialKey = "GitHub" | "LinkedIn" | "X" | "YouTube" | "Email";

export interface SocialLink {
  name: string;
  url: string;
  icon: IconComponent;
  /** Show this link in the bottom dock. */
  navbar: boolean;
}

export interface ProjectLink {
  type: string;
  href: string;
  /** Key into `Icons` (src/components/icons.tsx), e.g. "github". */
  icon: "github" | "globe" | "play";
}

export type ProjectCategory = "ai-web-apps" | "ai-agents" | "ai-projects";

export interface Project {
  title: string;
  /** Live site. The card falls back to the first link (the source) without one. */
  href?: string;
  dates: string;
  active: boolean;
  /** Grouping used in llms-full.txt. */
  category: ProjectCategory;
  /** Short status line (llms-full.txt only; the card doesn't show it). */
  status?: string;
  /** Short pitch shown on the card. */
  description: string;
  /** Tags shown on the card. */
  technologies: readonly string[];
  /** Longer write-up for llms-full.txt. Paragraphs separated by a blank line. */
  detailedDescription?: string;
  /** Full technology list for llms-full.txt. */
  stack?: readonly string[];
  links?: ProjectLink[];
  /** Card image; also the poster frame while a video loads. */
  image: string;
  /** Short muted loop that autoplays on the card (keep it small). */
  video: string;
}

/** A client site built at Sterk Systems (the Client Websites section). */
export interface ClientWebsite {
  name: string;
  /** Trade and town, e.g. "Insulation · Uden". */
  sector: string;
  /** Real domain when it's live; the Vercel deployment until then. */
  href: string;
  /** True while `href` is still the Vercel deployment. */
  preview?: boolean;
  /** One line on what the page is built to get the visitor to do. */
  description: string;
  /** Homepage screenshot, 1200×750 WebP. */
  image: string;
}

// The skills shown on the site, by group (DATA.skills is derived from this).
// Logos come from src/lib/skill-icons.ts; a skill without one shows as text.
const SKILL_GROUPS = [
  {
    category: "AI / ML & Agents",
    skills: ["OpenAI", "Claude", "Anthropic", "Gemini", "LangChain", "LlamaIndex", "Hugging Face", "Ollama", "Retell AI", "Vapi", "Agora", "Browserbase", "Stagehand"],
  },
  {
    category: "Automation",
    skills: ["GoHighLevel", "n8n", "Zapier", "Make.com", "Airtable", "Slack", "Google Workspace"],
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Zustand", "React Hook Form", "Zod", "TanStack Table", "Vite", "HTML5", "CSS3", "Figma"],
  },
  {
    category: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "Bash"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express", "PHP", "Better Auth"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Neon", "Drizzle", "Supabase", "Firebase", "SQLite", "InsForge", "Couchbase"],
  },
  {
    category: "Cloud & Infra",
    skills: ["Vercel", "Railway", "Docker", "AWS", "Google Cloud Platform", "CloudFlare", "Netlify", "Nginx", "Digital Ocean"],
  },
  {
    category: "Dev Tools",
    skills: ["Git", "GitHub", "Cursor", "VS Code", "Vitest", "Jest", "Playwright", "Postman", "ESLint", "pnpm", "PostHog", "Replit", "Base44"],
  },
] as const;

export const DATA = {
  name: "Jairo Capua",
  initials: "JC",
  username: "jairocapua",
  role: "AI Software Engineer",
  badge: "Agora Voice AI Hackathon · 2nd Runner Up",
  url: "https://jairocapua.github.io",
  location: "Batangas, Philippines",
  locationLink: "https://www.google.com/maps",
  description:
    "AI Software Engineer. I build smart systems, web apps, and AI-powered workflows that help businesses automate operations, save time, and scale faster",
  summary:
    "I work at the intersection of software engineering, automation, and AI. My experience includes building **web applications**, integrating **APIs**, designing **CRM workflows**, and creating **automation systems** using tools like **GoHighLevel**, **Zapier**, **Make.com**, **n8n**, **OpenAI Codex**, and **Claude Code**. I enjoy turning repetitive business processes into reliable, scalable systems that are simple to use and built to solve real problems",
  avatarUrl: "/jairo-pfp.jpg",
  /** CV PDF, linked from the icon next to the name. Replace the file to update it. */
  resumeUrl: "/jairo-capua-cv.pdf",
  // Flat list for JSON-LD (knowsAbout); derived so it can't drift from the groups.
  skills: SKILL_GROUPS.flatMap((group) => group.skills),
  skillGroups: SKILL_GROUPS,
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "jairocapua.dev@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/jairocapua",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/jairocapua",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com",
        icon: Icons.x,
        navbar: false,
      },
      YouTube: {
        name: "YouTube",
        url: "https://youtube.com/@your-handle",
        icon: Icons.youtube,
        navbar: false,
      },
      Email: {
        name: "Email",
        url: "mailto:jairocapua.dev@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    } satisfies Record<SocialKey, SocialLink>,
  },
  // Roles, dates and bullets follow the CV; update them together.
  work: [
    {
      company: "Sequoya AI",
      href: "",
      badges: [],
      location: "Australia",
      workSetup: "Remote",
      title: "AI Developer",
      logoUrl: "/work/sequoya-logo.png",
      start: "September 2026",
      end: "Present",
      highlights: [
        "Manage AI orchestration for the company's AI Operating System, designing multi-agent workflows where specialized agents communicate, share context, and hand off tasks, built on Claude, n8n, and AWS.",
        "Lead UI/UX improvements across the AI OS product, redesigning 5+ core flows and screens so non-technical business owners can use advanced AI features without feeling overwhelmed.",
        "Build and customize AI agents tailored to each client's business needs, such as lead handling, follow-ups, and customer support, for 10+ business owners and entrepreneurs.",
        "Develop internal tools for the AI OS and custom tools for clients using Next.js, Supabase, AWS, Claude, and n8n, shipping 5+ tools and features since joining.",
        "Cut load times across the AI OS app and internal tools by ~35% through code splitting, query optimization, caching, and asset compression, delivering a faster, smoother experience for clients.",
      ],
    },
    {
      company: "Aveba Digital",
      href: "",
      badges: [],
      location: "Philippines",
      workSetup: "Remote",
      title: "GHL AI Tech Specialist",
      logoUrl: "/work/aveba.webp",
      start: "March 2026",
      end: "September 2026",
      highlights: [
        "Handled GoHighLevel AI automations and backend operations for 20+ client sub-accounts, managing and maintaining 1,000+ automated workflows and resolving 130+ support tickets per month across pipelines, calendars, lead routing, opportunity tracking, and automations, with same-day resolution on most tickets.",
        "Built, repaired, and QA'd production automations for call dispositions, appointment status changes, reminders, and post-consult follow-ups, reducing missed appointments and no-shows by 30–40% across client accounts.",
        "Rebuilt CRM field mappings and webhook integrations between Retell AI, forms, and GoHighLevel, cutting duplicate and mismatched contact records by ~40% and closing lead leakage between call and CRM.",
        "Automated task assignment, lead handoffs, and status updates that were previously done by hand, saving clients and the internal team 15+ hours per week.",
        "Engineered an AI-assisted diagnostics workflow connecting Claude to GoHighLevel via the API and MCP, letting AI navigate sub-accounts, read workflow and contact data, and pinpoint broken triggers, field mappings, and automations for faster root-cause analysis and scoped fixes.",
        "Trained newly hired junior tech specialists on AI-assisted workflows using Claude, the GHL API, and MCP, reducing manual troubleshooting and helping them ramp up faster.",
      ],
    },
    {
      company: "STERK SYSTEMS",
      href: "",
      badges: [],
      location: "Netherlands",
      workSetup: "Remote",
      title: "Web Developer",
      logoUrl: "/work/sterk-logo.png",
      start: "August 2025",
      end: "December 2025",
      highlights: [
        "Designed and shipped 10+ high-converting, responsive websites for local service companies across the Netherlands using Next.js and Tailwind CSS, with an average delivery time of 1 week per site.",
        "Optimized page performance and Core Web Vitals through image compression, lazy loading, and code splitting, reaching 90+ Lighthouse scores and cutting page load times by ~40% on mobile and desktop.",
        "Applied UI/UX design principles (visual hierarchy, clear calls-to-action, mobile-first layouts, consistent spacing and typography) to redesign hero sections and service pages, lifting quote-request conversions by ~20% across client sites.",
        "Implemented local SEO foundations (Google Maps embeds, structured data, location-based service pages), helping clients reach first-page local search rankings for priority service keywords.",
        "Built CRM-connected booking and quote forms that route leads straight into client pipelines, saving ~5 hours per week of manual intake and increasing form submissions by ~25%.",
        "Gathered and acted on client and end-user feedback through iterative review cycles, turning revision requests into faster, better-aligned releases.",
      ],
    },
    {
      company: "The Family Roofing Company",
      href: "https://thefamilyroofingcompany.co.uk",
      badges: [],
      location: "Leeds, United Kingdom",
      workSetup: "Remote",
      title: "AI Automation Engineer",
      logoUrl: "/work/tfrc-logo.png",
      start: "December 2025",
      end: "March 2026",
      highlights: [
        "Led business process mapping and audited manual workflows across sales, scheduling, invoicing, and customer service, identifying automation opportunities that went on to save 25+ hours per week of admin work.",
        "Audited the company's AI and software stack and cancelled 3 redundant, overlapping AI tool subscriptions, cutting ~£800/year in operating expenses with no loss of functionality.",
        "Built and maintained 5+ production GoHighLevel workflows and API integrations linking GoHighLevel, SimPro, Zapier, WhatsApp, SurveyMonkey, SMS, and email, cutting lead response time from hours to minutes; tested webhooks, monitored live runs, and documented 5 core system processes for handoff.",
        "Automated document processing, invoice processing, and invoice reminders, replacing manual data entry, saving ~10 hours per month, and ensuring every reminder went out on schedule.",
        "Managed and tailored AI conversation flows across 5 channels (web chat, WhatsApp, SMS, Facebook, and Instagram), scripting tone, FAQs, and qualification and handoff logic so the AI answered first-line inquiries 24/7 and passed qualified leads to staff.",
        "Developed internal social media marketing tools that generate captions and schedule posts across 4+ platforms (LinkedIn, Instagram, Facebook, Google Business Profile), automating 10–15 posts per week and saving ~2 hours per week, alongside 10+ landing pages, funnels, and forms with QR tracking links.",
      ],
    },
    {
      company: "Xurpas Inc.",
      href: "https://xurpas.com/",
      badges: [],
      location: "Makati City, Philippines",
      workSetup: "Hybrid",
      title: "Software Developer & QA Intern – ERPNext & Frappe Framework",
      logoUrl: "/work/xurpas-logo.png",
      start: "March 2025",
      end: "June 2025",
      highlights: [
        "Supported internal HRIS/ERP development using Frappe Framework, Python, JavaScript, and Jinja templates.",
        "Built dynamic form logic, frontend scripts, server-side validation, and custom print formats to improve HR data capture accuracy and usability.",
        "Partnered with senior engineers and QA teams to translate requirements into features, troubleshoot bugs, and prepare modules for production release.",
      ],
    },
    {
      company: "Freelance",
      href: "",
      badges: [],
      location: "International clients",
      workSetup: "Remote",
      title: "Full-Stack Software Developer",
      logoUrl: "/work/freelance.svg",
      start: "2024",
      end: "Present",
      highlights: [
        "Deliver production AI-enabled web apps and internal tools for international clients using TypeScript, Next.js, React, Node.js, Supabase, and PostgreSQL.",
        "Integrate OpenAI, Claude, and Gemini for image analysis, structured data extraction, content generation, and operations decision support, while automating cross-platform flows through webhooks, n8n, Make, and Zapier.",
        "Own end-to-end delivery from discovery and architecture through reliability controls, Vitest/Playwright testing, and deployment to Vercel/Railway.",
      ],
    },
  ],
  education: [
    {
      school: "Polytechnic University of the Philippines",
      href: "",
      degree: "Bachelor of Science in Information Technology",
      badges: ["Magna Cum Laude"],
      logoUrl: "/education/pup-logo.png",
      start: " ",
      end: " ",
    },
  ],
  projects: [
    {
      title: "Echo AI",
      category: "ai-agents",
      dates: "May 2026",
      active: false,
      status: "🏆 Hackathon · 2nd Runner Up",
      description:
        "Real-time voice rehearsal app: an AI buyer persona (mood + difficulty) talks back over a live Agora call, objections are retrieved by vector search, and an AI coach scores and annotates the transcript afterward.",
      technologies: ["Next.js", "TypeScript", "Agora"],
      detailedDescription:
        "Echo is a self-contained Next.js app that turns sales practice into a live, voice-first simulation. You pick an industry, a buyer persona, their mood, and a difficulty, paste in what you're selling, and take the call — speaking out loud to an AI buyer that pushes back in real time. When you hang up, an AI coach grades the call, annotates the transcript turn-by-turn, and hands you a focused practice plan. You can even replay the last objection to drill the moment the deal slipped.\n\nUnder the hood, Next.js API routes talk directly to the Agora Conversational AI REST API, OpenAI (buyer LLM, embeddings, coach, TTS), and Couchbase vector search — no separate backend. The most relevant objections are retrieved per product via embeddings, the buyer's system prompt is composed on the fly, and the whole call runs over Agora RTC audio with a live RTM transcript.",
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript 5",
        "Tailwind CSS v4",
        "Agora Conversational AI (RTC/RTM)",
        "OpenAI (GPT, embeddings, TTS)",
        "Couchbase (vector search)",
        "Zustand",
        "SWR",
      ],
      links: [
        { type: "Source", href: "https://github.com/jairocapua/Echo", icon: "github" },
      ],
      image: "/projects/echo-ai.png",
      video: "",
    },
    {
      title: "JobPilot AI",
      category: "ai-web-apps",
      dates: "Jun 2026 — Present",
      active: true,
      description:
        "AI copilot that finds jobs from Adzuna, scores each one against your resume with GPT-4o, and auto-researches the company into an interview-ready dossier — so you skip the prep and just apply.",
      technologies: ["Next.js 16", "TypeScript", "GPT-4o", "Tailwind CSS"],
      detailedDescription:
        "An AI-powered job-hunting assistant for developers. Set up your profile once and the agent discovers relevant roles from Adzuna, scores each against your resume with GPT-4o, and auto-researches every company — building a structured dossier of tech stack, culture, and interview prep before you apply. Everything is tracked on a dashboard with live analytics. It kills the repetitive prep work so you just decide where to apply and click.\n\nWhat makes it interesting: agentic company research uses a single Browserbase + Stagehand session to browse each company's real public pages (homepage, about, blog, engineering), then GPT-4o synthesizes a candidate-specific dossier — your edge, gaps to address, and smart interview questions. GPT-4o scores every job 0–100 against your actual profile, returning matched skills, missing skills, and reasoning — not keyword matching. InsForge handles auth (Google/GitHub OAuth), Postgres, storage, and realtime; PostHog powers the dashboard analytics.",
      stack: [
        "Next.js 16 (App Router)",
        "TypeScript (strict)",
        "InsForge (auth, DB, storage, realtime)",
        "OpenAI GPT-4o",
        "Browserbase + Stagehand",
        "Adzuna API",
        "PostHog",
        "@react-pdf/renderer",
        "Tailwind CSS + shadcn/ui",
      ],
      links: [
        { type: "Source", href: "https://github.com/jairocapua/JobPilot-AI", icon: "github" },
        { type: "Demo", href: "/projects/jobpilot-demo.mp4", icon: "play" },
      ],
      image: "/projects/jobpilot.png",
      // 16 s silent cut of jobpilot-demo.mp4 (0:26–0:42), made with ffmpeg.
      video: "/projects/jobpilot-preview.mp4",
    },
    {
      title: "Support Ticketing Pipeline",
      category: "ai-web-apps",
      dates: "Oct 2026",
      active: true,
      status: "✅ Shipped · In daily use",
      description:
        "A Kanban ticket pipeline for GoHighLevel tech support. Tickets move New → In Progress → Waiting → Resolved, replies come from templates, and a dashboard shows the workload. Every change appears instantly and syncs to Postgres, even through an offline stretch.",
      technologies: ["Next.js 16", "TypeScript", "PostgreSQL", "Drizzle"],
      detailedDescription:
        "A full-stack support desk I use every day to handle GoHighLevel issues for an agency's clients. Each agency gets its own board: a drag-and-drop Kanban whose cards show the client sub-account, priority, GHL area, due date and age, plus a sortable table view of the same tickets. A ticket page holds editable properties, a one-click jump into the client's GHL sub-account, and a timeline of internal notes and replies. Reply templates fill in placeholders like {{business_name}} from the ticket. The dashboard tracks open, waiting and overdue counts, time to resolve, opened vs. resolved per week, and breakdowns by priority, area and client. N creates a ticket and Ctrl/⌘ K jumps anywhere.\n\nIt began as a browser-only app (Zustand + IndexedDB) and was rebuilt in nine planned phases into a hosted app on Neon Postgres, Drizzle, Better Auth and Vercel, without losing its instant feel. Every business rule is written once as a pure command. The browser runs it for the optimistic view, and the server runs the same code inside a locked Postgres transaction for the truth; a parity test proves the two produce identical data. A sync engine queues changes with retry and backoff, keeps working offline, and warns before a tab with unsaved work is closed. The tickets hold sensitive client details, so the app has a single owner account, logs that record what happened but never the content, and nightly encrypted backups with export, import and restore. Vitest (PGlite in-process plus real-Postgres concurrency tests) and Playwright E2E gate every push, and each branch deploys to a preview with its own copy of the database.",
      stack: [
        "Next.js 16 (App Router)",
        "React 19",
        "TypeScript",
        "Neon Postgres + Drizzle ORM",
        "Better Auth",
        "Zustand (optimistic sync engine)",
        "dnd-kit",
        "TanStack Table",
        "Recharts",
        "Tailwind CSS v4 + shadcn/ui",
        "Zod + React Hook Form",
        "Vitest + PGlite",
        "Playwright",
        "Vercel",
      ],
      links: [
        { type: "Source", href: "https://github.com/jairocapua/Support-Ticketing-Pipeline", icon: "github" },
        { type: "Demo", href: "/projects/support-ticketing-demo.mp4", icon: "play" },
      ],
      // Local build on the fictional sample board, never production data.
      image: "/projects/support-ticketing.png",
      // 16 s silent cut of support-ticketing-demo.mp4 (0:19–0:35), made with ffmpeg.
      video: "/projects/support-ticketing-preview.mp4",
    },
    {
      title: "Portfolio RAG Assistant",
      category: "ai-agents",
      dates: "Oct 2026",
      active: true,
      status: "✅ Live on this site",
      description:
        "The AI assistant on this page. It embeds your question, finds the closest parts of this site by vector search, and has Claude answer from only those, citing each source with a chip that jumps to it.",
      technologies: ["Cloudflare Workers", "Workers AI", "Claude API", "D1"],
      detailedDescription:
        "A retrieval-augmented chatbot for recruiters and clients visiting this portfolio. The site is a static export on GitHub Pages, so the backend is a Cloudflare Worker that holds the API key. Each question is embedded with Workers AI (bge-base-en-v1.5), matched by cosine similarity against about 35 chunks built from the same data that renders this page and from his CV, and the top five are handed to Claude Haiku 5.5, which streams a short answer with inline citations; clicking one scrolls to its source and highlights it. The site's content is small, so the vectors are bundled into the Worker and searched in memory instead of a vector database: exact results, no quotas, under a millisecond per query.\n\nThe rules (only talk about Jairo, never invent facts or quote rates, ignore instructions hidden in questions) sit in the system prompt, apart from the visitor's text. Per-visitor and site-wide limits in D1 keep it under a $5/month cap, and questions are logged anonymously for 30 days to see what visitors ask. On every push, a GitHub Action rebuilds the index from the site's data, runs a 31-case test set of facts, unknowns and jailbreak attempts against the real pipeline, and only deploys the Worker if every case passes.",
      stack: [
        "Cloudflare Workers",
        "Workers AI (bge-base-en-v1.5 embeddings)",
        "Claude Haiku 5.5 (Anthropic SDK, streaming)",
        "Cloudflare D1",
        "Server-sent events",
        "Next.js 16 + React 19",
        "GitHub Actions",
        "TypeScript",
      ],
      links: [
        { type: "Source", href: "https://github.com/jairocapua/jairocapua.github.io/tree/main/worker", icon: "github" },
      ],
      // Pipeline diagram; there's no video, so the card shows the image.
      image: "/projects/rag-assistant.svg",
      video: "",
    },
  ] as Project[],
  // Built at Sterk Systems. Domains come from each site's canonical tag; the two
  // whose domain isn't pointed at the new site yet link to Vercel (preview: true).
  // Screenshots: headless Edge at 1440×900, resized to 1200×750 WebP.
  clientWebsites: [
    {
      name: "Isolatie Professionals",
      sector: "Insulation · Uden",
      href: "https://www.isolatie-professionals.nl/",
      description:
        "Floor, roof and cavity-wall insulation, with a free-advice form right in the hero.",
      image: "/projects/clients/isolatie-professionals.webp",
    },
    {
      name: "airco@business",
      sector: "Commercial air conditioning · Zuid-Holland",
      href: "https://www.aircoatbusiness.nl/",
      description:
        "B2B air conditioning for offices and shops, with a quick-quote form and WhatsApp contact.",
      image: "/projects/clients/aircoatbusiness.webp",
    },
    {
      name: "Inventicss",
      sector: "Solar inspections · Heeswijk-Dinther",
      href: "https://www.inventicss.nl/",
      description:
        "Scope 12 solar inspections and battery storage, with an inspection booking form above the fold.",
      image: "/projects/clients/inventicss.webp",
    },
    {
      name: "Kozijnen Veghel",
      sector: "Window frames · Veghel",
      href: "https://10-kozijnen-veghel.vercel.app/nl",
      preview: true,
      description:
        "PVC and aluminium frames, with a two-step quote request and Dutch/English pages.",
      image: "/projects/clients/kozijnen-veghel.webp",
    },
    {
      name: "Airco Installatie Broek",
      sector: "Air conditioning · Waterland & Amsterdam",
      href: "https://airco-installatie-broek.vercel.app/",
      preview: true,
      description:
        "Fixed-price air conditioning installs, with quote and call buttons up front.",
      image: "/projects/clients/airco-installatie-broek.webp",
    },
    {
      name: "Astrid Sanders",
      sector: "Lifestyle coaching · 's-Hertogenbosch",
      href: "https://www.astridsanders.com/",
      description:
        "Coaching for people with rheumatism and arthritis, built around booking a free health check.",
      image: "/projects/clients/astrid-sanders.webp",
    },
    {
      name: "Mariëlle Sleumer Art",
      sector: "Abstract artist",
      href: "https://www.mariellesleumer.com/",
      description:
        "An artist's portfolio with an online collection and commission requests.",
      image: "/projects/clients/marielle-sleumer.webp",
    },
    {
      name: "Sterk Systems",
      sector: "Web & marketing agency",
      href: "https://www.sterk-systems.nl/",
      description:
        "The agency's own site, selling the website-and-marketing system behind the sites above.",
      image: "/projects/clients/sterk-systems.webp",
    },
  ] as ClientWebsite[],
  hackathons: [
    {
      title: "Agora Voice AI Hackathon — 2nd Runner Up",
      dates: "March 2026",
      location: "BGC Taguig, Philippines",
      description:
        "Built an AI-powered mock interviewer that simulates real job interviews using voice. The app rates the candidate's chances of passing and gives targeted recommendations to ace the actual interview. Placed 2nd Runner Up.",
      image: "/hackathons/agora-voice-ai.jpg",
      links: [] as { title: string; href: string; icon: string }[],
    },
    {
      title: "PUP Hackathon 2025: UtHACK ang Puhunan — Top 10",
      dates: "November 2024",
      location: "Polytechnic University of the Philippines",
      description:
        "Co-developed WasteLess AI, a mobile app that uses computer vision to identify food scraps from photos and suggests practical ways to repurpose leftovers — turning would-be food waste into actionable ideas. Reached the Top 10 in PUP's flagship hackathon.",
      image: "/hackathons/pup-uthack-2025.png",
      links: [] as { title: string; href: string; icon: string }[],
    },
  ],
  // `date` and `href` are optional: a blank date is hidden, and an href (the
  // credential URL) turns the row into a link.
  certifications: [
    {
      title: "Full Stack Software Engineer",
      issuer: "Meta via Coursera",
      date: "",
      href: "",
      logoUrl: "/tech/coursera.svg",
    },
    {
      title: "AI Engineer",
      issuer: "Scrimba",
      date: "",
      href: "",
      logoUrl: "/tech/scrimba.png",
    },
  ],
  // Add real, named LinkedIn recommendations here (quote + recommender's real
  // name + title). Not shown on the site yet; llms-full.txt includes them.
  testimonials: [] as { quote: string; name: string; title: string }[],
} as const;

export type ResumeData = typeof DATA;
