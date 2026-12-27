import { Highlighter } from "./ui/highlighter";
import { LineShadowText } from "./ui/line-shadow-text";

const text = "sm:text-sm md:text-lg lg:text-lg pt-2";

export default function About() {
  return (
    <section id="about" className="p-2 text-left flex flex-col gap-1">
      <h2 className="sm:text-lg md:text-xl lg:text-xl font-semibold viga-font p-4">
        <Highlighter action="underline" color="#36454F">Founder</Highlighter>{" "}
        <LineShadowText>Mode</LineShadowText>
      </h2>

      <p className="-mt-3 font-semibold sm:text-sm md:text-sm lg:text-base">
        I don't do AI demos. I do{" "}
        <Highlighter action="underline" color="#84cc16">AI that survives production</Highlighter>.
      </p>

      <p className={text}>
        Right now I'm building{" "}
        <Highlighter action="highlight" color="#d9f99d">agents that research stocks at Kalpi</Highlighter>{" "}
        (backed by Rainmatter, by Zerodha) and shipping AI automation at Julley. Before that, I took{" "}
        <Highlighter action="box" color="#94A3B8">2 founding seats</Highlighter>, led a team of 5
        engineers, and built AI that helps memory-impaired people recognise faces.
      </p>

      <p className={text}>
        The receipts:{" "}
        <Highlighter action="highlight" color="#E2E8F0">72% fewer hallucinations</Highlighter> in
        legal AI, <Highlighter action="underline" color="#64748B">80% less manual task creation</Highlighter>,{" "}
        <Highlighter action="circle" color="#a3e635">40% lower costs</Highlighter>, and 55% lower
        retrieval latency. Agents, RAG, MCP, evals: I build the whole loop, not just the prompt.
      </p>

      <p className={text}>
        I'm also doing{" "}
        <Highlighter action="box" color="#94A3B8">two degrees at once</Highlighter>, Computer Science
        at VIIT and Data Science & AI at IIT Madras, with hackathons as a personality trait. I treat
        your roadmap like it's my own startup:{" "}
        <Highlighter action="underline" color="#84cc16">find the real problem, ship, measure, repeat</Highlighter>.
      </p>
    </section>
  );
}
