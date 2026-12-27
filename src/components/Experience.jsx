import Timeline from "./Timeline.jsx";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <Timeline
      id="experience"
      kicker="The Journey So Far"
      title="Where I've Shipped."
      subtitle="5 teams, 2 founding seats. Tap any of them for the receipts."
      footer="STILL SHIPPING. YOUR TEAM COULD BE NEXT."
      items={experiences}
    />
  );
}
