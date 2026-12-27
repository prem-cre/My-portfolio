import { useEffect, useRef } from "react";
import { play } from "ascii-magic-art/runtime/player.js";

const loaders = {
  "harbour-neon-skyline": () => import("ascii-magic-art/pieces/harbour-neon-skyline.js"),
  "sea-link-night": () => import("ascii-magic-art/pieces/sea-link-night.js"),
  "summit-cloud-sea": () => import("ascii-magic-art/pieces/summit-cloud-sea.js"),
  "laptop-typing-cat": () => import("ascii-magic-art/pieces/laptop-typing-cat.js"),
  "neural-forward-pass": () => import("ascii-magic-art/pieces/neural-forward-pass.js"),
  "network-topology": () => import("ascii-magic-art/pieces/network-topology.js"),
  "spinning-coin": () => import("ascii-magic-art/pieces/spinning-coin.js"),
  "rocket-launch": () => import("ascii-magic-art/pieces/rocket-launch.js"),
  "synthwave-grid": () => import("ascii-magic-art/pieces/synthwave-grid.js"),
};

// Plays an animated ASCII scene. Decorative, so hidden from screen readers.
export default function AsciiPiece({ name, className = "", style }) {
  const ref = useRef(null);

  useEffect(() => {
    let stop;
    let cancelled = false;
    loaders[name]().then((piece) => {
      if (!cancelled && ref.current) stop = play(ref.current, piece);
    });
    return () => {
      cancelled = true;
      if (typeof stop === "function") stop();
    };
  }, [name]);

  return (
    <pre
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{ lineHeight: 1, fontFamily: "Menlo, Consolas, monospace", margin: 0, ...style }}
    />
  );
}
