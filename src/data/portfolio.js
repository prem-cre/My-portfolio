// All site content lives here. Edit this file to update the portfolio.
import { asset } from "@/lib/utils";

export const profile = {
  name: "Prem Kumar Mahanty",
  shortName: "Prem",
  location: "Visakhapatnam, India",
  email: "mahantypremkumar2007@gmail.com",
  phone: "+91 9492975838",
  github: "https://github.com/prem-cre",
  linkedin: "https://www.linkedin.com/in/prem-kumar-mahanty-21b4aa317",
  leetcode: "https://leetcode.com/u/prem_code/",
  codechef: "https://www.codechef.com/users/prem_2007",
  resume: asset("Resume-AI.pdf"),
};

// Shown after "I'm"
export const roles = [
  "an AI/ML Engineer",
  "an AI Agent Builder",
  "a 2× Founding Engineer Intern",
  "a Backend & MCP Nerd",
  "a Hackathon Regular",
];

export const greetings = ["LET'S SHIP!", "AGENTS > SLIDES", "HIRE ME MAYBE?"];

export const experiences = [
  {
    id: "kalpi",
    type: "NOW BUILDING",
    role: "AI/ML Engineer Intern",
    company: "Kalpi (Rainmatter by Zerodha)",
    period: "Oct 2026 — Present",
    description: "Teaching machines to do equity research, then making them prove it with a backtest.",
    highlights: [
      "Built an agentic equity research system: multi-stock data aggregation, price and fundamental signal analysis, and investment strategies turned into structured rules automatically.",
      "Engineered a multi-factor stock discovery and recommendation engine that evaluates, scores and ranks equities for systematic screening.",
      "Trained and fine-tuned a stock selection model on 7–8 years of historical equity data, with strategy evaluation and backtesting.",
    ],
    technologies: ["AI Agents", "Machine Learning", "Recommendation Systems", "Backtesting"],
  },
  {
    id: "julley",
    type: "NOW BUILDING",
    role: "AI Forward Deployed Engineer Intern",
    company: "Julley Online Pvt Ltd (TH25)",
    period: "Aug 2026 — Present",
    description: "Shipping AI into real factories' workflows, on a platform built for 50K+ MSME operations.",
    highlights: [
      "Cut manual task-creation effort by 80% with AI that auto-generates, assigns and routes manufacturing tasks through approval chains on SethuOS.",
      "Architected a multi-tenant microservices ecosystem with an AI agent generation platform and an automated Playwright E2E testing harness.",
      "Engineered a central Identity Authorization Gateway for a multi-product MCP ecosystem, securing AI-client access across 5 other platforms.",
    ],
    technologies: ["Spring Boot", "PostgreSQL", "MCP", "OAuth 2.1 / OIDC", "PKCE", "JWT/JWKS", "RBAC", "WebAuthn", "Playwright"],
  },
  {
    id: "yby",
    type: "FOUNDING TEAM",
    role: "Founding Engineer Intern",
    company: "YBY — Alchemist Labs",
    period: "Mar 2026 — Aug 2026",
    description: "Built tech that helps memory-impaired people recognise the faces they love.",
    highlights: [
      "Architected an assistive AI recognition platform combining real-time face recognition, voice synthesis, cloud computing and edge-device cameras.",
      "Built the backend for multi-device, multi-user face registration: identities, profiles, face samples, labels and relationships.",
      "Optimized real-time inference with multi-threaded camera capture and cross-thread communication, reducing blocking during recognition and voice playback.",
    ],
    technologies: ["Face Recognition", "Voice Synthesis", "Edge Devices", "Multi-threading"],
  },
  {
    id: "lawvriksh",
    type: "PROFESSIONAL EXPERIENCE",
    role: "GenAI Intern",
    company: "LawVriksh",
    period: "Jun 2025 — Oct 2026",
    description: "Legal AI, where a hallucination is not a cute bug. So I went to war with them.",
    highlights: [
      "Reduced hallucination rates by 72% with a compliance-aware LLM pipeline: deterministic prompting, source-grounded generation and multi-layer verification.",
      "Improved factual accuracy by 68% with an automated fact-checking engine using retrieval-augmented verification and cross-document conflict detection.",
      "Lowered retrieval latency by 55% with a citation architecture built on summary embeddings and weighted keyword ranking.",
      "Applied a multi-agent system (ingestion, retrieval, analysis, generation, compliance) using MCP servers for traceable, controllable reasoning.",
      "Integrated LLM observability and evals for continuous quality monitoring and 2.3× faster throughput.",
    ],
    technologies: ["LLM Pipelines", "RAG", "Multi-Agent Systems", "MCP", "Evals"],
  },
  {
    id: "somtax",
    type: "FOUNDING TEAM",
    role: "Founding AI Software Engineer Intern",
    company: "Somtax Solutions",
    period: "Mar 2025 — Sep 2025",
    description: "First founding seat. Led a team of 5 engineers and learned to ship under pressure.",
    highlights: [
      "Cut operational costs by 40% with multimodal AI agents and a citation engine on custom MCP servers and APIs.",
      "Orchestrated Django and Docker microservices with CI/CD, reducing deployment time by 40% and improving system reliability by 25%.",
    ],
    technologies: ["Multimodal Agents", "MCP", "Django", "Docker", "CI/CD"],
  },
];

