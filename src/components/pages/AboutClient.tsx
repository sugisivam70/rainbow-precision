"use client";

import { useState } from "react";
import { CheckCircle2, Compass, ShieldCheck, Target, Users, Workflow } from "lucide-react";
import { COMPANY, STRENGTHS } from "@/data/company";
import { PageHeader } from "@/components/PageHeader";
import { RevealSection } from "@/components/RevealSection";
import { ImageSlot } from "@/components/ImageSlot";
import { QuoteCtaBanner } from "@/components/QuoteCtaBanner";

const WORKFLOW_STAGES = [
  {
    step: "01",
    title: "Customer Drawing & DFM Review",
    slotId: "about-engineering-workspace",
    detail:
      "Every engagement starts with customer drawings (DWG) and a Design for Manufacturability (DFM) review to optimize tool access, clamping strategy, and manufacturing efficiency.",
  },
  {
    step: "02",
    title: "Approved Vendor RM Sourcing",
    slotId: "about-manufacturing-env",
    detail:
      "Raw materials are sourced strictly through approved vendors to support traceability and consistent machinability before entering production.",
  },
  {
    step: "03",
    title: "3D Process Design, Jigs & CAM",
    slotId: "about-cad-programming",
    detail:
      "Our engineering team creates 3D process plans, custom jigs & fixtures, Mastercam & SolidWorks toolpaths, and manufacturing simulations under MDM control.",
  },
  {
    step: "04",
    title: "Multi-Axis CNC Machining & Network Support",
    slotId: "about-manufacturing-env",
    detail:
      "Production runs across 12 in-house 3-axis, 4-axis, and 5-axis CNC machining centres, supplemented by vetted external service providers for EDM.",
  },
  {
    step: "05",
    title: "CMM / VMM Inspection & Incoterm Dispatch",
    slotId: "about-quality-inspection",
    detail:
      "Completed components undergo CMM, VMM, and skilled engineer inspection before domestic India or export shipping per customer Incoterms.",
  },
];

