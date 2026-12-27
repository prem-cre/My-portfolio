import React, { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { experiences } from "@/data/portfolio";

function ExperienceCard({ experience, isOpen, onToggle, index }) {
  const [visible, setVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    if (cardRef.current) observer.observe(cardRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      className={`relative pl-6 transition-all duration-700 ease-out sm:pl-8 lg:pl-10 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Timeline dot */}
      <span className="absolute left-[3px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-gray-500 bg-white transition-transform duration-500 sm:h-3 sm:w-3 lg:top-2" />

      <div className="border-b border-gray-200 pb-2.5 sm:pb-3 lg:pb-4">
        {/* Experience heading */}
        <button
          onClick={onToggle}
          aria-expanded={isOpen}
          className="group flex w-full items-start justify-between gap-2 text-left sm:gap-2.5"
        >
          <div className="min-w-0 flex-1">
            <span className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-gray-500 sm:mb-1.5 sm:text-[11px] sm:tracking-[0.18em] lg:text-[12px] lg:tracking-[0.2em]">
              {experience.type}
            </span>

            <h3 className="text-xs font-semibold leading-snug text-gray-900 transition-colors duration-300 group-hover:text-gray-600 sm:text-sm lg:text-lg">
              {experience.role}
            </h3>

            <p className="mt-0.5 text-[12px] text-gray-600 sm:text-[12.5px] lg:text-xs">
              {experience.company}
            </p>
          </div>

          {/* Duration and arrow */}
          <div className="flex shrink-0 items-start gap-1 sm:gap-1.5 lg:gap-2">
            <span className="pt-1 text-right text-[10px] leading-relaxed text-gray-500 sm:text-[12px] lg:text-[12.5px]">
              {experience.period}
            </span>

            <span className="flex h-5 w-5 items-center justify-center rounded-full transition-colors duration-300 group-hover:bg-gray-100 sm:h-6 sm:w-6">
              <ChevronDown
                size={13}
                className={`text-gray-500 transition-transform duration-500 sm:h-3.5 sm:w-3.5 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </span>
          </div>
        </button>

        {/* Expandable content */}
        <div
          className={`grid transition-all duration-500 ease-in-out ${
            isOpen
              ? "mt-2 grid-rows-[1fr] opacity-100 sm:mt-2.5"
              : "mt-0 grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div
              className={`space-y-1.5 transition-transform duration-500 sm:space-y-2 ${
                isOpen ? "translate-y-0" : "-translate-y-2"
              }`}
            >
              {/* Description */}
              <p className="max-w-2xl text-[12px] leading-4 text-gray-600 sm:text-[12.5px] sm:leading-5 lg:text-xs">
                {experience.description}
              </p>

              {/* Highlights */}
              <ul className="space-y-1 sm:space-y-1.5">
                {experience.highlights.map((item, index) => (
                  <li
                    key={index}
                    className="flex gap-2 text-[12px] leading-relaxed text-gray-700 sm:gap-2.5 sm:text-[12.5px] lg:text-xs"
                  >
                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gray-400 sm:h-1.5 sm:w-1.5" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1 pt-0.5 sm:gap-1.5">
                {experience.technologies.map((tech, index) => (
                  <span
                    key={tech}
                    style={{ transitionDelay: `${index * 50}ms` }}
                    className="rounded-full border border-gray-200 px-1.5 py-0.5 text-[10px] text-gray-600 transition-all duration-300 hover:-translate-y-1 hover:border-gray-400 hover:bg-gray-50 sm:px-2 sm:py-0.5 sm:text-[11px] lg:text-[12px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Experience() {
  const [openId, setOpenId] = useState(experiences[0].id);

  return (
    <section
      id="experience"
      className="w-full bg-white px-[3%] pt-2.5 pb-5 text-left sm:px-[4%] sm:pt-2.5 sm:pb-5 lg:px-[8%] lg:pt-5 lg:pb-10"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section heading */}
        <div className="mb-4 animate-[fadeInUp_0.8s_ease-out_both] sm:mb-5 lg:mb-6">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500 sm:mb-1.5 sm:text-[11px] lg:text-[12px] lg:tracking-[0.25em]">
            The Journey So Far
          </p>

          <h2 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl lg:text-3xl">
            Where I've Shipped.
          </h2>

          <p className="mt-1 max-w-lg text-[12.5px] leading-4 text-gray-500 sm:mt-1.5 sm:text-xs sm:leading-5">
            5 teams, 2 founding seats, 2 degrees. Tap any of them for the receipts.
          </p>
        </div>

        {/* Experience timeline */}
        <div className="relative space-y-2.5 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-gray-200 sm:space-y-3 sm:before:left-[8px]">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              index={index}
              isOpen={openId === experience.id}
              onToggle={() =>
                setOpenId(openId === experience.id ? null : experience.id)
              }
            />
          ))}
        </div>

        {/* Footer */}
        <p className="mt-3 pl-6 text-[10px] tracking-wide text-gray-400 sm:mt-4 sm:pl-8 sm:text-[11px] lg:text-[12px]">
          STILL SHIPPING. YOUR TEAM COULD BE NEXT.
        </p>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }



        @media (prefers-reduced-motion: reduce) {
          #experience *,
          #experience *::before {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}
