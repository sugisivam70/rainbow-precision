import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { COMPANY, NAV_LINKS } from "@/data/company";

export function Footer() {
  return (
    <footer className="bg-[#101C35] text-[#B7C1CF] border-t border-[#B7C1CF]/15 bg-blueprint-dark">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#B7C1CF]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <img
                src="/images/logo/rainbow-precision-logo-dark.webp"
                alt="Rainbow Precision — Aerospace Machine Components"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#B7C1CF] leading-relaxed max-w-sm">
              Precision engineering and CNC manufacturing partner in Peenya 2nd Stage, Bengaluru.
              12 CNC machining centres serving aerospace, automobile, automation, defence,
              electronics, and hydraulics.
            </p>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[#B7C1CF]/20 text-[11px] font-mono uppercase tracking-wider text-white">
              <span className="h-1.5 w-1.5 bg-[#F07835]" />
              <span>12 CNC Centres · Peenya, Bengaluru</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F07835]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-[#B7C1CF] hover:text-white transition-colors group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#F07835] transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F07835]">
              Machining
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B7C1CF]">
              <li>5-Axis UMC-MILL</li>
              <li>4-Axis VMC-MILL</li>
              <li>3-Axis VMC-MILL</li>
              <li>CNC Turning & Engraving</li>
              <li>CMM & VMM Metrology</li>
              <li>Mastercam & SolidWorks</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F07835]">
              Facility Address
            </h3>
            <ul className="space-y-3.5 text-sm text-[#B7C1CF]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F07835] shrink-0 mt-1" />
                <a
                  href={COMPANY.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors leading-relaxed"
                >
                  {COMPANY.addressLines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#F07835] shrink-0" />
                <a href={COMPANY.phoneHref} className="hover:text-white transition-colors font-medium">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#F07835] shrink-0" />
                <a href={COMPANY.emailHref} className="hover:text-white transition-colors break-all">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 pb-12 sm:pb-6 sm:pr-40 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#B7C1CF]/80">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. Founder & CEO: {COMPANY.founder}.
          </p>
          <p>BUILT TO CUSTOMER DRAWINGS (DWG) · DOMESTIC & EXPORT INCOTERMS</p>
        </div>
      </div>
    </footer>
  );
}
