import { useEffect, useRef, useState } from "react";
import { play } from "ascii-magic-art/runtime/player.js";
import { api } from "@/lib/utils";
import { profile } from "@/data/portfolio";
import * as leetcode from "./ascii/leetcode-heatmap.js";
import * as github from "./ascii/github-heatmap.js";

const sources = {
  leetcode: { label: "LeetCode", link: profile.leetcode, meta: leetcode.meta, create: leetcode.createLeetCodeHeatmap },
  github: { label: "GitHub", link: profile.github, meta: github.meta, create: github.createGitHubHeatmap },
};

export default function ActivityHeatmap({ source }) {
  const { label, link, meta, create } = sources[source];
  const ref = useRef(null);
  const [stats, setStats] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(api(source), { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.status))))
      .then(setStats)
      .catch((error) => error.name !== "AbortError" && setFailed(true));
    return () => controller.abort();
  }, [source]);

  useEffect(() => {
    if (!stats || !ref.current) return;
    return play(ref.current, { meta, default: () => create(stats) }, { look: { look: "squares", gamma: 0.55 } });
  }, [stats, meta, create]);

  return (
    <div className="w-full min-w-0 p-2 text-sm">
      {stats ? (
        <div className="overflow-x-auto">
          <pre
            ref={ref}
            role="img"
            aria-label={`${label} activity over the last year`}
            className="block w-full overflow-hidden"
            style={{
              fontSize: "clamp(9px, 2vw, 19px)",
              lineHeight: 1.2,
              fontFamily: "Menlo, Consolas, monospace",
              margin: 0,
            }}
          />
        </div>
      ) : (
        <p className="py-6 text-neutral-400">
          {failed ? `${label} is being shy right now. See it live on my profile.` : `Loading ${label} activity...`}
        </p>
      )}
      <a href={link} target="_blank" rel="noopener noreferrer" className="block text-right text-white hover:underline">
        Visit {label} profile ↗
      </a>
    </div>
  );
}
