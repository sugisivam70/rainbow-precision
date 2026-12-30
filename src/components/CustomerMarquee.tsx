"use client";

import { CUSTOMERS } from "@/data/company";

export function CustomerMarquee() {
  const doubled = [...CUSTOMERS, ...CUSTOMERS];

  return (
    <div className="relative overflow-hidden border-y border-[#101C35]/10 bg-white py-5 select-none">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />
      <div className="animate-marquee gap-6 items-center">
        {doubled.map((c, idx) => (
          <div
            key={`${c.name}-${idx}`}
            className="w-60 shrink-0 border border-[#101C35]/10 bg-[#F7F8FA] px-5 py-4 flex items-center gap-4"
          >
            <div
              className={`h-12 w-20 shrink-0 flex items-center justify-center p-1.5 ${
                c.darkBg ? "bg-[#101C35]" : "bg-white"
              }`}
            >
              <img
                src={c.logo}
                alt={c.name}
                loading="lazy"
                className="max-h-9 max-w-full w-auto object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#101C35] leading-snug truncate">{c.name}</p>
              {c.region && <p className="font-mono text-[10px] text-[#526071] mt-0.5 truncate">{c.region}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