export function AboutClient() {
  const [activeStrength, setActiveStrength] = useState(0);
  const [activeStage, setActiveStage] = useState(0);

  return (
    <>
      <PageHeader
        eyebrow="01 · Company Profile"
        breadcrumb="About"
        titleLines={["ENGINEERING PRECISION.", "DELIVERING CONFIDENCE."]}
        description="A quality-focused CNC manufacturing organization in Peenya 2nd Stage, Bengaluru, driven by qualified technocrats and skilled professionals committed to total customer satisfaction."
        slotId="about-manufacturing-env"
      />

      {/* Editorial Philosophy & Dual Workspace Visuals */}
      <section className="py-24 bg-white border-b border-[#101C35]/10 bg-blueprint-light">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <RevealSection className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#244D85]">
                <span className="h-[2px] w-6 bg-[#F07835]" />
                <span>Business Background & Philosophy</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101C35]">
                Disciplined Production, Skilled Technocrats & Reliable Partnerships
              </h2>
              <p className="text-base text-[#171C25] leading-relaxed">
                Rainbow Precision was established to serve precision-driven sectors spanning
                Aerospace, Automobile, Automation, Defence, Electronics, and Hydraulics.
              </p>
              <p className="text-sm sm:text-base text-[#526071] leading-relaxed">
                Our operations are powered by a well-trained workforce managing procurement, CNC
                production, product development, and quality assurance. Beyond our 12 in-house CNC
                machining centres, we collaborate with trusted external service providers for
                specialized requirements such as EDM.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="border border-[#101C35]/10 bg-[#F7F8FA] p-5">
                  <Users className="w-5 h-5 text-[#F07835] mb-3" />
                  <h3 className="text-sm font-bold text-[#101C35]">Qualified Technocrats</h3>
                  <p className="text-xs text-[#526071] mt-1.5 leading-relaxed">
                    Skilled machinists, CAM engineers, and quality specialists aligned to customer
                    policies.
                  </p>
                </div>
                <div className="border border-[#101C35]/10 bg-[#F7F8FA] p-5">
                  <ShieldCheck className="w-5 h-5 text-[#3869E8] mb-3" />
                  <h3 className="text-sm font-bold text-[#101C35]">Customer-First Discipline</h3>
                  <p className="text-xs text-[#526071] mt-1.5 leading-relaxed">
                    Strict adherence to established quality plans, ethical practices, and cost
                    discipline.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#101C35]/10 pt-5 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#F07835] block">
                    Leadership
                  </span>
                  <p className="text-lg font-extrabold text-[#101C35]">{COMPANY.founder}</p>
                </div>
                <span className="font-mono text-xs text-[#526071]">{COMPANY.founderRole}</span>
              </div>
            </RevealSection>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <ImageSlot slotId="about-engineering-workspace" aspectClass="aspect-[4/3]" theme="light" />
              <ImageSlot slotId="about-cad-programming" aspectClass="aspect-[4/3]" theme="light" />
              <div className="sm:col-span-2">
                <ImageSlot slotId="about-quality-inspection" aspectClass="aspect-[16/9]" theme="light" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Architectural Split */}
      <section className="py-24 bg-[#101C35] text-white bg-blueprint-dark">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 border border-[#B7C1CF]/20">
            <div className="p-8 sm:p-12 border-b md:border-b-0 md:border-r border-[#B7C1CF]/20 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-3 mb-6">
                  <span className="h-10 w-10 bg-[#3869E8] text-white flex items-center justify-center">
                    <Target className="w-5 h-5" />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B7C1CF]">
                    Our Mission
                  </span>
                </div>
                <p className="text-lg sm:text-xl text-white leading-relaxed font-medium">
                  {COMPANY.mission}
                </p>
              </div>
              <p className="mt-10 pt-4 border-t border-[#B7C1CF]/15 font-mono text-[11px] uppercase tracking-wider text-[#B7C1CF]">
                Innovative Technology · Superior Quality · Skill Development
              </p>
            </div>

            <div className="p-8 sm:p-12 bg-[#172E52] flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-3 mb-6">
                  <span className="h-10 w-10 bg-[#F07835] text-white flex items-center justify-center">
                    <Compass className="w-5 h-5" />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#F07835]">
                    Our Vision
                  </span>
                </div>
                <p className="text-lg sm:text-xl text-white leading-relaxed font-medium">
                  {COMPANY.vision}
                </p>
              </div>
              <p className="mt-10 pt-4 border-t border-[#B7C1CF]/15 font-mono text-[11px] uppercase tracking-wider text-[#B7C1CF]">
                World-Class Precision · Just-in-Time Delivery · Competitive Value
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Four Strengths Explorer */}
      <section className="py-24 bg-[#F7F8FA] border-b border-[#101C35]/10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#244D85] mb-4">
              <span className="h-[2px] w-6 bg-[#F07835]" />
              <span>Core Capabilities Matrix</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101C35]">
              Our Four Major Strengths
            </h2>
            <p className="mt-3 text-sm text-[#526071] leading-relaxed">
              Target metrics (&gt;99% quality score, &lt;100 PPM defect rate, &gt;99% OTD) reflect
              internal performance targets rather than independently audited certifications.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 divide-y divide-[#101C35]/10 border border-[#101C35]/10 bg-white">
              {STRENGTHS.map((item, idx) => {
                const active = activeStrength === idx;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setActiveStrength(idx)}
                    className={`w-full text-left p-5 transition-all cursor-pointer flex items-center gap-4 border-l-2 ${
                      active
                        ? "bg-[#101C35] text-white border-l-[#F07835]"
                        : "bg-white text-[#101C35] border-l-transparent hover:bg-[#F7F8FA]"
                    }`}
                  >
                    <span
                      className={`h-10 w-10 font-mono font-bold flex items-center justify-center shrink-0 ${
                        active ? "bg-[#F07835] text-white" : "bg-[#F7F8FA] text-[#244D85]"
                      }`}
                    >
                      {item.code}
                    </span>
                    <div>
                      <h3 className="text-base font-bold">{item.title}</h3>
                      <p
                        className={`text-xs mt-0.5 line-clamp-1 ${
                          active ? "text-[#B7C1CF]" : "text-[#526071]"
                        }`}
                      >
                        {item.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-white border border-[#101C35]/10 p-8 sm:p-10">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F07835] block mb-2">
                PILLAR {STRENGTHS[activeStrength].code}
              </span>
              <h3 className="text-2xl font-extrabold text-[#101C35]">
                {STRENGTHS[activeStrength].title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#526071] leading-relaxed mb-6">
                {STRENGTHS[activeStrength].summary}
              </p>
              <ul className="space-y-3">
                {STRENGTHS[activeStrength].points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-3 bg-[#F7F8FA] border border-[#101C35]/10 px-4 py-3 text-sm font-medium text-[#171C25]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#3869E8] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Process Evolution */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#244D85] mb-3">
              <Workflow className="w-4 h-4 text-[#F07835]" />
              <span>Execution Architecture</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101C35]">
              From Customer Drawing to Inspected Dispatch
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 border border-[#101C35]/10 mb-6">
            {WORKFLOW_STAGES.map((st, idx) => {
              const active = activeStage === idx;
              return (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`text-left p-5 border-b md:border-b-0 md:border-r last:border-r-0 border-[#101C35]/10 transition-all cursor-pointer ${
                    active ? "bg-[#101C35] text-white" : "bg-[#F7F8FA] text-[#101C35] hover:bg-white"
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-bold block ${
                      active ? "text-[#F07835]" : "text-[#3869E8]"
                    }`}
                  >
                    STAGE {st.step}
                  </span>
                  <span className="text-sm font-bold mt-1.5 block leading-snug">{st.title}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#101C35] bg-[#101C35] text-white">
            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F07835]">
                  Stage {WORKFLOW_STAGES[activeStage].step}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-2">
                  {WORKFLOW_STAGES[activeStage].title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-[#B7C1CF] leading-relaxed">
                  {WORKFLOW_STAGES[activeStage].detail}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveStage(
                      (prev) => (prev - 1 + WORKFLOW_STAGES.length) % WORKFLOW_STAGES.length
                    )
                  }
                  className="px-5 py-2.5 rounded-full border border-[#B7C1CF]/30 hover:border-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStage((prev) => (prev + 1) % WORKFLOW_STAGES.length)}
                  className="px-5 py-2.5 rounded-full bg-[#F07835] hover:bg-[#D96220] text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Next Stage
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <ImageSlot
                slotId={WORKFLOW_STAGES[activeStage].slotId}
                aspectClass="aspect-[4/3] lg:h-full"
                theme="dark"
                clipReveal={false}
              />
            </div>
          </div>
        </div>
      </section>

      <QuoteCtaBanner />
    </>
  );
}
