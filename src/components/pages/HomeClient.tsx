"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, CheckCircle2, Expand } from "lucide-react";
import {
  COMPONENTS,
  INDUSTRIES,
  MACHINE_MODELS_SUMMARY,
  MANUFACTURING_PROCESSES,
  STATS,
} from "@/data/company";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { MagneticButton } from "@/components/MagneticButton";
import { RevealSection } from "@/components/RevealSection";
import { SplitHeadline } from "@/components/SplitHeadline";
import { ImageSlot } from "@/components/ImageSlot";
import { CustomerMarquee } from "@/components/CustomerMarquee";
import { QuoteCtaBanner } from "@/components/QuoteCtaBanner";
import { SlotModal, SlotModalItem } from "@/components/SlotModal";

gsap.registerPlugin(ScrollTrigger);

export function HomeClient() {
  const heroRef = useRef<HTMLElement>(null);
  const hSectionRef = useRef<HTMLDivElement>(null);
  const hTrackRef = useRef<HTMLDivElement>(null);

  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const [modalIdx, setModalIdx] = useState<number | null>(null);

  const featuredComponents = COMPONENTS.slice(0, 4);
  const modalItems: SlotModalItem[] = featuredComponents.map((c) => ({
    slotId: c.slotId,
    title: c.title,
    subtitle: `${c.process} — ${c.description}`,
    badge: c.category,
  }));

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger-item", {
        y: 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      // Sticky CSS + ScrollTrigger Horizontal Industries Showcase on Desktop (>= 1024px)
      // Uses CSS position:sticky instead of GSAP pin:true so React DOM never conflicts on route change
      const wrap = hSectionRef.current;
      const track = hTrackRef.current;
      if (wrap && track && window.innerWidth >= 1024) {
        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);
        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const activeCap = MANUFACTURING_PROCESSES[activeCapIdx] ?? MANUFACTURING_PROCESSES[0];

  return (
    <>
      {/* SECTION 01 – IMMERSIVE ASYMMETRICAL HERO */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center bg-[#101C35] text-white pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden bg-blueprint-dark"
      >
        {/* Full-bleed Hero Facility Background Image + Midnight Navy Vignette */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <img
            src="/images/redesign/hero-bg-facility.webp"
            alt="Illustrative modern CNC manufacturing facility interior"
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101C35]/95 via-[#101C35]/80 to-[#101C35]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101C35] via-transparent to-[#101C35]/60" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 space-y-7">
              <div className="hero-stagger-item inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#B7C1CF]">
                <span className="h-[2px] w-7 bg-[#F07835]" />
                <span>RAINBOW PRECISION / ADVANCED MANUFACTURING</span>
              </div>

              <SplitHeadline
                lines={["PRECISION ENGINEERED.", "PERFORMANCE DEFINED."]}
                accentLineIndex={1}
                className="text-4xl sm:text-5xl xl:text-[4.1rem] font-extrabold tracking-tight text-white leading-[1.10]"
              />

              <p className="hero-stagger-item text-base sm:text-lg text-[#B7C1CF] leading-relaxed max-w-xl">
                Advanced CNC machining and precision engineering solutions for aerospace,
                automotive and demanding industrial applications.
              </p>

              <div className="hero-stagger-item flex flex-wrap items-center gap-4 pt-1">
                <MagneticButton>
                  <Link
                    href="/capabilities/"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#F07835] hover:bg-[#D96220] text-white font-bold text-xs uppercase tracking-wider px-7 py-4 transition-colors"
                  >
                    <span>EXPLORE CAPABILITIES</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </MagneticButton>
                <MagneticButton>
                  <Link
                    href="/contact/"
                    className="inline-flex items-center gap-2.5 rounded-full border border-[#B7C1CF]/35 hover:border-white text-white font-semibold text-xs uppercase tracking-wider px-7 py-4 transition-colors"
                  >
                    <span>START A PROJECT</span>
                    <ArrowUpRight className="w-4 h-4 text-[#F07835]" />
                  </Link>
                </MagneticButton>
              </div>

              {/* Technical Line Indicators */}
              <div className="hero-stagger-item pt-6 border-t border-[#B7C1CF]/15 grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#3869E8] block">
                    FLEET
                  </span>
                  <span className="text-sm font-bold text-white">12 CNC Centres</span>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#3869E8] block">
                    AXIS RANGE
                  </span>
                  <span className="text-sm font-bold text-white">3 · 4 · 5-Axis</span>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#3869E8] block">
                    INSPECTION
                  </span>
                  <span className="text-sm font-bold text-white">CMM & VMM</span>
                </div>
              </div>
            </div>

            {/* Right Immersive Visual Slot + Floating Telemetry */}
            <div className="lg:col-span-6 hero-stagger-item relative">
              <ImageSlot
                slotId="home-hero-cnc"
                aspectClass="aspect-[16/11]"
                theme="dark"
                clipReveal={false}
                eager
              />

              {/* Subtle Floating Machine Capability Indicators */}
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="border border-[#B7C1CF]/20 bg-[#172E52]/65 px-4 py-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#F07835] block">
                    FLAGSHIP 5-AXIS
                  </span>
                  <span className="text-xs font-bold text-white">HURCO VC500i · 15,000 RPM</span>
                </div>
                <div className="border border-[#B7C1CF]/20 bg-[#172E52]/65 px-4 py-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#3869E8] block">
                    MAX ENVELOPE
                  </span>
                  <span className="text-xs font-bold text-white">1550 × 750 × 750 mm</span>
                </div>
                <div className="col-span-2 sm:col-span-1 border border-[#B7C1CF]/20 bg-[#172E52]/65 px-4 py-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#B7C1CF] block">
                    LOCATION
                  </span>
                  <span className="text-xs font-bold text-white">Peenya 2nd Stage, BLR</span>
                </div>
              </div>
            </div>
          </div>

          {/* Animated Scroll Indicator */}
          <div className="mt-12 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#B7C1CF]">
            <div className="scroll-line-drop" />
            <span>Scroll to explore</span>
          </div>
        </div>
      </section>

      {/* SECTION 02 – COMPANY INTRODUCTION */}
      <section className="py-24 sm:py-32 bg-white border-b border-[#101C35]/10 bg-blueprint-light">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <RevealSection className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#244D85]">
                <span className="h-[2px] w-6 bg-[#F07835]" />
                <span>02 · Company Overview</span>
              </div>

              <SplitHeadline
                as="h2"
                triggerOnScroll
                lines={["ENGINEERING THE FUTURE", "THROUGH PRECISION."]}
                accentLineIndex={1}
                className="text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold text-[#101C35]"
              />

              <p className="text-base sm:text-lg text-[#171C25] leading-relaxed">
                Rainbow Precision is a Bengaluru-based CNC manufacturing organization established in
                Peenya 2nd Stage to serve Aerospace, Automobile, Automation, Defence, Electronics,
                and Hydraulics partners.
              </p>
              <p className="text-sm sm:text-base text-[#526071] leading-relaxed">
                Driven by qualified technocrats and skilled machinists across procurement, CAM
                engineering, production, and quality assurance—and supported by vetted external
                providers for specialty EDM—we execute every component strictly per customer
                drawings.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/about/"
                  className="inline-flex items-center gap-2 rounded-full bg-[#101C35] hover:bg-[#244D85] text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 transition-colors"
                >
                  <span>Our Philosophy & Strengths</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/infrastructure/"
                  className="inline-flex items-center gap-2 rounded-full border border-[#101C35]/20 hover:border-[#3869E8] text-[#101C35] text-xs font-bold uppercase tracking-wider px-6 py-3.5 transition-colors"
                >
                  <span>Inspect 12-Machine Fleet</span>
                </Link>
              </div>
            </RevealSection>

            <div className="lg:col-span-6">
              <ImageSlot
                slotId="home-aerospace-closeup"
                aspectClass="aspect-[4/3]"
                theme="light"
                parallax
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 – INTERACTIVE MANUFACTURING CAPABILITIES (LARGE PANELS) */}
      <section className="py-24 sm:py-32 bg-[#F7F8FA] border-b border-[#101C35]/10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#244D85] mb-4">
                <span className="h-[2px] w-6 bg-[#F07835]" />
                <span>03 · Manufacturing Capabilities</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101C35]">
                Six Core Machining & Engineering Disciplines
              </h2>
            </div>
            <Link
              href="/capabilities/"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#244D85] hover:text-[#F07835] transition-colors"
            >
              <span>Full Capabilities Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Interactive Selector List */}
            <div className="lg:col-span-5 divide-y divide-[#101C35]/10 border-y border-[#101C35]/10 bg-white">
              {MANUFACTURING_PROCESSES.map((proc, idx) => {
                const active = idx === activeCapIdx;
                return (
                  <button
                    key={proc.id}
                    type="button"
                    onClick={() => setActiveCapIdx(idx)}
                    className={`w-full text-left px-6 py-5 transition-all cursor-pointer flex items-start justify-between gap-4 border-l-2 ${
                      active
                        ? "border-l-[#F07835] bg-[#101C35] text-white"
                        : "border-l-transparent hover:bg-[#F7F8FA] text-[#101C35]"
                    }`}
                  >
                    <div>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.18em] block mb-1 ${
                          active ? "text-[#F07835]" : "text-[#3869E8]"
                        }`}
                      >
                        0{idx + 1} · {proc.status}
                      </span>
                      <span className="text-base sm:text-lg font-bold block">{proc.name}</span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 mt-2 shrink-0 transition-transform ${
                        active ? "text-[#F07835] translate-x-1" : "text-[#526071]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Large Visual Panel */}
            <div className="lg:col-span-7 bg-[#101C35] text-white border border-[#101C35] p-6 sm:p-8">
              <ImageSlot
                slotId={activeCap.slotId}
                aspectClass="aspect-[16/10]"
                theme="dark"
                clipReveal={false}
                labelOverride={activeCap.name}
              />
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#B7C1CF]/15 pt-5">
                <div className="max-w-xl">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F07835]">
                    {activeCap.status}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">{activeCap.name}</h3>
                  <p className="text-sm text-[#B7C1CF] mt-2 leading-relaxed">{activeCap.detail}</p>
                </div>
                <Link
                  href="/capabilities/"
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#3869E8] hover:bg-[#244D85] text-white text-xs font-bold uppercase tracking-wider px-5 py-3 transition-colors"
                >
                  <span>Specifications</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 – ENGINEERING STATISTICS (MIDNIGHT NAVY) */}
      <section className="py-20 sm:py-24 bg-[#101C35] text-white bg-blueprint-dark">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="lg:px-8 lg:border-l border-[#B7C1CF]/20 first:border-l-0 first:pl-0 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B7C1CF]">
                      {stat.isTarget ? "TARGET BENCHMARK" : "DOCUMENTED"}
                    </span>
                    <span
                      className={`h-2 w-2 ${
                        stat.isTarget ? "bg-[#F07835]" : "bg-[#3869E8]"
                      }`}
                    />
                  </div>
                  <div className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                </div>
                <div className="mt-5">
                  <p className="text-base font-bold text-white">{stat.label}</p>
                  <p className="text-xs text-[#B7C1CF] mt-1 leading-relaxed">{stat.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 – INDUSTRIES WE SERVE (STICKY HORIZONTAL SHOWCASE) */}
      <div ref={hSectionRef} className="relative lg:h-[260vh] bg-white border-b border-[#101C35]/10">
        <section className="lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center py-20 lg:py-24 overflow-hidden">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 w-full mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#244D85] mb-4">
                <span className="h-[2px] w-6 bg-[#F07835]" />
                <span>05 · Industries We Serve</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101C35]">
                Six Precision Sectors
              </h2>
            </div>
            <Link
              href="/industries/"
              className="inline-flex items-center gap-2 rounded-full border border-[#101C35]/20 hover:border-[#F07835] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#101C35] transition-colors"
            >
              <span>Explore All 6 Industries</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#F07835]" />
            </Link>
          </div>

          <div className="px-5 sm:px-8 lg:px-12 overflow-x-auto lg:overflow-visible no-scrollbar">
            <div ref={hTrackRef} className="flex gap-6 w-max">
              {INDUSTRIES.map((ind, idx) => (
                <article
                  key={ind.id}
                  className="w-[82vw] sm:w-[460px] lg:w-[500px] shrink-0 bg-[#101C35] text-white border border-[#101C35] flex flex-col justify-between"
                >
                  <ImageSlot
                    slotId={ind.slotId}
                    aspectClass="aspect-[16/10]"
                    theme="dark"
                    clipReveal={false}
                  />
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#B7C1CF] mb-2">
                        <span>SECTOR 0{idx + 1}</span>
                        <span className="text-[#F07835]">{ind.accent}</span>
                      </div>
                      <h3 className="text-2xl font-extrabold text-white">{ind.title}</h3>
                      <p className="mt-2.5 text-sm text-[#B7C1CF] leading-relaxed">
                        {ind.description}
                      </p>
                    </div>
                    <Link
                      href={`/industries/#${ind.id}`}
                      className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#F07835] hover:text-white transition-colors"
                    >
                      <span>View {ind.title} Scope</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 06 – PRECISION COMPONENTS (ASYMMETRICAL EDITORIAL GALLERY) */}
      <section className="py-24 sm:py-32 bg-[#F7F8FA] border-b border-[#101C35]/10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#244D85] mb-4">
                <span className="h-[2px] w-6 bg-[#F07835]" />
                <span>06 · Precision Components</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101C35]">
                Manufactured Component Architecture
              </h2>
            </div>
            <Link
              href="/projects/"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#244D85] hover:text-[#F07835]"
            >
              <span>View Component Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {featuredComponents.map((comp, idx) => {
              const wide = idx === 0 || idx === 3;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setModalIdx(idx)}
                  className={`group text-left bg-white border border-[#101C35]/10 hover:border-[#3869E8] transition-colors cursor-pointer flex flex-col ${
                    wide ? "lg:col-span-7" : "lg:col-span-5"
                  }`}
                >
                  <ImageSlot
                    slotId={comp.slotId}
                    aspectClass={wide ? "aspect-[16/10]" : "aspect-[4/3]"}
                    theme="dark"
                  />
                  <div className="p-6 flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F07835] block mb-1">
                        {comp.process}
                      </span>
                      <h3 className="text-lg font-bold text-[#101C35] group-hover:text-[#3869E8] transition-colors">
                        {comp.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#526071] leading-relaxed">
                        {comp.description}
                      </p>
                    </div>
                    <Expand className="w-4 h-4 text-[#526071] group-hover:text-[#F07835] shrink-0 mt-1" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07 – MANUFACTURING INFRASTRUCTURE */}
      <section className="py-24 sm:py-32 bg-[#172E52] text-white bg-blueprint-dark">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#B7C1CF]">
                <span className="h-[2px] w-6 bg-[#F07835]" />
                <span>07 · Infrastructure</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                12 Documented CNC Machining Centres
              </h2>
              <p className="text-sm sm:text-base text-[#B7C1CF] leading-relaxed">
                Our Peenya 2nd Stage shop floor operates an epoxy-finished machining bay spanning
                5-axis UMC-MILL, 4-axis VMC-MILL, and large-envelope 3-axis VMC-MILL platforms up to
                1550 × 750 × 750 mm.
              </p>

              <ImageSlot
                slotId="home-cnc-environment"
                aspectClass="aspect-[16/10]"
                theme="dark"
              />

              <Link
                href="/infrastructure/"
                className="inline-flex items-center gap-2 rounded-full bg-[#F07835] hover:bg-[#D96220] text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 transition-colors"
              >
                <span>Full 12-Machine Schedule</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 border border-[#B7C1CF]/20 bg-[#101C35]">
              <div className="px-6 py-4 border-b border-[#B7C1CF]/15 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#B7C1CF]">
                <span>Machine Platform Summary</span>
                <span className="text-[#F07835]">12 Total Units</span>
              </div>
              <div className="divide-y divide-[#B7C1CF]/12">
                {MACHINE_MODELS_SUMMARY.map((m) => (
                  <div
                    key={m.model}
                    className="px-6 py-5 grid grid-cols-2 sm:grid-cols-5 gap-4 items-center hover:bg-[#172E52]/50 transition-colors"
                  >
                    <div className="col-span-2 sm:col-span-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#3869E8] block">
                        {m.axis} · {m.count} {m.count === 1 ? "Unit" : "Units"}
                      </span>
                      <p className="text-base font-bold text-white mt-0.5">{m.model}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-[#B7C1CF] block">BED (mm)</span>
                      <span className="text-xs font-semibold text-white">{m.bed}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-[#B7C1CF] block">SPINDLE</span>
                      <span className="text-xs font-semibold text-white">{m.rpm}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-[#B7C1CF] block">TOOLS</span>
                      <span className="text-xs font-semibold text-[#F07835]">{m.tools}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 – QUALITY & ENGINEERING */}
      <section className="py-24 sm:py-32 bg-white border-b border-[#101C35]/10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <ImageSlot
                slotId="home-quality-inspection"
                aspectClass="aspect-[4/3]"
                theme="light"
                parallax
              />
            </div>

            <RevealSection className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#244D85]">
                <span className="h-[2px] w-6 bg-[#F07835]" />
                <span>08 · Quality & Engineering</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101C35]">
                Metrology-Verified Compliance & CAM Depth
              </h2>
              <p className="text-base text-[#526071] leading-relaxed">
                Inspection combines Coordinate Measuring Machine (CMM), Vision Measuring Machine
                (VMM), and manual verification by skilled engineers—working strictly to customer
                drawings with approved-vendor raw materials.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  "DFM, 3D Process Design & Jigs/Fixtures",
                  "Mastercam & SolidWorks Active CAM",
                  "CMM, VMM & Manual Engineer Inspection",
                  "CATIA & DPD / MBD (Pipeline Roadmap)",
                ].map((pt) => (
                  <div
                    key={pt}
                    className="flex items-start gap-2.5 border border-[#101C35]/10 bg-[#F7F8FA] p-4 text-xs font-semibold text-[#101C35]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F07835] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* SECTION 09 – CUSTOMER SHOWCASE */}
      <section className="py-16 sm:py-20 bg-[#F7F8FA]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#244D85] mb-2">
              <span className="h-[2px] w-6 bg-[#F07835]" />
              <span>09 · Documented Customer Portfolio</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101C35]">
              Customer Relationships
            </h2>
          </div>
          <Link
            href="/projects/#customers"
            className="font-mono text-xs font-bold uppercase tracking-wider text-[#244D85] hover:text-[#F07835] inline-flex items-center gap-1"
          >
            <span>All 12 Customers</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <CustomerMarquee />
      </section>

      {/* SECTION 10 – FINAL CTA */}
      <QuoteCtaBanner />

      <SlotModal
        items={modalItems}
        activeIndex={modalIdx}
        onClose={() => setModalIdx(null)}
        onChangeIndex={setModalIdx}
      />
    </>
  );
}
