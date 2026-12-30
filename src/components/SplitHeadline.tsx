"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SplitHeadline({
  lines,
  accentLineIndex,
  className = "",
  as = "h1",
  triggerOnScroll = false,
}: {
  lines: string[];
  accentLineIndex?: number;
  className?: string;
  as?: "h1" | "h2";
  triggerOnScroll?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const chars = el.querySelectorAll(".split-char");
    if (!chars.length) return;

    const ctx = gsap.context(() => {
      gsap.from(chars, {
        yPercent: 110,
        opacity: 0,
        duration: 0.68,
        stagger: 0.016,
        ease: "power3.out",
        clearProps: "transform,opacity",
        ...(triggerOnScroll
          ? {
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          : {}),
      });
    }, ref);

    return () => ctx.revert();
  }, [triggerOnScroll]);

  const Tag = as;
  const fullText = lines.join(" ");

  return (
    <Tag ref={ref} aria-label={fullText} className={className}>
      {lines.map((line, lineIdx) => (
        <span
          key={lineIdx}
          aria-hidden="true"
          className={`block ${accentLineIndex === lineIdx ? "text-[#F07835]" : ""}`}
        >
          {line.split(" ").map((word, wIdx, arr) => (
            <span key={wIdx} className="inline-block whitespace-nowrap">
              {word.split("").map((ch, cIdx) => (
                <span
                  key={cIdx}
                  className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
                >
                  <span className="split-char inline-block">{ch}</span>
                </span>
              ))}
              {wIdx < arr.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
