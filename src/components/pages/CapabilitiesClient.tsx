"use client";

import { useState } from "react";
import { ChevronDown, Clock, Compass, Expand, FileCode2, Layers, Truck, Wrench } from "lucide-react";
import { COMPONENTS, MANUFACTURING_PROCESSES } from "@/data/company";
import { PageHeader } from "@/components/PageHeader";
import { ImageSlot } from "@/components/ImageSlot";
import { SlotModal, SlotModalItem } from "@/components/SlotModal";
import { QuoteCtaBanner } from "@/components/QuoteCtaBanner";

const CAP_CATEGORIES = [
  "All Capabilities",
  "5-Axis Machining",
  "4-Axis / 3-Axis Milling",
  "CNC Turning & Cylinders",
  "Custom & Fixtures",
];

const CAP_SHOWCASES = [
  {
    id: "alum",
    title: "Precision Aluminium CNC Components",
    group: "4-Axis / 3-Axis Milling",
    slotId: "cap-aluminium-components",
    process: "High-Speed 3-Axis & 4-Axis Milling",
    summary: "Pocketed structural plates, ribbed thermal frames, and housings produced to DWG.",
  },
  {
    id: "aero",
    title: "Complex Aerospace Machined Components",
    group: "5-Axis Machining",
    slotId: "cap-aerospace-machined",
    process: "5-Axis Simultaneous UMC Milling",
    summary: "Multi-axis aerospace structural components and contoured geometries.",
  },
  {
    id: "auto",
    title: "Automotive Precision Components",
    group: "4-Axis / 3-Axis Milling",
    slotId: "cap-automotive-precision",
    process: "3-Axis / 4-Axis VMC Batch Machining",
    summary: "Repeatable precision housings, mounting brackets, and drivetrain hardware.",
  },
  {
    id: "ind",
    title: "Industrial Metal Components",
    group: "Custom & Fixtures",
    slotId: "cap-industrial-metal",
    process: "Multi-Face Milling & Boring",
    summary: "Custom industrial valve bodies, manifolds, and structural assemblies.",
  },
  {
    id: "cyl",
    title: "Precision Machined Cylindrical Components",
    group: "CNC Turning & Cylinders",
    slotId: "cap-cylindrical-components",
    process: "CNC Turning & Outsourced EDM",
    summary: "Concentric stepped rings, flanged collars, and precision cylindrical sleeves.",
  },
  {
    id: "multi",
    title: "Multi-Axis CNC Manufacturing",
    group: "5-Axis Machining",
    slotId: "cap-multi-axis-cnc",
    process: "HURCO VC500i & TWIN HORN VC850",
    summary: "Single-setup multi-face indexing eliminating cumulative fixture stack-up.",
  },
];

const FAQS = [
  {
    q: "What drawing and CAD formats do you accept?",
    a: "Production is executed strictly according to customer drawings (DWG/PDF) paired with 3D STEP or IGES files for Mastercam and SolidWorks CAM programming.",
  },
  {
    q: "Which capabilities are performed in-house versus outsourced?",
    a: "3-axis, 4-axis, and 5-axis CNC milling, CNC turning, and engraving are performed at our Peenya 2nd Stage facility. EDM operations are handled through vetted external service providers.",
  },
  {
    q: "What is the status of CATIA and DPD / MBD capabilities?",
    a: "Mastercam and SolidWorks are active in daily production. CATIA and Digital Product Definition / Model-Based Definition (DPD / MBD) are documented as pipeline capabilities.",
  },
  {
    q: "How is quality verification carried out?",
    a: "Every batch undergoes inspection via Coordinate Measuring Machine (CMM), Vision Measuring Machine (VMM), and manual verification by skilled engineers.",
  },
  {
    q: "Do you handle export shipments?",
    a: "Yes. We support domestic India deliveries and international export logistics aligned to customer Incoterm requirements.",
  },
];

