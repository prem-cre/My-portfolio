import Timeline from "./Timeline.jsx";
import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <Timeline
      id="education"
      kicker="Two Degrees, One Sleep Schedule"
      title="Where I've Leveled Up."
      subtitle="Doing both at the same time. Yes, on purpose."
      footer="CLASS BY DAY. SHIPPING BY NIGHT."
      items={education}
    />
  );
}
