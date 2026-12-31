"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMAGE_SLOTS } from "@/data/imageSlots";

gsap.registerPlugin(ScrollTrigger);

export function ImageSlot({
  slotId,
  className = "",
  aspectClass = "aspect-[4/3]",
  theme = "dark",
  parallax = false,
  clipReveal = true,
  eager = false,
  labelOverride,
}: {
  slotId: string;
  className?: string;
  aspectClass?: string;
  theme?: "dark" | "light";
  parallax?: boolean;
  clipReveal?: boolean;
  eager?: boolean;
  labelOverride?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const slot = IMAGE_SLOTS[slotId];

  useEffect(() => {
    const frame = frameRef.current;
    const inner = innerRef.current;
    if (!frame) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (clipReveal) {
        gsap.from(frame, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.95,
          ease: "power3.out",
          clearProps: "clip-path",
          scrollTrigger: {
            trigger: frame,
            start: "top 88%",
            once: true,
          },
        });
      }

      if (parallax && inner && window.innerWidth >= 768) {
        gsap.fromTo(
          inner,
          { yPercent: -5, scale: 1.06 },
          {
            yPercent: 5,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, frameRef);

    return () => ctx.revert();
  }, [clipReveal, parallax]);

  const title = labelOverride || slot?.title || "Visual Slot";
  const spec = slot?.spec || "Reserved Visual Frame";
  const aspect = slot?.aspect || "16:9";
  const isReady = Boolean(slot?.ready && slot?.src);

  const isDark = theme === "dark";

  return (
    <div
      ref={frameRef}
      data-slot-id={slotId}
      className={`relative overflow-hidden border ${
        isDark
          ? "bg-[#101C35] border-[#B7C1CF]/20 text-white"
          : "bg-[#172E52] border-[#101C35]/15 text-white"
      } ${aspectClass} ${className}`}
    >
      {isReady ? (
        <div ref={innerRef} className="relative h-full w-full">
          <img
            src={slot.src}
            alt={title}
            loading={eager ? "eager" : "lazy"}
            className="h-full w-full object-cover"
          />
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 bg-[#101C35]/78 backdrop-blur-sm border border-[#B7C1CF]/20 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#B7C1CF]">
            Illustrative Visual
          </span>
        </div>
      ) : (
        <div
          ref={innerRef}
          aria-label={`${title} — image slot reserved`}
          className="relative h-full w-full bg-blueprint-dark flex flex-col justify-between p-5 sm:p-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(56,105,232,0.18),transparent_55%),radial-gradient(circle_at_20%_80%,rgba(240,120,53,0.10),transparent_50%)]"
          />
          <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-[#3869E8]/70" />
          <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t border-r border-[#3869E8]/70" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#F07835]/70" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#F07835]/70" />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B7C1CF] px-2.5 py-1 border border-[#B7C1CF]/20 bg-[#101C35]/70">
              {slotId.toUpperCase()}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F07835]">
              {aspect} · VISUAL SLOT
            </span>
          </div>

          <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center py-4">
            <div className="h-10 w-10 border border-[#3869E8]/40 flex items-center justify-center mb-3">
              <div className="h-2 w-2 bg-[#F07835]" />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-white/90 max-w-[28ch]">{title}</p>
            <p className="mt-1 font-mono text-[10px] text-[#B7C1CF]/75 max-w-[36ch] leading-relaxed">
              {spec}
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-[#B7C1CF]/70">
            <span>IMAGE PLACEHOLDER · QUOTA PENDING</span>
            <span>ILLUSTRATIVE</span>
          </div>
        </div>
      )}
    </div>
  );
}
