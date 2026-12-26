import { Award ,StarIcon,TrophyIcon } from "lucide-react";

export const AchievementsSection = () => {
    const achievements = [
        {
            icon: <TrophyIcon className="w-20 h-8 text-primary" />,
            title: "Google Dev Hackathon — 2nd Place",
            description: "Developed a real-time coupon trading platform with secure peer-to-peer exchange."
        },
        {
            icon: <Award className="w-20 h-8 text-primary" />,
            title: "Databricks Hackathon — Runner-Up",
            description: "Built a wildfire risk prediction platform using Apache Spark, Delta Lake, and Uber H3 indexing."
        },
        {
            icon: <StarIcon className="w-20 h-8 text-primary" />,
            title: "GenE-Summit AI Ideathon — Finalist",
            description: "Selected among the top teams designing a scalable AI-driven solution for financial investments."
        },
        {
            icon: <Award className="w-20 h-8 text-primary" />,
            title: "Razorpay Buildon — Top 500",
            description: "Built an autonomous 3-way financial reconciliation controller closing bank and ERP settlement loops with 94.2% precision."
        },
        {
            icon: <StarIcon className="w-20 h-8 text-primary" />,
            title: "OpenAI Thinkerers Hackathon",
            description: "Built a Chrome extension that balances YouTube entertainment with educational content."
        }
    ];

    return (
        <section id="achievements" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-7xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    Achievements
                </h2>

                <div className="flex flex-wrap justify-center gap-8 w-full">
                    {achievements.map((achievement, index) => (
                        <div
                            key={index}
                            className="group relative bg-card rounded-lg p-6 w-full md:w-[calc(33.333%-1.5rem)] border border-border glow-card-hover"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 to-primary rounded-t-lg transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                            <div className="flex flex-col items-center text-center gap-4">
                                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                    {achievement.icon}
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-xl font-semibold text-primary">
                                        {achievement.title}
                                    </h3>
                                    <p className="text-muted-foreground">
                                        {achievement.description}
                                    </p>
                                </div>
                            </div>
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary/50 rounded-b-lg transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
