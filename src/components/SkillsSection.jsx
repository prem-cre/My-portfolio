import { Code2, Cloud, Server, Terminal, Layers } from "lucide-react";

export const SkillsSection = () => {
    const skillCategories = [
        {
            title: "Programming",
            icon: <Code2 className="h-6 w-6" />,
            skills: ["Python", "Java", "JavaScript (ES6+)", "OOP", "DSA", "System Design"]
        },
        {
            title: "Full-Stack Engineering",
            icon: <Layers className="h-6 w-6" />,
            skills: ["Django", "FastAPI", "API Architecture", "Auth (JWT/OAuth)", "Tailwind CSS", "Vue.js", "WebSockets/RTC"]
        },
        {
            title: "AI/ML & LLM Systems",
            icon: <Terminal className="h-6 w-6" />,
            skills: ["LangGraph", "RAG", "GraphRAG", "Multi-Agent Systems", "MCP", "Prompt Engineering", "PyTorch", "Scikit-learn"]
        },
        {
            title: "Data & Infrastructure",
            icon: <Server className="h-6 w-6" />,
            skills: ["PostgreSQL", "MongoDB", "Redis", "Data Modeling", "Query Optimization", "Caching"]
        },
        {
            title: "DevOps & Systems",
            icon: <Cloud className="h-6 w-6" />,
            skills: ["Docker", "Kubernetes", "Helm", "CI/CD", "Jenkins", "Git", "Microservices", "Containerized Deployments"]
        }
    ];

    return (
        <section id="skills" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    Skills & Technologies
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category, index) => (
                        <div
                            key={index}
                            className="bg-card rounded-lg p-6 hover:shadow-xl transition-all duration-300 border border-border group hover:border-primary glow-card-hover"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="text-primary p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                    {category.icon}
                                </div>
                                <h3 className="text-lg font-semibold text-primary">
                                    {category.title}
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, skillIndex) => (
                                    <span
                                        key={skillIndex}
                                        className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
