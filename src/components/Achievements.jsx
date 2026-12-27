import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AiFillOpenAI } from "react-icons/ai";
import { FaMountain } from "react-icons/fa";
import { SiCodechef, SiDatabricks, SiGoogle, SiRazorpay } from "react-icons/si";
import { achievements } from "@/data/portfolio";

const icons = {
  google: SiGoogle,
  databricks: SiDatabricks,
  razorpay: SiRazorpay,
  openai: AiFillOpenAI,
  codechef: SiCodechef,
  summit: FaMountain,
};
const angles = ["-2deg", "2deg", "2deg", "-2deg", "-2deg", "2deg"];

export default function Achievements() {
  const [active, setActive] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [offsets, setOffsets] = useState([]);
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const slots = useRef([]);

  // Distance from each card's slot to the shared stacked position
  useLayoutEffect(() => {
    const grid = gridRef.current;
    const measure = () =>
      setOffsets(
        slots.current.map((slot) => ({
          x: grid.offsetWidth / 2 - (slot.offsetLeft + slot.offsetWidth / 2),
          y: 150 - (slot.offsetTop + slot.offsetHeight / 2),
        })),
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  // Deal the cards out once the section reaches mid-screen
  useEffect(() => {
    const update = () =>
      setIsOpen(sectionRef.current.getBoundingClientRect().top <= window.innerHeight * 0.5);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="w-full overflow-hidden px-3 py-12 text-neutral-900 sm:px-6 sm:py-16 lg:px-12"
    >
      <div className="mb-8 text-center sm:mb-12">
        <p className="mb-2 text-xs tracking-[0.2em] text-neutral-500">HACKATHONS & BRAGGING RIGHTS</p>
        <h2 className="text-2xl font-semibold sm:text-4xl lg:text-5xl">
          Certified <span className="text-neutral-400">Ws.</span>
        </h2>
      </div>

      <div
        ref={gridRef}
        className={`achievement-grid relative grid grid-cols-2 gap-x-4 gap-y-8 px-1 py-3 sm:gap-x-8 sm:gap-y-12 sm:px-4 ${isOpen ? "is-open" : ""}`}
      >
        {achievements.map((item, i) => {
          const Icon = icons[item.icon];
          const shown = active === i;
          const offset = offsets[i] || { x: 0, y: 0 };
          return (
            <div
              key={item.title}
              ref={(el) => {
                slots.current[i] = el;
              }}
              className="achievement-float min-w-0"
              style={{ "--float-delay": `${1.1 + i * 0.275}s` }}
            >
              <article
                onClick={() => setActive(shown ? null : i)}
                style={{
                  "--card-tilt": angles[i % angles.length],
                  "--stack-x": `${offset.x}px`,
                  "--stack-y": `${offset.y}px`,
                  "--stack-tilt": i % 2 ? "3deg" : "-3deg",
                  "--open-delay": `${i * 110}ms`,
                  "--close-delay": `${(achievements.length - 1 - i) * 80}ms`,
                }}
                className="achievement-card group relative h-[235px] rounded-xl border border-neutral-100 bg-white p-3 text-left shadow-[3px_5px_12px_rgba(60,45,25,0.18)] sm:h-[230px] sm:p-6"
              >
                {/* Pushpin */}
                <div className="absolute -top-3 left-1/2 z-30 -translate-x-1/2" aria-hidden="true">
                  <div className="relative h-5 w-5 rounded-full border border-[#8b2922] bg-[#b94b3e] shadow-[1px_3px_4px_rgba(0,0,0,0.3)]">
                    <div className="absolute left-[4px] top-[3px] h-1.5 w-1.5 rounded-full bg-white/60" />
                  </div>
                  <div className="mx-auto h-2 w-[2px] bg-[#777064]" />
                </div>

                <div className="flex h-full flex-col">
                  <div className="flex items-center gap-2 pt-2 sm:gap-3 sm:pt-0">
                    <Icon className="h-6 w-6 shrink-0 text-neutral-800 sm:h-8 sm:w-8" />
                    <h3 className="min-w-0 text-xs font-semibold leading-tight text-[#39352d] sm:text-base lg:text-lg">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[11px] leading-[1.1rem] text-[#5f5848] sm:mt-4 sm:text-sm sm:leading-5">
                    {item.description}
                  </p>
                </div>

                {/* Stat side, on hover or tap */}
                <div
                  className={`absolute inset-0 z-20 flex flex-col items-center justify-center rounded-xl bg-black p-3 text-center text-white transition-opacity duration-300 ${
                    shown ? "opacity-100" : "pointer-events-none opacity-0"
                  } sm:group-hover:pointer-events-auto sm:group-hover:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100`}
                >
                  <span className="viga-font text-2xl text-[#a3e635] sm:text-5xl">{item.stat}</span>
                  <span className="mt-2 text-xs text-white/70 sm:text-sm">{item.statLabel}</span>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-white underline-offset-4 hover:underline"
                    >
                      View proof ↗
                    </a>
                  )}
                </div>
              </article>
            </div>
          );
        })}
      </div>

      <style>{`
        .achievement-card {
          transform: translate3d(var(--stack-x), var(--stack-y), 0) scale(0.72) rotate(var(--stack-tilt));
          transition: transform 675ms cubic-bezier(0.22, 1, 0.36, 1) var(--close-delay);
        }
        .is-open .achievement-card {
          transform: rotate(var(--card-tilt));
          transition-delay: var(--open-delay);
        }
        .is-open .achievement-float {
          animation: achievementFloat 2s ease-in-out var(--float-delay) infinite;
        }
        @keyframes achievementFloat {
          50% { transform: translateY(-6px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .achievement-card, .achievement-float { animation: none !important; transition: none !important; }
        }
      `}</style>
    </section>
  );
}
