"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { INDUSTRIES } from "@/data/company";
import { PageHeader } from "@/components/PageHeader";
import { ImageSlot } from "@/components/ImageSlot";
import { RevealSection } from "@/components/RevealSection";
import { QuoteCtaBanner } from "@/components/QuoteCtaBanner";

export function IndustriesClient() {
  return (
    <>
      <PageHeader
        eyebrow="6 Core Industry Sectors"
        breadcrumb="Industries"
        titleLines={["SIX INDUSTRIES.", "PRECISION AT SCALE."]}
        description="Rainbow Precision delivers drawing-compliant CNC machined components across Aerospace, Automobile, Automation, Defence, Electronics, and Hydraulics."
        slotId="ind-aerospace"
      />

      {/* Sticky Sector Index Bar */}
      <div className="sticky top-[74px] z-30 bg-white/95 backdrop-blur-md border-b border-[#101C35]/10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {INDUSTRIES.map((ind, idx) => (
            <a
              key={ind.id}
              href={`#${ind.id}`}
              className="shrink-0 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold border border-[#101C35]/15 bg-[#F7F8FA] hover:bg-[#101C35] text-[#101C35] hover:text-white transition-colors"
            >
              <span className="font-mono text-[#F07835]">0{idx + 1}</span>
              <span>{ind.title}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Distinct Editorial Layout for Each Industry */}
      <div>
        {INDUSTRIES.map((ind, idx) => {
          const isDark = idx % 2 === 0;
          const reverse = idx % 2 === 1;

          return (
            <section
              id={ind.id}
              key={ind.id}
              className={`py-24 scroll-mt-28 border-b ${
                isDark
                  ? "bg-[#101C35] text-white border-[#B7C1CF]/15 bg-blueprint-dark"
                  : "bg-white text-[#101C35] border-[#101C35]/10"
              }`}
            >
              <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
                    <ImageSlot
                      slotId={ind.slotId}
                      aspectClass="aspect-[16/10]"
                      theme={isDark ? "dark" : "light"}
                      parallax
                    />
                  </div>

                  <RevealSection
                    className={`lg:col-span-6 space-y-6 ${reverse ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <div className="flex items-center justify-between border-b border-current/15 pb-3">
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F07835]">
                        SECTOR 0{idx + 1} · {ind.title}
                      </span>
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider ${
                          isDark ? "text-[#B7C1CF]" : "text-[#244D85]"
                        }`}
                      >
                        {ind.accent}
                      </span>
                    </div>

                    <h2
                      className={`text-3xl sm:text-4xl font-extrabold ${
                        isDark ? "text-white" : "text-[#101C35]"
                      }`}
                    >
                      {ind.subtitle}
                    </h2>
                    <p
                      className={`text-base leading-relaxed ${
                        isDark ? "text-[#B7C1CF]" : "text-[#526071]"
                      }`}
                    >
                      {ind.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                      <div
                        className={`p-5 border ${
                          isDark
                            ? "border-[#B7C1CF]/20 bg-[#172E52]/50"
                            : "border-[#101C35]/10 bg-[#F7F8FA]"
                        }`}
                      >
                        <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#F07835] mb-3">
                          Applications
                        </h3>
                        <ul className="space-y-2 text-xs leading-relaxed">
                          {ind.applications.map((app) => (
                            <li key={app} className="flex items-start gap-2">
                              <span className="h-1.5 w-1.5 bg-[#3869E8] mt-1.5 shrink-0" />
                              <span>{app}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className={`p-5 border ${
                          isDark
                            ? "border-[#B7C1CF]/20 bg-[#172E52]/50"
                            : "border-[#101C35]/10 bg-[#F7F8FA]"
                        }`}
                      >
                        <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#3869E8] mb-3">
                          Machining Capabilities
                        </h3>
                        <ul className="space-y-2 text-xs leading-relaxed">
                          {ind.capabilities.map((cap) => (
                            <li key={cap} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#F07835] mt-0.5 shrink-0" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Link
                      href="/contact/"
                      className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#F07835] hover:underline pt-1"
                    >
                      <span>Discuss {ind.title} Drawing Requirements</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </RevealSection>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <QuoteCtaBanner />
    </>
  );
}
