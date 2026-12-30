"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import { COMPONENTS, CUSTOMERS } from "@/data/company";
import { PageHeader } from "@/components/PageHeader";
import { ImageSlot } from "@/components/ImageSlot";
import { SlotModal, SlotModalItem } from "@/components/SlotModal";
import { CustomerMarquee } from "@/components/CustomerMarquee";
import { QuoteCtaBanner } from "@/components/QuoteCtaBanner";

const CATEGORIES = [
  "All",
  "Aerospace Components",
  "Precision CNC Machined Parts",
  "Complex Metal Components",
  "Automotive Components",
  "Industrial Components",
  "Custom Engineering Components",
  "Precision Fixtures and Assemblies",
] as const;

export function ProjectsClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [modalIdx, setModalIdx] = useState<number | null>(null);

  const visibleItems =
    selectedCategory === "All"
      ? COMPONENTS
      : COMPONENTS.filter((c) => c.category === selectedCategory);

  const modalItems: SlotModalItem[] = visibleItems.map((c) => ({
    slotId: c.slotId,
    title: c.title,
    subtitle: `${c.process} — ${c.description}`,
    badge: c.category,
  }));

  return (
    <>
      <PageHeader
        eyebrow="Engineering Portfolio"
        breadcrumb="Projects"
        titleLines={["PRECISION OUTPUT.", "TRUSTED CUSTOMERS."]}
        description="Illustrative engineering portfolio showcases alongside Rainbow Precision's documented customer portfolio—strictly grounded in verified capabilities without fabricated project claims."
        slotId="proj-aerospace"
      />

      {/* Interactive Asymmetrical Masonry Gallery */}
      <section className="py-24 bg-white border-b border-[#101C35]/10 bg-blueprint-light">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#244D85] block mb-2">
                Component Categories
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101C35]">
                Precision Component Showcase
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#101C35] text-white"
                      : "bg-[#F7F8FA] text-[#101C35] border border-[#101C35]/15 hover:border-[#F07835]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {visibleItems.map((item, idx) => {
              const spanClass =
                selectedCategory === "All"
                  ? idx % 4 === 0 || idx % 4 === 3
                    ? "md:col-span-7"
                    : "md:col-span-5"
                  : "md:col-span-6";

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setModalIdx(idx)}
                  className={`group text-left bg-[#F7F8FA] border border-[#101C35]/12 hover:border-[#3869E8] transition-colors cursor-pointer flex flex-col ${spanClass}`}
                >
                  <div className="relative">
                    <ImageSlot
                      slotId={item.slotId}
                      aspectClass={spanClass.includes("col-span-7") ? "aspect-[16/10]" : "aspect-[4/3]"}
                      theme="dark"
                    />
                    <span className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#101C35]/90 border border-[#B7C1CF]/25 text-white px-3 py-1 font-mono text-[10px] uppercase tracking-wider group-hover:bg-[#F07835] transition-colors">
                      <Expand className="w-3 h-3" />
                      <span>Inspect</span>
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F07835] block mb-1">
                        {item.category} · {item.process}
                      </span>
                      <h3 className="text-lg font-bold text-[#101C35] group-hover:text-[#3869E8] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#526071] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Documented Customer Portfolio */}
      <section id="customers" className="py-24 bg-[#F7F8FA] scroll-mt-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F07835] block mb-2">
              Documented Customer Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101C35]">
              Our Customers
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#526071] leading-relaxed">
              Organizations documented in Rainbow Precision&apos;s company profile. Display reflects
              established customer relationships without implying formal endorsement.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 border-t border-l border-[#101C35]/10 bg-white mb-12">
            {CUSTOMERS.map((customer) => (
              <div
                key={customer.name}
                className="border-r border-b border-[#101C35]/10 p-6 flex flex-col items-center justify-between gap-4 hover:bg-[#F7F8FA] transition-colors"
              >
                <div
                  className={`h-16 w-full flex items-center justify-center px-3 ${
                    customer.darkBg ? "bg-[#101C35]" : "bg-white"
                  }`}
                >
                  <img
                    src={customer.logo}
                    alt={`${customer.name} logo`}
                    loading="lazy"
                    className="max-h-12 max-w-full w-auto object-contain"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xs sm:text-sm font-bold text-[#101C35]">{customer.name}</h3>
                  {customer.region && (
                    <p className="font-mono text-[10px] text-[#526071] mt-0.5">{customer.region}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <CustomerMarquee />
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
