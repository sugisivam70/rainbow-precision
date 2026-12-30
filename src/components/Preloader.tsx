"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadyShown = sessionStorage.getItem("rp_redesign_curtain");
    if (prefersReduced || alreadyShown) {
      setVisible(false);
      return;
    }

    const fadeTimer = setTimeout(() => setFading(true), 620);
    const hideTimer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("rp_redesign_curtain", "1");
    }, 1050);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#101C35] bg-blueprint-dark transition-all duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative flex flex-col items-center gap-5 px-6">
        <img
          src="/images/logo/rainbow-precision-logo-dark.webp"
          alt="Rainbow Precision — Aerospace Machine Components"
          className="h-14 sm:h-16 w-auto object-contain"
        />
        <div className="w-56 h-[2px] bg-[#B7C1CF]/20 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#3869E8] to-[#F07835] animate-[curtainBar_0.6s_ease-out_forwards]" />
        </div>
        <span className="font-mono text-[10px] tracking-[0.26em] text-[#B7C1CF] uppercase">
          PRECISION ENGINEERED · BENGALURU
        </span>
      </div>
      <style jsx>{`
        @keyframes curtainBar {
          from { width: 8%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}
