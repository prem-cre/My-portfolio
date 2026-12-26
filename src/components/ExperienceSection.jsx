import { Calendar, Building2, Star } from "lucide-react";

const GlowyStar = ({ className = "" }) => (
    <div className={`w-8 h-8 flex items-center justify-center ${className}`}>
        <div className="relative">
            <Star className="w-6 h-6 text-primary z-10 relative" />
            <div className="absolute inset-0 rounded-full bg-white opacity-60 blur-[6px] z-0" />
        </div>
    </div>
);

export const ExperienceSection = () => {
    const experiences = [
        {
            title: "AI/ML Engineer Intern",
            company: "Kalpi (Rainmatter by Zerodha)",
            duration: "Oct 2026 – Present",
            responsibilities: [
                "Developed an agentic equity research system integrating multi-stock data aggregation, price and fundamental signal analysis, and automated conversion of investment strategies into structured rules.",
                "Engineered a multi-factor stock discovery and recommendation system that evaluates, scores, and ranks equities using historical indicators for systematic screening and rule-based portfolio construction.",
                "Trained and fine-tuned a machine learning stock selection model on 7–8 years of historical equity data for candidate ranking, quantitative strategy evaluation, and backtesting."
            ]
        },
        {
            title: "AI Forward Deployed Engineer Intern",
            company: "Julley Online Pvt Ltd (TH25)",
            duration: "Aug 2026 – Present",
            responsibilities: [
                "Engineered AI-driven task automation and backend design on SethuOS (Spring Boot, PostgreSQL) that auto-generates, assigns, and routes manufacturing tasks through position-based approval chains, cutting manual task-creation effort by 80%.",
                "Architected a multi-tenant microservices ecosystem with AI-driven agent generation and an automated Playwright E2E testing harness for SethuOS, a 50K+ MSME operations platform, with cross-zone multi-persona security validation.",
                "Engineered a centralized Identity Authorization Gateway for a multi-product MCP ecosystem, enabling multi-tenant isolation and secure AI-client access across 5 other platforms using OAuth 2.1/OIDC, PKCE, audience-bound JWT/JWKS, RBAC, and WebAuthn."
            ]
        },
        {
            title: "Founding Engineer Intern",
            company: "YBY — Alchemist Labs",
            duration: "Mar 2026 – Aug 2026",
            responsibilities: [
                "Architected an assistive AI recognition platform for memory-impaired users, combining real-time face recognition, voice synthesis, cloud computing, and edge-device camera pipelines.",
                "Built scalable backend primitives for multi-device, multi-user face registration, organizing device identities, user profiles, face-image samples, labels, and relationship metadata.",
                "Optimized real-time inference with multi-threaded camera capture, UI synchronization, and handler-based cross-thread communication, reducing blocking during recognition and voice playback."
            ]
        },
        {
            title: "GenAI Intern",
            company: "LawVriksh",
            duration: "Jun 2025 – Oct 2026",
            responsibilities: [
                "Built a compliance-aware LLM pipeline with deterministic prompting, source-grounded generation, and multi-layer verification, reducing hallucination rates by 72% across legal drafting workflows.",
                "Constructed an automated fact-checking engine using retrieval-augmented verification, cosine-similarity scoring, and cross-document conflict detection, improving factual accuracy by 68%.",
                "Crafted a reference-manager-driven citation architecture with summary embeddings, weighted keyword ranking, and auto-generated citation blocks, lowering retrieval latency by 55%.",
                "Applied a multi-agent system (ingestion, retrieval, analysis, generation, compliance) using MCP servers, enabling controllable tool use, traceable outputs, and safe agentic reasoning.",
                "Integrated LLM observability and evals to trace prompts, outputs, and retrieval context, enabling continuous agent quality monitoring and 2.3× faster throughput."
            ]
        },
        {
            title: "Founding AI Software Engineer Intern",
            company: "Somtax Solutions",
            duration: "Mar 2025 – Sep 2025",
            responsibilities: [
                "Created and deployed multimodal AI agents and a citation engine using custom MCP servers and APIs, automating data integration while cutting operational costs by 40%.",
                "Orchestrated a scalable microservices architecture with Django and Docker, applying CI/CD pipelines that reduced deployment time by 40% and improved system reliability by 25% while leading a team of 5 engineers."
            ]
        }
    ];

    return (
        <section id="experience" className="py-24 px-2 sm:px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    Experience
                </h2>
                <div className="relative flex flex-col items-center w-full">
                    <div className="w-full flex flex-col relative">
                        {/* Single vertical dotted line: left on mobile, center on md+ */}
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 -translate-x-0 md:-translate-x-1/2 border-l-2 border-dotted border-primary/40 z-0" />
                        {experiences.map((exp, index) => (
                            <div key={index} className="w-full flex items-start min-h-[80px] relative z-10">
                                {/* Left side (card or empty) for zig-zag on md+, single column on mobile */}
                                {index % 2 === 0 ? (
                                    <div className="hidden md:flex w-1/2 justify-end pr-2 sm:pr-6">
                                        <div className="bg-card rounded-lg p-6 mb-6 shadow-md border border-border w-full max-w-md group glow-card-hover hover:border-primary transition-all">
                                            <div className="flex flex-col gap-2">
                                                <h3 className="text-xl font-semibold text-primary group-hover:scale-105 transition-transform">
                                                    {exp.title}
                                                </h3>
                                                <div className="flex items-center gap-2 text-muted-foreground group-hover:text-primary/80 transition-colors">
                                                    <Building2 className="h-4 w-4" />
                                                    <span>{exp.company}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-muted-foreground group-hover:text-primary/80 transition-colors">
                                                    <Calendar className="h-4 w-4" />
                                                    <span>{exp.duration}</span>
                                                </div>
                                            </div>
                                            <div className="mt-4">
                                                <ul className="list-disc list-inside space-y-2 text-muted-foreground text-left">
                                                    {exp.responsibilities.map((resp, respIndex) => (
                                                        <li key={respIndex} className="pl-2 group-hover:text-foreground transition-colors">{resp}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="hidden md:flex w-1/2" />
                                )}
                                {/* Center: star only (no per-item line) */}
                                <div className="flex flex-col items-center justify-start min-h-full z-20 md:w-auto w-12">
                                    <GlowyStar className="group" />
                                </div>
                                {/* Right side (card or empty) for zig-zag on md+, single column on mobile */}
                                {index % 2 !== 0 ? (
                                    <div className="hidden md:flex w-1/2 justify-start pl-2 sm:pl-6">
                                        <div className="bg-card rounded-lg p-6 mb-6 shadow-md border border-border w-full max-w-md group glow-card-hover hover:border-primary transition-all">
                                            <div className="flex flex-col gap-2">
                                                <h3 className="text-xl font-semibold text-primary group-hover:scale-105 transition-transform">
                                                    {exp.title}
                                                </h3>
                                                <div className="flex items-center gap-2 text-muted-foreground group-hover:text-primary/80 transition-colors">
                                                    <Building2 className="h-4 w-4" />
                                                    <span>{exp.company}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-muted-foreground group-hover:text-primary/80 transition-colors">
                                                    <Calendar className="h-4 w-4" />
                                                    <span>{exp.duration}</span>
                                                </div>
                                            </div>
                                            <div className="mt-4">
                                                <ul className="list-disc list-inside space-y-2 text-muted-foreground text-left">
                                                    {exp.responsibilities.map((resp, respIndex) => (
                                                        <li key={respIndex} className="pl-2 group-hover:text-foreground transition-colors">{resp}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="hidden md:flex w-1/2" />
                                )}
                                {/* Mobile: always show card full width */}
                                <div className="flex md:hidden flex-1">
                                    <div className="bg-card rounded-lg p-6 mb-6 shadow-md border border-border w-full group glow-card-hover hover:border-primary transition-all">
                                        <div className="flex flex-col gap-2">
                                            <h3 className="text-xl font-semibold text-primary group-hover:scale-105 transition-transform">
                                                {exp.title}
                                            </h3>
                                            <div className="flex items-center gap-2 text-muted-foreground group-hover:text-primary/80 transition-colors">
                                                <Building2 className="h-4 w-4" />
                                                <span>{exp.company}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-muted-foreground group-hover:text-primary/80 transition-colors">
                                                <Calendar className="h-4 w-4" />
                                                <span>{exp.duration}</span>
                                            </div>
                                        </div>
                                        <div className="mt-4">
                                            <ul className="list-disc list-inside space-y-2 text-muted-foreground text-left">
                                                {exp.responsibilities.map((resp, respIndex) => (
                                                    <li key={respIndex} className="pl-2 group-hover:text-foreground transition-colors">{resp}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
