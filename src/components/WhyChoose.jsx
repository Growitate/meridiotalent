import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Strategy,
  FileCode,
  UsersFour,
  Network,
  Path,
  Lightning,
  Sparkle,
  ClockCounterClockwise,
} from "@phosphor-icons/react";

const REASONS = [
  {
    icon: Strategy,
    title: "Personalized Strategy",
    desc: "No templates. Every candidate gets a partner-level positioning strategy.",
  },
  {
    icon: FileCode,
    title: "ATS Optimized",
    desc: "Tested across 27 parsers including Workday, Taleo, Greenhouse, Lever.",
  },
  {
    icon: UsersFour,
    title: "Expert Recruiters",
    desc: "Team of ex-FAANG recruiters and Fortune 500 hiring managers.",
  },
  {
    icon: Network,
    title: "Industry Network",
    desc: "62 active enterprise partnerships. 400+ warm recruiter relationships.",
  },
  {
    icon: Path,
    title: "End-to-End Guidance",
    desc: "From resume audit to offer signature — one accountable career partner.",
  },
  {
    icon: Lightning,
    title: "Fast Communication",
    desc: "Same-day WhatsApp support during active job search. No ticket queues.",
  },
  {
    icon: Sparkle,
    title: "Professional Branding",
    desc: "Resume + LinkedIn + portfolio + interview narrative — one voice.",
  },
  {
    icon: ClockCounterClockwise,
    title: "Long-term Planning",
    desc: "Quarterly career reviews for the next 3 years post-placement.",
  },
];

function Counter({ to, suffix = "", duration = 1200 }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) {
      setN(0);
      return;
    }
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setN(Math.round(eased * to));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

const STATS = [
  { to: 2847, suffix: "+", label: "US Tech Placements" },
  { to: 94, suffix: "%", label: "Offer Conversion Rate" },
  { to: 400, suffix: "+", label: "Active Recruiter Partners" },
  { to: 38, suffix: "%", label: "Avg. Compensation Lift" },
];

export default function WhyChoose() {
  return (
    <section id="why-us" className="section-y relative bg-[#F6F7FC]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="font-display text-[11px] font-bold uppercase tracking-[0.28em] text-[#1F06AC] mb-4">
          01 / Why Meridio
        </div>
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-9">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.06]">
            <span className="ink-text font-medium">Built like a</span>{" "}
            <span className="brand-text font-bold">Fortune 500</span>
            <br />
            <span className="ink-text font-medium">career partner.</span>
          </h2>
          <p className="text-sm md:text-base text-slate-600 max-w-md leading-relaxed lg:pt-1">
            Traditional staffing firms blast generic resumes into black holes. We engineer
            high-signal positioning, direct outreach, and bar-raiser interview readiness.
          </p>
        </div>

        {/* Counter Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-6">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="glass rounded-2xl p-4 sm:p-5 relative overflow-hidden border-t-2 border-t-[#D4A449]/70"
            >
              <div className="font-display text-3xl md:text-4xl font-bold text-[#1F06AC]">
                <Counter to={s.to} suffix={s.suffix} />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mt-2">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* 8 Reasons Grid (2-per-row on mobile, 4-per-row on desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="glass card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between min-w-0"
              >
                <div>
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#1F06AC]/10 to-[#D4A449]/15 border border-[#D4A449]/40 flex items-center justify-center text-[#1F06AC] mb-3.5 sm:mb-4">
                    <Icon size={20} weight="duotone" className="sm:w-[22px] sm:h-[22px]" />
                  </div>
                  <h3 className="font-display text-[15px] sm:text-lg font-semibold text-[#0F172A] leading-snug mb-1.5 sm:mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
