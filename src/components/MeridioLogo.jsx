import React from "react";

export default function MeridioLogo({ size = "md" }) {
  const isLg = size === "lg";
  const isSm = size === "sm";

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 group select-none min-w-0">
      <img
        src="/meridio-logo.png?v=2"
        alt="Meridio Talent LLC"
        className={`${
          isLg
            ? "h-10 sm:h-11"
            : isSm
            ? "h-7 sm:h-8"
            : "h-8 sm:h-9"
        } w-auto object-contain shrink-0 transition-transform duration-300 group-hover:scale-105`}
      />
      <span
        className={`${
          isSm ? "h-6" : "h-7 sm:h-8"
        } w-px bg-white/40 shrink-0`}
        aria-hidden="true"
      />
      <div className="leading-none min-w-0">
        <div
          className={`font-display font-bold ${
            isLg
              ? "text-[17px] sm:text-[21px]"
              : isSm
              ? "text-[13.5px] sm:text-[16px]"
              : "text-[14.5px] sm:text-[18.5px]"
          } tracking-[0.05em] flex items-baseline gap-1 sm:gap-1.5 whitespace-nowrap`}
        >
          <span className="text-white">MERIDIO</span>
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #F6E2A1 0%, #DFB55B 52%, #C49134 100%)",
            }}
          >
            TALENT
          </span>
          <span className="text-white">LLC</span>
        </div>
        <div
          className={`font-display font-medium uppercase tracking-[0.11em] sm:tracking-[0.15em] text-white/85 whitespace-nowrap ${
            isLg
              ? "text-[8.5px] sm:text-[10px] mt-1 sm:mt-1.5"
              : isSm
              ? "text-[7px] sm:text-[8px] mt-0.5"
              : "text-[7.5px] sm:text-[9px] mt-1"
          }`}
        >
          IT &amp; NON-IT STAFFING SOLUTIONS
        </div>
      </div>
    </div>
  );
}
