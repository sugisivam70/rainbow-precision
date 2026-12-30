"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { COMPANY, NAV_LINKS } from "@/data/company";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/" || pathname === "";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Transparent / frosted Midnight Navy over dark heroes; crisp pure white pill when scrolled
  const useLightPill = scrolled;
  const isDarkHeroTop = !scrolled && (isHome || pathname !== "/");

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header
      className={`fixed left-0 right-0 z-[60] transition-all duration-300 px-3 sm:px-6 lg:px-8 ${
        scrolled ? "top-2.5" : "top-4"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`relative z-50 mx-auto max-w-[1360px] rounded-full transition-all duration-300 border ${
          useLightPill
            ? "bg-white/95 backdrop-blur-xl border-[#101C35]/10 shadow-[0_12px_36px_rgba(16,28,53,0.10)]"
            : "bg-[#101C35]/55 backdrop-blur-xl border-[#B7C1CF]/20"
        }`}
      >
        <div className="flex items-center justify-between pl-4 pr-2.5 sm:pl-6 sm:pr-3 h-14 lg:h-16 gap-4">
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F07835] rounded-full"
            aria-label="Rainbow Precision Home"
          >
            <img
              src={
                useLightPill
                  ? "/images/logo/rainbow-precision-logo.webp"
                  : "/images/logo/rainbow-precision-logo-dark.webp"
              }
              alt="Rainbow Precision — Aerospace Machine Components"
              className="h-8 sm:h-12 w-auto object-contain transition-opacity duration-200"
            />
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`group relative px-3.5 py-2 text-[13px] font-semibold tracking-tight rounded-full transition-colors whitespace-nowrap inline-block ${
                      useLightPill
                        ? active
                          ? "text-[#244D85]"
                          : "text-[#171C25] hover:text-[#244D85]"
                        : active
                        ? "text-white"
                        : "text-[#B7C1CF] hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full transition-transform duration-300 origin-left ${
                        active
                          ? "scale-x-100 bg-[#F07835]"
                          : "scale-x-0 group-hover:scale-x-100 bg-[#3869E8]"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <Link
              href="/contact/"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#F07835] hover:bg-[#D96220] text-white text-xs font-bold tracking-wider uppercase px-5 py-2.5 transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>GET A QUOTE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border transition-colors ${
                useLightPill && !mobileOpen
                  ? "border-[#101C35]/15 text-[#101C35] hover:bg-[#F7F8FA]"
                  : isDarkHeroTop || mobileOpen
                  ? "border-[#B7C1CF]/25 text-white hover:bg-white/10"
                  : "border-[#101C35]/15 text-[#101C35]"
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Full-Screen Midnight Navy Mobile Drawer (UMA Enterprise Style) */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-[#101C35] text-white flex flex-col justify-between pt-24 pb-10 px-6 transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col divide-y divide-[#B7C1CF]/15">
          {NAV_LINKS.map((item, idx) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between py-4 text-xl font-bold tracking-tight transition-colors ${
                  active ? "text-[#F07835]" : "text-white hover:text-[#B7C1CF]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#3869E8]">0{idx + 1}</span>
                  <span>{item.label}</span>
                </span>
                <ArrowRight className="w-4 h-4 text-[#F07835]" />
              </Link>
            );
          })}
        </div>

        <div className="space-y-4 pt-6 border-t border-[#B7C1CF]/15">
          <div className="flex items-center justify-between text-xs text-[#B7C1CF]">
            <span>{COMPANY.phone}</span>
            <span>Peenya 2nd Stage, Bengaluru</span>
          </div>
          <Link
            href="/contact/"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F07835] hover:bg-[#D96220] text-white text-sm font-bold uppercase tracking-wider py-3.5"
          >
            <span>GET A QUOTE</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
