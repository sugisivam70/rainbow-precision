import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { MagneticButton } from "./MagneticButton";

export function QuoteCtaBanner({
  title = "HAVE A PRECISION ENGINEERING REQUIREMENT?",
  subtitle = "Let's transform your engineering requirements into precision-manufactured components.",
  ctaLabel = "START YOUR PROJECT",
}: {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#101C35] text-white py-20 sm:py-28 bg-blueprint-dark border-t border-[#B7C1CF]/15">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_50%,rgba(56,105,232,0.16),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#B7C1CF] mb-4">
            <span className="h-[2px] w-6 bg-[#F07835]" />
            <span>RAINBOW PRECISION · PEENYA 2ND STAGE, BENGALURU</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#B7C1CF] leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <MagneticButton>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F07835] hover:bg-[#D96220] text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-4 transition-colors"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </MagneticButton>
          <a
            href={COMPANY.phoneHref}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#B7C1CF]/30 hover:border-white text-white font-semibold text-xs sm:text-sm px-6 py-4 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#F07835]" />
            <span>{COMPANY.phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
