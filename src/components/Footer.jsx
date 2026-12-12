import React from "react";
import { COMPANY, NAV_LINKS } from "@/lib/site";
import MeridioLogo from "@/components/MeridioLogo";

export default function Footer() {
  return (
    <footer className="bg-[#00004B] text-white pt-16 pb-24 sm:pb-12 border-t border-[#E5C170]/35">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-12 border-b border-white/15">
          <div className="max-w-md">
            <div className="mb-5">
              <MeridioLogo size="md" />
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              {COMPANY.tagline} Partner-level US technology career acceleration, branding,
              interview coaching, and enterprise placement strategy.
            </p>
            <div className="mt-5 text-xs text-white/70 space-y-1">
              <div>{COMPANY.address}</div>
              <div>{COMPANY.email} · {COMPANY.whatsappDisplay}</div>
              <div>{COMPANY.hours}</div>
            </div>
          </div>

          <div className="md:min-w-[180px]">
            <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#E5C170] mb-4">
              Navigation
            </div>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/85 hover:text-[#E5C170] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/70 text-center md:text-left">
          <div>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</div>
          <div>
            Built by{" "}
            <a
              href="https://growitate.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-bold uppercase tracking-[0.08em] text-[#E5C170] hover:text-[#F6E2A1] transition-colors"
            >
              GROWITATE
            </a>
          </div>
          <div>Career &amp; operational placement advisory — not legal immigration counsel.</div>
        </div>
      </div>
    </footer>
  );
}
