import React, { useEffect, useState } from "react";
import AsciiPiece from "./ascii/AsciiPiece.jsx";
import "./Preloader.css";

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const nextProgress = Math.min(
        100,
        Math.floor((elapsed / duration) * 100),
      );

      setProgress(nextProgress);
    }, 100);

    const timeout = setTimeout(() => {
      clearInterval(interval);
      setProgress(100);

      setTimeout(() => {
        onComplete?.();
      }, 150);
    }, duration);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  const blocks = Math.round(progress / 10);

  return (
    <div className="avatar-container">
      <AsciiPiece name="laptop-typing-cat" className="avatar" style={{ fontSize: "clamp(5px, 1.5vw, 9px)" }} />

      <div className="portfolio-terminal">
        <div className="terminal-title">PORTFOLIO LOADING</div>
        <div className="terminal-command">~/prem $ npm run hire-me</div>

        <div className="terminal-progress">
          Loading [{"█".repeat(blocks)}
          {"░".repeat(10 - blocks)}] {progress}%
        </div>

        <div className="terminal-status">
          {progress === 100 ? "Ready. Let's cook ✓" : "Waking up the agents..."}
        </div>
      </div>
    </div>
  );
}
