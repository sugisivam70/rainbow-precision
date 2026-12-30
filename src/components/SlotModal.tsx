"use client";

import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageSlot } from "./ImageSlot";

export interface SlotModalItem {
  slotId: string;
  title: string;
  subtitle?: string;
  badge?: string;
}

export function SlotModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: {
  items: SlotModalItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === "ArrowLeft") onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#101C35]/92 backdrop-blur-md p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full bg-[#101C35] border border-[#B7C1CF]/25 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#B7C1CF]/15">
          <div className="min-w-0 pr-4">
            {current.badge && (
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F07835] block mb-0.5">
                {current.badge}
              </span>
            )}
            <h3 className="text-base sm:text-lg font-bold text-white truncate">{current.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="p-2 text-[#B7C1CF] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-[#0b1426]">
          <ImageSlot
            slotId={current.slotId}
            aspectClass="aspect-[16/9]"
            theme="dark"
            clipReveal={false}
            labelOverride={current.title}
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous visual"
                className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#101C35]/85 hover:bg-[#F07835] text-white flex items-center justify-center border border-[#B7C1CF]/25 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next visual"
                className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#101C35]/85 hover:bg-[#F07835] text-white flex items-center justify-center border border-[#B7C1CF]/25 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {current.subtitle && (
          <div className="px-6 py-4 bg-[#172E52] border-t border-[#B7C1CF]/15 flex items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#B7C1CF]">{current.subtitle}</p>
            <span className="font-mono text-xs text-[#B7C1CF] shrink-0">
              {activeIndex + 1} / {items.length}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
