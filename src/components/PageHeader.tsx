import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ImageSlot } from "./ImageSlot";
import { SplitHeadline } from "./SplitHeadline";

export function PageHeader({
  eyebrow,
  titleLines,
  description,
  breadcrumb,
  slotId,
}: {
  eyebrow: string;
  titleLines: string[];
  description: string;
  breadcrumb: string;
  slotId: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#101C35] text-white pt-32 pb-16 sm:pt-36 sm:pb-24 bg-blueprint-dark border-b border-[#B7C1CF]/15">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-xs text-[#B7C1CF] mb-8">
          <Link href="/" className="hover:text-white transition-colors">
            HOME
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#F07835]" />
          <span className="text-white uppercase">{breadcrumb}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#B7C1CF] mb-5">
              <span className="h-[2px] w-6 bg-[#F07835]" />
              <span>{eyebrow}</span>
            </div>

            <SplitHeadline
              lines={titleLines}
              accentLineIndex={titleLines.length > 1 ? titleLines.length - 1 : undefined}
              className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-white"
            />

            <p className="mt-6 text-base sm:text-lg text-[#B7C1CF] leading-relaxed max-w-2xl">
              {description}
            </p>
          </div>

          <div className="lg:col-span-5">
            <ImageSlot slotId={slotId} aspectClass="aspect-[16/10]" theme="dark" />
          </div>
        </div>
      </div>
    </section>
  );
}
