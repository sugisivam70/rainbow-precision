"use client";

import { Fragment, useState } from "react";
import { CheckCircle2, ChevronDown, Clock, Search } from "lucide-react";
import {
  MACHINES,
  MACHINE_MODELS_SUMMARY,
  MANUFACTURING_PROCESSES,
} from "@/data/company";
import { PageHeader } from "@/components/PageHeader";
import { ImageSlot } from "@/components/ImageSlot";
import { QuoteCtaBanner } from "@/components/QuoteCtaBanner";

const EXHIBITION_ZONES = [
  {
    code: "ZONE 01",
    title: "5-Axis Universal Machining Centres",
    slotId: "infra-5axis",
    summary:
      "Flagship HURCO VC500i (15,000 RPM, torque 130, 40 tools) and TWIN HORN VC850 (12,000 RPM, torque 121, 30 tools) UMC-MILL platforms for simultaneous multi-axis contours.",
  },
  {
    code: "ZONE 02",
    title: "4-Axis Production Machining Fleet",
    slotId: "infra-4axis",
    summary:
      "Three identical TWIN HORN VC650 4-axis VMC-MILL units (650 × 550 × 510 mm, 30 tools) engineered for parallel batch throughput and fixture transferability.",
  },
  {
    code: "ZONE 03",
    title: "Large-Bed 3-Axis & CNC Turning",
    slotId: "infra-turning",
    summary:
      "Seven YANTRANG VMC-MILL centres spanning up to 1550 × 750 × 750 mm (YANTRANG VC1350) alongside in-house CNC turning and precision engraving.",
  },
  {
    code: "ZONE 04",
    title: "CMM & VMM Metrology Lab",
    slotId: "infra-cmm",
    summary:
      "Dedicated inspection verification using Coordinate Measuring Machine (CMM), Vision Measuring Machine (VMM), and manual verification by skilled engineers.",
  },
  {
    code: "ZONE 05",
    title: "CAD / CAM Engineering Workstations",
    slotId: "infra-cad-cam",
    summary:
      "Active Mastercam and SolidWorks seats driving DFM, 3D process design, jigs & fixtures, and collision simulation (CATIA & DPD/MBD in pipeline).",
  },
  {
    code: "ZONE 06",
    title: "Peenya 2nd Stage Epoxy Shop Floor",
    slotId: "infra-factory-interior",
    summary:
      "Epoxy-finished shop floor operational in Peenya 2nd Stage, Bengaluru; air-conditioned shop floor piping scheduled for commissioning.",
  },
];

