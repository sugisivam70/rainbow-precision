"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/company";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    if (window.__rpLenis) {
      window.__rpLenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const whatsappUrl = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    "Hello Rainbow Precision, I would like to submit a CNC machining enquiry."
  )}`;

  return (
    <div className="fixed bottom-16 right-5 z-40 flex flex-col items-end gap-3">
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="h-11 w-11 rounded-full bg-[#101C35] text-white border border-[#B7C1CF]/25 shadow-lg hover:bg-[#172E52] hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1fb857] text-white pl-3.5 pr-4 py-3 shadow-[0_10px_28px_-6px_rgba(37,211,102,0.55)] transition-all duration-200 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="text-xs font-bold tracking-wide hidden sm:inline">WhatsApp RFQ</span>
      </a>
    </div>
  );
}
