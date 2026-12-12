import React from "react";
import Marquee from "react-fast-marquee";
import { TECH_LOGOS } from "@/lib/site";
import TechLogoIcon from "@/components/TechLogoIcon";

export default function LogoMarquee() {
  return (
    <section className="py-4 border-y border-slate-200/80 bg-white">
      <Marquee gradient gradientColor="#FFFFFF" gradientWidth={80} speed={54} pauseOnHover>
        {TECH_LOGOS.map((logo) => (
          <div
            key={logo}
            className="logo-tile inline-flex items-center gap-2.5 text-base md:text-lg text-[#1E293B] hover:text-[#1F06AC] transition-colors duration-200 cursor-default"
          >
            <TechLogoIcon name={logo} />
            <span>{logo}</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
