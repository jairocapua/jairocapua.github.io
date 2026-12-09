// What the CV (public/jairo-capua-cv.pdf) says that the site doesn't: more
// projects, extra skills, and detail on what the site does show. The Work
// section (resume.ts) carries the CV's roles and bullets itself. Chatbot-only:
// src/lib/chat-chunks.ts merges this into the knowledge base, and nothing here
// renders on the site. When the CV changes, update this file and the roles in
// resume.ts together.

/** CV bullet points, by the id of the chunk they belong to. */
export const CV_HIGHLIGHTS: Record<string, string[]> = {
  about: [
    "AI Developer and Full-Stack Engineer with 2+ years of experience building AI agents, multi-agent workflows and AI-enabled web applications for international clients.",
    "Currently designs multi-agent orchestration for an AI Operating System at Sequoya AI with Claude, n8n and AWS, after managing 1,000+ GoHighLevel automations across 20+ client accounts.",
    "Strong hands-on background in TypeScript, Next.js, React, Node.js, Python, Supabase/PostgreSQL, and LLM integrations across OpenAI, Claude and Gemini, including MCP and RAG, with automations that save clients 25+ hours per week.",
  ],
  education: [
    "Campus: Batangas, Philippines. Graduated in 2025.",
  ],
  skills: [
    "Languages: TypeScript, JavaScript, Python, PHP, SQL, HTML/CSS.",
    "AI and LLM: OpenAI API, Anthropic Claude API, Google Gemini, AI agents, multi-agent orchestration, Model Context Protocol (MCP), retrieval-augmented generation (RAG), embeddings, vector search, Voyage AI, prompt engineering, structured outputs, Zod validation, vision/text workflows, AI parsing, LLM observability (Langfuse), voice AI (Vapi, Retell AI).",
    "Frontend: React, Next.js App Router, Vite, Tailwind CSS v4, shadcn/ui, responsive web design, Core Web Vitals optimization.",
    "Backend and APIs: Node.js, Express, tRPC, REST APIs, webhooks, background jobs, bearer-token authentication, rate limiting, retry/backoff logic, health endpoints, structured errors.",
    "Data and cloud: PostgreSQL, pgvector, Supabase, MySQL, SQLite, AWS, Docker, Docker Compose, Vercel, Railway.",
    "DevOps and testing: Git/GitHub, GitHub Actions, CI/CD, Vitest, Playwright, end-to-end testing, debugging, technical support.",
    "Automation and CRM: n8n, Make, Zapier, GoHighLevel, Conversation AI, SimPro, Slack, Google Workspace, automated email/SMS/WhatsApp workflows.",
  ],
  "project-echo-ai": [
    "A real-time voice AI sales coach that runs mock sales calls so representatives can practice pitch delivery, objection handling and closing.",
    "Adaptive coaching personas and performance prompts for role-play scenarios modeled on high-conversion sales conversations.",
  ],
  "project-jobpilot-ai": [
    "Integrates the Adzuna API to discover live listings and GPT-4o to score each job 0–100 against the user's profile with explainable match reasoning.",
    "A company-research agent uses Browserbase + Stagehand to browse a company's public pages and synthesize a structured interview-prep dossier with GPT-4o, with deterministic fallbacks so it never fails or hallucinates facts.",
    "AI resume parsing and PDF generation (GPT-4o + @react-pdf/renderer), and a PostHog-powered analytics dashboard with real-time stats and charts.",
    "Layered architecture on InsForge (Postgres) with OAuth and Row-Level Security, keeping agent logic, server actions and UI strictly separate.",
  ],
  "hackathon-agora-voice-ai-hackathon-2nd-runner-up": [
    "Competed against 27 professional and student teams, building a real-time AI Conversation Arena prototype with Agora ConvoAI, TRAE IDE and AWS infrastructure.",
    "Built Parrot AI, a voice AI agent that conducts realistic mock job interviews tailored to a candidate's resume and a target job posting.",
    "Designed automated interview scoring that pinpoints weak areas and gives actionable feedback to help candidates advance to the next round.",
  ],
  "hackathon-pup-hackathon-2025-uthack-ang-puhunan-top-10": [
    "Top 10 finalist (2024). Co-developed WasteLess AI, an AI/ML-powered mobile app that helps users reduce food waste by finding practical ways to repurpose leftovers.",
    "Integrated computer vision and an AI API to identify food scraps from photos and generate tailored repurposing recommendations.",
    "Contributed to feature architecture research and rapid prototyping under strict hackathon time constraints.",
  ],
};

/**
 * Prose on a role that its bullets don't cover, by the id of its chunk. It goes
 * ahead of the bullets: bullets full of tech names don't embed like an answer
 * to "what did he build there?" or "has he done freelance work?".
 */
export const WORK_NOTES: Record<string, string> = {
  "work-sterk-systems":
    "Owned the visual layer of each site end to end, generating photorealistic AI visuals (job-site, crew and product shots) that match each client's trade and region instead of using stock photography.",
  "work-the-family-roofing-company":
    "Built a fully automated appointment booking system: GoHighLevel CRM with AI-powered chat, automated follow-ups, intelligent routing, real-time Google Calendar sync and a smart dashboard, plus a custom admin panel for the internal team.",
  "work-xurpas-inc":
    "Worked on a Human Resource Information System (HRIS) for a government agency using ERPNext, covering employee data management, leave applications and performance tracking.",
  "work-freelance":
    "Freelance work: since 2024, Jairo has also worked freelance as a remote Full-Stack Software Developer for international clients.",
};

/** Projects on the CV that the site's Projects section doesn't show. */
export const CV_PROJECTS = [
  {
    title: "Quote Flow AI",
    tagline: "Logistics Operations Console",
    stack: ["Next.js", "TypeScript", "Supabase", "OpenAI", "Vitest"],
    highlights: [
      "A logistics operations console for customer intake, AI-assisted shipment parsing, rule-based quote generation, and Slack-based approval workflows.",
      "A finite-state order workflow and a deterministic mock-database fallback keep demos fully runnable; 32 passing Vitest tests and Playwright visual captures cover the critical UI states.",
    ],
  },
  {
    title: "RoofPost AI",
    tagline: "Mobile Social Planner App",
    stack: ["React", "Vite", "Tailwind CSS v4", "Express", "Claude Vision", "Railway"],
    highlights: [
      "A mobile-first app that analyzes uploaded roofing photos with Claude Vision and generates localized British English social captions.",
      "Schedules posts through the GoHighLevel Social Planner API, cutting a 15-minute content workflow to under 60 seconds; has bearer-token validation, per-IP rate limiting and /api/health monitoring.",
    ],
  },
];