export const education = [
  {
    id: "iitm",
    type: "CGPA 8.6",
    role: "B.Sc. Data Science & Artificial Intelligence",
    company: "Indian Institute of Technology, Madras",
    period: "2024 — 2027",
    description: "Where I learn why the model works, not just how to call it. Then I go use it at work the same week.",
    highlights: [],
    technologies: ["Data Science", "Artificial Intelligence", "Machine Learning"],
  },
  {
    id: "viit",
    type: "CGPA 8.79",
    role: "B.Tech. Computer Science",
    company: "Vignan's Institute of Information Technology",
    period: "2024 — 2028",
    description: "The fundamentals arc: the stuff that keeps systems standing when the vibes run out.",
    highlights: [],
    technologies: ["Computer Science", "DSA", "System Design"],
  },
];

export const projects = [
  {
    title: "Compliance Engine",
    scene: "compliance",
    description:
      "An AI lie detector for AI writing. A RAG pipeline checks content against your documents and flags unsupported claims with citations, using a context graph to keep every answer grounded.",
    tech: ["Python", "FastAPI", "LangGraph", "GraphRAG", "Gemini", "FAISS", "Redis"],
    github: "https://github.com/prem-cre/compilance",
    demo: "https://prem-cre-compilance-app-f39dot.streamlit.app/",
  },
  {
    title: "MCP Gateway",
    scene: "gateway",
    description:
      "One endpoint for all your AI tools. Combines WooCommerce and other MCP servers with per-user API keys, role-based access, circuit breakers and audit logs, deployed with Kubernetes and Helm.",
    tech: ["Python", "FastAPI", "MCP", "React", "PostgreSQL", "Kubernetes", "Helm"],
    github: "https://github.com/prem-cre/urumi-mcp-gateway",
    demo: "",
  },
  {
    title: "Swaply",
    art: "spinning-coin",
    image: asset("touristcompass.png"),
    description:
      "Your unused coupons, finally worth something. A coupon exchange with Gemini-powered voucher OCR, JWKS cryptographic signatures, and Redis-backed rate limiting.",
    tech: ["Next.js 15", "Django (DRF)", "Redis", "Celery", "Neon OAuth", "Gemini", "Docker"],
    github: "https://github.com/prem-cre/swaply-backend",
    demo: "https://v0-swaply-web-design-3a.vercel.app/",
  },
  {
    title: "Vibe",
    art: "rocket-launch",
    image: asset("winkchat.png"),
    description:
      "Describe a website, get a website. A multi-agent no-code builder with background agent orchestration, sandboxed code generation and secure authentication.",
    tech: ["Next.js", "TypeScript", "tRPC", "Prisma", "Inngest", "E2B", "Gemini"],
    github: "https://github.com/prem-cre/Lovable-Advance-SaaS-project",
    demo: "https://lovable-advance-saa-s-project.vercel.app/home",
  },
  {
    title: "Multimodal RAG",
    art: "synthwave-grid",
    image: "",
    description:
      "Ask questions across text, tables and images in the same document. Multi-format ingestion with intelligent chunking and hybrid search for precise answers.",
    tech: ["Python", "LangChain", "ChromaDB", "Gemini", "Unstructured"],
    github: "https://github.com/prem-cre/multimodal_RAG",
    demo: "https://multimodal-rag-eta.vercel.app/",
  },
].map((project, i) => ({ ...project, number: String(i + 1).padStart(2, "0") }));

export const skillGroups = [
  { category: "AI & LLM Systems", skills: "LangGraph, RAG, GraphRAG, Multi-Agent Systems, MCP, Prompt Engineering" },
  { category: "Machine Learning", skills: "PyTorch, Scikit-learn" },
  { category: "Languages", skills: "Python, Java, JavaScript (ES6+)" },
  { category: "Full-Stack", skills: "Django, FastAPI, API Architecture, Auth (JWT/OAuth), Tailwind CSS, Vue.js, WebSockets/RTC" },
  { category: "Data", skills: "PostgreSQL, MongoDB, Redis, Data Modeling, Query Optimization, Caching" },
  { category: "DevOps & Systems", skills: "Docker, Kubernetes, Helm, CI/CD, Jenkins, Git, Microservices, Containerized Deployments" },
  { category: "Core CS", skills: "Data Structures & Algorithms, Object-Oriented Programming, System Design" },
];

export const achievements = [
  {
    icon: "google",
    title: "Google Dev Hackathon",
    description: "2nd place. Built a real-time coupon trading platform with secure peer-to-peer exchange.",
    stat: "2nd",
    statLabel: "place",
  },
  {
    icon: "databricks",
    title: "Databricks Hackathon",
    description: "Runner-up. Built a wildfire risk prediction platform with Apache Spark, Delta Lake and Uber H3 indexing.",
    stat: "Runner-up",
    statLabel: "wildfire risk prediction",
  },
  {
    icon: "razorpay",
    title: "Razorpay Buildon",
    description: "Top 500. Built an autonomous 3-way financial reconciliation controller for bank and ERP settlement loops.",
    stat: "94.2%",
    statLabel: "precision · top 500",
    link: "https://github.com/prem-cre/Razorpay-Buildathon-Finance-Controller",
  },
  {
    icon: "summit",
    title: "GenE-Summit AI Ideathon",
    description: "Finalist. Selected among the top teams designing a scalable AI-driven solution for financial investments.",
    stat: "Finalist",
    statLabel: "AI for investing",
  },
  {
    icon: "openai",
    title: "OpenAI Thinkerers Hackathon",
    description: "Built a Chrome extension that balances YouTube entertainment with educational content.",
    stat: "Less",
    statLabel: "brain rot, more learning",
    link: "https://github.com/prem-cre/Brain-Rot-Balance",
  },
  {
    icon: "codechef",
    title: "2★ on CodeChef",
    description: "Max rating 1331. Competitive programming keeps the problem-solving muscle warm.",
    stat: "1331",
    statLabel: "max rating",
    link: "https://www.codechef.com/users/prem_2007",
  },
];
