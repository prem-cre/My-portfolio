import { useEffect, useState } from "react";
import AsciiPiece from "./ascii/AsciiPiece.jsx";

const scenes = ["harbour-neon-skyline", "sea-link-night", "summit-cloud-sea"];

export default function AsciiArtSequence() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setActive((i) => (i + 1) % scenes.length), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full flex justify-center items-center overflow-hidden">
      {scenes.map((name, i) => (
        <div key={name} className={i === active ? "w-fit max-w-full bg-black" : "hidden"}>
          <AsciiPiece
            name={name}
            className="block w-fit max-w-full overflow-hidden"
            style={{ fontSize: "clamp(3px, 0.7vw, 6px)" }}
          />
        </div>
      ))}
    </div>
  );
}
