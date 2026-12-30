import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[82vh] flex items-center justify-center bg-[#101C35] text-white pt-28 pb-20 px-4 bg-blueprint-dark">
      <div className="max-w-xl w-full text-center space-y-6 border border-[#B7C1CF]/20 bg-[#172E52]/65 p-8 sm:p-12">
        <div className="inline-flex items-center justify-center h-14 w-14 border border-[#F07835]/50 text-[#F07835] mx-auto">
          <Compass className="w-7 h-7" />
        </div>
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.28em] text-[#F07835]">
            Error 404 · Route Not Found
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">Page Not Found</h1>
          <p className="text-sm sm:text-base text-[#B7C1CF] mt-3 leading-relaxed">
            The requested route does not exist. Return to the Rainbow Precision homepage or explore
            our CNC capabilities and 12-machine inventory.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#F07835] hover:bg-[#D96220] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/infrastructure/"
            className="inline-flex items-center gap-2 rounded-full border border-[#B7C1CF]/30 hover:border-white text-white text-xs font-bold uppercase tracking-wider px-5 py-3 transition-colors"
          >
            <span>12-Machine Inventory</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