export function CapabilitiesClient() {
  const [filter, setFilter] = useState("All Capabilities");
  const [modalIdx, setModalIdx] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleShowcases =
    filter === "All Capabilities"
      ? CAP_SHOWCASES
      : CAP_SHOWCASES.filter((item) => item.group === filter);

  const modalItems: SlotModalItem[] = visibleShowcases.map((s) => ({
    slotId: s.slotId,
    title: s.title,
    subtitle: `${s.process} — ${s.summary}`,
    badge: s.group,
  }));

  return (
    <>
      <PageHeader
        eyebrow="Products & Capabilities"
        breadcrumb="Capabilities"
        titleLines={["EDITORIAL PORTFOLIO.", "MULTI-AXIS PRECISION."]}
        description="Custom precision-engineered metal components built strictly to customer drawings across 3-axis, 4-axis, and 5-axis CNC machining, turning, engraving, and engineering support."
        slotId="cap-multi-axis-cnc"
      />

      {/* Horizontal Editorial Process Strip */}
      <section className="py-20 bg-white border-b border-[#101C35]/10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#244D85] block mb-2">
              In-House + External Network
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101C35]">
              Machining Processes & Allocation
            </h2>
          </div>

          <div className="flex gap-5 overflow-x-auto pb-4 no-scrollbar">
            {MANUFACTURING_PROCESSES.map((p, idx) => (
              <div
                key={p.id}
                className="w-80 sm:w-96 shrink-0 border border-[#101C35]/12 bg-[#F7F8FA] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs font-bold text-[#3869E8]">0{idx + 1}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border border-[#101C35]/15 bg-white text-[#101C35]">
                      {p.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#101C35]">{p.name}</h3>
                  <p className="mt-2 text-sm text-[#526071] leading-relaxed">{p.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Product Portfolio Showcase (Non-Card Alternating Large Frames) */}
      <section className="py-24 bg-[#F7F8FA] border-b border-[#101C35]/10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#244D85] block mb-2">
                Capability Categories
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101C35]">
                Component & Machining Showcases
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CAP_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    filter === cat
                      ? "bg-[#101C35] text-white"
                      : "bg-white text-[#101C35] border border-[#101C35]/15 hover:border-[#F07835]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            {visibleShowcases.map((item, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-1 lg:grid-cols-12 border border-[#101C35]/12 bg-white items-center"
                >
                  <button
                    type="button"
                    onClick={() => setModalIdx(idx)}
                    className={`lg:col-span-7 relative group text-left cursor-pointer ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <ImageSlot
                      slotId={item.slotId}
                      aspectClass="aspect-[16/10]"
                      theme="dark"
                    />
                    <span className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#101C35]/90 border border-[#B7C1CF]/25 text-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider group-hover:bg-[#F07835] transition-colors">
                      <Expand className="w-3.5 h-3.5" />
                      <span>Inspect</span>
                    </span>
                  </button>

                  <div
                    className={`lg:col-span-5 p-8 sm:p-10 space-y-4 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F07835] block">
                      {item.group}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#101C35]">
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#244D85]">{item.process}</p>
                    <p className="text-sm sm:text-base text-[#526071] leading-relaxed">
                      {item.summary}
                    </p>
                    <div className="pt-3 border-t border-[#101C35]/10 font-mono text-[11px] text-[#526071]">
                      MANUFACTURED STRICTLY PER CUSTOMER DRAWING (DWG)
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineering Services & Pipeline Matrix */}
      <section className="py-24 bg-[#101C35] text-white bg-blueprint-dark">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F07835] block mb-3">
              Engineering Support
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              DFM, Jigs & Fixtures, CAM & Manufacturing Data Management
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#B7C1CF]/20">
            {[
              {
                icon: Compass,
                title: "Design for Manufacturability (DFM)",
                desc: "Tool reach, fixture datum, and cycle-time feasibility feedback on customer drawings.",
                badge: "Active",
              },
              {
                icon: Layers,
                title: "3D Process Design & Drafting",
                desc: "In-process stage models and shop-floor operational sheets.",
                badge: "Active",
              },
              {
                icon: Wrench,
                title: "Jigs & Fixtures Design",
                desc: "Custom workholding engineered for multi-axis rigidity and repeat accuracy.",
                badge: "Active",
              },
              {
                icon: FileCode2,
                title: "Mastercam & SolidWorks CAM",
                desc: "3D CAM toolpath programming and advanced collision simulation.",
                badge: "Active",
              },
              {
                icon: Clock,
                title: "CATIA & DPD / MBD",
                desc: "Digital Product Definition, Model-Based Definition, and CATIA roadmap integration.",
                badge: "Pipeline Capability",
              },
              {
                icon: Truck,
                title: "Approved RM & Incoterm Logistics",
                desc: "Approved-vendor raw material sourcing plus domestic & export shipping.",
                badge: "Active",
              },
            ].map((svc) => (
              <div
                key={svc.title}
                className="p-7 border-r border-b border-[#B7C1CF]/20 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <svc.icon className="w-5 h-5 text-[#F07835]" />
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border ${
                        svc.badge.includes("Pipeline")
                          ? "border-[#F07835]/50 text-[#F07835]"
                          : "border-[#3869E8]/50 text-[#B7C1CF]"
                      }`}
                    >
                      {svc.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{svc.title}</h3>
                  <p className="mt-2 text-sm text-[#B7C1CF] leading-relaxed">{svc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="mb-10 text-center">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F07835]">
              Technical FAQ
            </span>
            <h2 className="text-3xl font-extrabold text-[#101C35] mt-2">
              Engineering & RFQ Questions
            </h2>
          </div>

          <div className="divide-y divide-[#101C35]/12 border-y border-[#101C35]/12">
            {FAQS.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    aria-expanded={open}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#101C35] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#F07835] shrink-0 transition-transform ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="pb-5 text-sm text-[#526071] leading-relaxed">{faq.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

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