export function InfrastructureClient() {
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);
  const [axisFilter, setAxisFilter] = useState<"all" | 5 | 4 | 3>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedRow, setExpandedRow] = useState<number | null>(1);

  const filteredMachines = MACHINES.filter((m) => {
    const matchesAxis = axisFilter === "all" || m.axis === axisFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.make.toLowerCase().includes(q) ||
      m.mode.toLowerCase().includes(q);
    return matchesAxis && matchesQuery;
  });

  const activeZone = EXHIBITION_ZONES[activeZoneIdx] ?? EXHIBITION_ZONES[0];

  return (
    <>
      <PageHeader
        eyebrow="Engineering Exhibition · 12 CNC Centres"
        breadcrumb="Infrastructure"
        titleLines={["EQUIPMENT FLEET.", "METROLOGY DEPTH."]}
        description="Documented 12-unit CNC machining inventory—covering 5-axis UMC-MILL, 4-axis VMC-MILL, and large-envelope 3-axis VMC-MILL platforms—paired with CMM and VMM inspection."
        slotId="infra-5axis"
      />

      {/* Sticky Machine Exhibition Layout */}
      <section className="py-24 bg-white border-b border-[#101C35]/10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Sticky Left Visual Frame */}
            <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-5">
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-[#244D85]">
                <span>{activeZone.code}</span>
                <span className="text-[#F07835]">ILLUSTRATIVE EXHIBITION VIEW</span>
              </div>
              <ImageSlot
                slotId={activeZone.slotId}
                aspectClass="aspect-[4/3]"
                theme="dark"
                clipReveal={false}
                labelOverride={activeZone.title}
              />
              <div className="border-l-2 border-[#F07835] pl-4">
                <h3 className="text-lg font-bold text-[#101C35]">{activeZone.title}</h3>
                <p className="text-sm text-[#526071] mt-1 leading-relaxed">{activeZone.summary}</p>
              </div>
            </div>

            {/* Scrollable Exhibition Selector Zones */}
            <div className="lg:col-span-6 space-y-4">
              <div className="mb-6">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#244D85] block mb-2">
                  Shop Floor Zones
                </span>
                <h2 className="text-3xl font-extrabold text-[#101C35]">
                  Facility Architecture & Equipment Platforms
                </h2>
              </div>

              {EXHIBITION_ZONES.map((zone, idx) => {
                const active = idx === activeZoneIdx;
                return (
                  <button
                    key={zone.code}
                    type="button"
                    onClick={() => setActiveZoneIdx(idx)}
                    className={`w-full text-left p-6 border transition-all cursor-pointer ${
                      active
                        ? "bg-[#101C35] text-white border-[#101C35]"
                        : "bg-[#F7F8FA] text-[#101C35] border-[#101C35]/12 hover:border-[#3869E8]"
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.2em] block mb-1.5 ${
                        active ? "text-[#F07835]" : "text-[#3869E8]"
                      }`}
                    >
                      {zone.code}
                    </span>
                    <h3 className="text-lg font-bold">{zone.title}</h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        active ? "text-[#B7C1CF]" : "text-[#526071]"
                      }`}
                    >
                      {zone.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Facility Status & Process Allocation */}
      <section className="py-20 bg-[#101C35] text-white bg-blueprint-dark">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 border border-[#B7C1CF]/20 bg-[#172E52]/60 p-7 space-y-6">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F07835] block">
                Documented Facility Status
              </span>
              <h2 className="text-2xl font-extrabold">Peenya 2nd Stage Shop Floor</h2>
              <div className="space-y-4">
                <div className="border border-[#B7C1CF]/20 bg-[#101C35] p-4 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-white">Epoxy-Finished Shop Floor</span>
                      <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-emerald-500/20 text-emerald-300">
                        Completed
                      </span>
                    </div>
                    <p className="text-xs text-[#B7C1CF] mt-1">
                      Shop floor fully finished with industrial epoxy flooring.
                    </p>
                  </div>
                </div>
                <div className="border border-[#B7C1CF]/20 bg-[#101C35] p-4 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#F07835] shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-white">
                        Air-Conditioned Shop Floor Piping
                      </span>
                      <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-[#F07835]/20 text-[#F07835]">
                        Scheduled
                      </span>
                    </div>
                    <p className="text-xs text-[#B7C1CF] mt-1">
                      Scheduled for commissioning within six months of profile preparation (not
                      claimed as completed without confirmation).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MANUFACTURING_PROCESSES.map((p) => (
                <div
                  key={p.id}
                  className="border border-[#B7C1CF]/20 bg-[#101C35] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-sm font-bold text-white">{p.name}</h3>
                      <span className="font-mono text-[10px] uppercase px-2 py-0.5 border border-[#B7C1CF]/25 text-[#F07835]">
                        {p.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#B7C1CF] leading-relaxed">{p.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Complete 12-Machine Inventory Interactive Table */}
      <section className="py-24 bg-[#F7F8FA] border-b border-[#101C35]/10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F07835] block mb-2">
                Verified Machine Inventory
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101C35]">
                12 CNC Machining Centres — Technical Schedule
              </h2>
              <p className="text-sm text-[#526071] mt-1">
                Click any row to expand machine specifications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#526071] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter machine or make..."
                  aria-label="Filter machine or make"
                  className="pl-10 pr-4 py-2 rounded-full border border-[#101C35]/15 bg-white text-xs font-medium text-[#101C35] focus:outline-none focus:border-[#3869E8]"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: "All (12)", val: "all" as const },
                  { label: "5-Axis (2)", val: 5 as const },
                  { label: "4-Axis (3)", val: 4 as const },
                  { label: "3-Axis (7)", val: 3 as const },
                ].map((btn) => (
                  <button
                    key={String(btn.val)}
                    type="button"
                    onClick={() => setAxisFilter(btn.val)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      axisFilter === btn.val
                        ? "bg-[#101C35] text-white"
                        : "bg-white text-[#101C35] border border-[#101C35]/15 hover:border-[#F07835]"
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border border-[#101C35]/15 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-[#101C35] text-white font-mono text-[11px] uppercase tracking-wider">
                    <th className="py-4 px-4">No.</th>
                    <th className="py-4 px-4">Machine</th>
                    <th className="py-4 px-4">Make</th>
                    <th className="py-4 px-4">Mode</th>
                    <th className="py-4 px-4">Axis</th>
                    <th className="py-4 px-4">Bed Size (X×Y×Z mm)</th>
                    <th className="py-4 px-4">Max RPM</th>
                    <th className="py-4 px-4">Torque</th>
                    <th className="py-4 px-4">Tools</th>
                    <th className="py-4 px-4 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#101C35]/10 text-sm">
                  {filteredMachines.map((m) => {
                    const isOpen = expandedRow === m.sl;
                    return (
                      <Fragment key={m.sl}>
                        <tr
                          onClick={() => setExpandedRow(isOpen ? null : m.sl)}
                          className={`cursor-pointer transition-colors ${
                            isOpen ? "bg-[#F7F8FA]" : "hover:bg-[#F7F8FA]"
                          }`}
                        >
                          <td className="py-3.5 px-4 font-mono font-bold text-[#526071]">
                            {String(m.sl).padStart(2, "0")}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-[#101C35]">{m.name}</td>
                          <td className="py-3.5 px-4 text-[#171C25]">{m.make}</td>
                          <td className="py-3.5 px-4 font-mono text-xs text-[#526071]">{m.mode}</td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-flex px-2.5 py-0.5 font-mono text-xs font-bold ${
                                m.axis === 5
                                  ? "bg-[#F07835]/15 text-[#F07835]"
                                  : m.axis === 4
                                  ? "bg-[#3869E8]/12 text-[#244D85]"
                                  : "bg-[#101C35]/8 text-[#101C35]"
                              }`}
                            >
                              {m.axis}-Axis
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs font-semibold text-[#101C35]">
                            {m.bedSize}
                          </td>
                          <td className="py-3.5 px-4">{m.maxRpm}</td>
                          <td className="py-3.5 px-4">{m.maxTorque}</td>
                          <td className="py-3.5 px-4">{m.tools}</td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              aria-label={`Toggle details for ${m.name}`}
                              className="p-1.5"
                            >
                              <ChevronDown
                                className={`w-4 h-4 text-[#F07835] transition-transform ${
                                  isOpen ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          </td>
                        </tr>
                        {isOpen && (
                          <tr className="bg-[#F7F8FA]">
                            <td colSpan={10} className="p-6 border-t border-[#101C35]/10">
                              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                                <div className="md:col-span-4">
                                  <ImageSlot
                                    slotId={m.slotId}
                                    aspectClass="aspect-[4/3]"
                                    theme="dark"
                                    clipReveal={false}
                                    labelOverride={`${m.name} (${m.axis}-Axis)`}
                                  />
                                </div>
                                <div className="md:col-span-8 space-y-2.5">
                                  <span className="font-mono text-xs uppercase tracking-wider text-[#F07835]">
                                    Unit #{m.sl} · {m.make} {m.mode}
                                  </span>
                                  <h4 className="text-xl font-extrabold text-[#101C35]">
                                    {m.name} ({m.axis}-Axis)
                                  </h4>
                                  <ul className="space-y-1.5">
                                    {m.highlights.map((h) => (
                                      <li
                                        key={h}
                                        className="text-sm text-[#526071] flex items-start gap-2"
                                      >
                                        <span className="h-1.5 w-1.5 bg-[#3869E8] mt-2 shrink-0" />
                                        <span>{h}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* 6 Platform Cards Summary */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MACHINE_MODELS_SUMMARY.map((m) => (
              <div
                key={m.model}
                className="border border-[#101C35]/12 bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#3869E8]">
                      {m.axis}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#F07835]">
                      {m.count} {m.count === 1 ? "Unit" : "Units"}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#101C35]">{m.model}</h3>
                  <p className="text-xs text-[#526071] mt-0.5">Make: {m.make}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-[#101C35]/10 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[#526071] block">Bed Size</span>
                    <strong className="text-[#101C35]">{m.bed}</strong>
                  </div>
                  <div>
                    <span className="text-[#526071] block">Max RPM / Torque</span>
                    <strong className="text-[#101C35]">
                      {m.rpm} · {m.torque}
                    </strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteCtaBanner />
    </>
  );
}
