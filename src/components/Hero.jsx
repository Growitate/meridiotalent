import React, { useCallback, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  TrendUp,
  GlobeHemisphereWest,
  CheckCircle,
} from "@phosphor-icons/react";
import AuroraShader from "@/components/ui/AuroraShader";

const METRICS = [
  { label: "2,847+ Placements", sub: "Across Fortune 500 & High-Growth Tech", icon: CheckCircle },
  { label: "94% Success Rate", sub: "Offer conversion within 90 days", icon: TrendUp },
  { label: "24 Countries Served", sub: "Global talent placed across the USA", icon: GlobeHemisphereWest },
];

export default function Hero() {
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const handleWebglUnavailable = useCallback(() => setWebglUnavailable(true), []);

  return (
    <section
      className="relative min-h-[100svh] sm:min-h-0 lg:min-h-[min(100svh,720px)] flex items-center pt-[108px] pb-[72px] sm:pt-28 sm:pb-14 lg:pt-24 lg:pb-12 overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(135deg, #0B1B3F 0%, #102654 48%, #16336B 82%, #0E224A 100%)",
      }}
    >
      {/* Animated WebGL Aurora Borealis background */}
      {!webglUnavailable && (
        <AuroraShader
          flowSpeed={0.36}
          colorIntensity={0.76}
          noiseLayers={4.0}
          mouseInfluence={0.22}
          onUnavailable={handleWebglUnavailable}
        />
      )}

      {/* Mobile-only softly blurred office photo blended over the aurora (full fallback if WebGL is unavailable) */}
      <div
        className="pointer-events-none absolute inset-0 lg:hidden overflow-hidden"
        aria-hidden="true"
      >
        <img
          src="/hero-visual.jpg"
          alt=""
          className={`w-full h-full object-cover object-[center_28%] scale-105 blur-[2.5px] ${
            webglUnavailable ? "opacity-45" : "opacity-[0.22]"
          }`}
        />
        <div
          className="absolute inset-0"
          style={{
            background: webglUnavailable
              ? "linear-gradient(180deg, rgba(11, 27, 63, 0.72) 0%, rgba(16, 38, 84, 0.55) 42%, rgba(11, 27, 63, 0.88) 100%)"
              : "linear-gradient(180deg, rgba(5, 13, 36, 0.18) 0%, rgba(11, 27, 63, 0.12) 45%, rgba(5, 13, 36, 0.42) 100%)",
          }}
        />
      </div>

      {/* Targeted readability overlay so white & gold hero text always stays crisp over the aurora */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 26% 52%, rgba(4, 10, 28, 0.52) 0%, rgba(4, 10, 28, 0.26) 58%, rgba(4, 10, 28, 0.14) 100%)",
        }}
      />

      {/* Subtle architectural grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56, 189, 248, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.14) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage: "radial-gradient(ellipse 80% 75% at 55% 48%, black 15%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 75% at 55% 48%, black 15%, transparent 80%)",
        }}
      />

      {/* Luminous flowing blue wave arc */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroWave" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C49134" stopOpacity="0" />
            <stop offset="35%" stopColor="#D4A449" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#F6E2A1" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#E5C170" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60 560 C 260 660, 560 640, 820 420 C 1020 250, 1240 280, 1500 380"
          stroke="url(#heroWave)"
          strokeWidth="2.5"
        />
        <path
          d="M-60 595 C 290 695, 590 665, 850 450 C 1050 285, 1260 315, 1500 410"
          stroke="url(#heroWave)"
          strokeWidth="1.2"
          opacity="0.5"
        />
      </svg>

      {/* Ambient Sapphire & Warm Gold Glows */}
      <div
        className="orb w-[520px] h-[520px] -top-36 right-[-5%]"
        style={{ background: "radial-gradient(circle, rgba(229, 193, 112, 0.2), transparent 70%)" }}
      />
      <div
        className="orb w-[440px] h-[440px] bottom-[-140px] left-[6%]"
        style={{ background: "radial-gradient(circle, rgba(37, 99, 235, 0.24), transparent 70%)" }}
      />

      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 min-w-0 text-left">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-[clamp(2.15rem,9vw,2.65rem)] sm:text-5xl md:text-[52px] lg:text-[56px] xl:text-[62px] font-light leading-[1.08] tracking-tight"
            >
              <span className="text-white font-light">Build Your Career.</span>
              <br />
              <span
                className="font-semibold bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #F6E2A1 0%, #E5C170 48%, #C99738 100%)",
                }}
              >
                Secure Your Future.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-4 sm:mt-5 text-[15px] sm:text-base lg:text-[16.5px] text-white/95 max-w-2xl leading-relaxed [text-shadow:0_1px_12px_rgba(4,12,34,0.7)]"
            >
              Partner-level US tech career acceleration combining{" "}
              <span className="text-[#F3D78E] font-bold">
                strategic job search, professional branding, interview preparation,
              </span>{" "}
              and direct recruiter access for international and domestic technology professionals.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <a
                href="#contact"
                className="px-6 sm:px-9 py-3.5 sm:py-[18px] rounded-full text-[12.5px] sm:text-sm font-display font-extrabold uppercase tracking-[0.1em] text-[#081430] inline-flex items-center justify-center gap-2 sm:gap-2.5 transition-all hover:-translate-y-0.5 hover:brightness-105 text-center shadow-[0_12px_28px_-8px_rgba(229,193,112,0.42)]"
                style={{
                  background: "linear-gradient(90deg, #C89632 0%, #E5C170 50%, #F6E2A1 100%)",
                }}
              >
                Start Your Strategy Session
                <ArrowRight size={16} weight="bold" className="shrink-0" />
              </a>
            </motion.div>

            {/* Key stats */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-7 sm:mt-8 lg:mt-9 grid sm:grid-cols-3 gap-3 sm:gap-3.5"
            >
              {METRICS.map((m) => {
                const Icon = m.icon;
                return (
                  <div
                    key={m.label}
                    className="rounded-2xl px-4 py-3.5 sm:p-4 border border-[#E5C170]/35 hover:border-[#F6E2A1]/70 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_0_rgba(246,226,161,0.38),0_12px_32px_-12px_rgba(4,12,34,0.65)] hover:-translate-y-0.5 transition-all duration-300"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(229, 193, 112, 0.14) 0%, rgba(37, 99, 235, 0.14) 55%, rgba(11, 27, 63, 0.34) 100%)",
                    }}
                  >
                    <div className="flex items-center gap-2 text-[#F6E2A1] font-display font-semibold text-[15px] sm:text-base leading-tight">
                      <Icon size={18} weight="duotone" className="text-[#E5C170] shrink-0" />
                      {m.label}
                    </div>
                    <p className="text-xs text-white/90 mt-1 leading-snug">{m.sub}</p>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right Editorial Visual (desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block lg:col-span-5 min-w-0"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#E5C170]/50 shadow-[0_24px_60px_-16px_rgba(4,12,34,0.75),0_0_0_1px_rgba(246,226,161,0.12)] bg-[#0E224A] aspect-[4/4.2] max-h-[430px] xl:max-h-[465px] w-full mx-auto">
              <div className="pointer-events-none absolute top-0 inset-x-0 h-[2px] z-10 bg-gradient-to-r from-transparent via-[#F6E2A1]/85 to-transparent" />
              <img
                src="/hero-visual.jpg"
                alt="Senior US technology career partners collaborating in a modern high-rise office"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(11, 27, 63, 0.08) 0%, rgba(11, 27, 63, 0.0) 55%, rgba(11, 27, 63, 0.55) 100%)",
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
