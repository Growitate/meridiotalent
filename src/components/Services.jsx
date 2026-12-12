import React, { useState } from "react";
import { motion } from "framer-motion";
import MobileSwipeGrid from "@/components/MobileSwipeGrid";
import {
  Briefcase,
  Handshake,
  FileText,
  Target,
  LinkedinLogo,
  MegaphoneSimple,
  Rocket,
  ChatCircleDots,
  PresentationChart,
  IdentificationCard,
  Compass,
  ShieldCheck,
  GraduationCap,
  ChartLineUp,
  Sparkle,
  TrendUp,
} from "@phosphor-icons/react";

const SERVICES = [
  {
    icon: Briefcase,
    title: "Full-Time (FTE)",
    desc: "Direct placements with W2 employers across Fortune 500 and high-growth firms.",
    tag: "Placement",
  },
  {
    icon: Handshake,
    title: "Contract & C2H",
    desc: "Contract and Contract-to-Hire roles with vetted vendors and end clients.",
    tag: "Placement",
  },
  {
    icon: FileText,
    title: "Resume Writing",
    desc: "Recruiter-first resumes engineered by former hiring managers.",
    tag: "Branding",
  },
  {
    icon: Target,
    title: "ATS Optimization",
    desc: "Structured for the 27 most common ATS parsers used across the USA.",
    tag: "Branding",
  },
  {
    icon: LinkedinLogo,
    title: "LinkedIn Optimization",
    desc: "12-point framework that turns your profile into an inbound magnet.",
    tag: "Branding",
  },
  {
    icon: MegaphoneSimple,
    title: "Resume Marketing",
    desc: "Targeted outreach to 400+ pre-qualified recruiters in your stack.",
    tag: "Outreach",
  },
  {
    icon: Rocket,
    title: "Job Portal Marketing",
    desc: "Coverage across Dice, Monster, LinkedIn Recruiter, ZipRecruiter and more.",
    tag: "Outreach",
  },
  {
    icon: ChatCircleDots,
    title: "Interview Prep",
    desc: "Behavioral (Amazon LP), system design, and coding drills tailored to your target.",
    tag: "Prep",
  },
  {
    icon: PresentationChart,
    title: "Mock Interviews",
    desc: "Live sessions with recruiters and senior engineers who bar-raise at FAANG.",
    tag: "Prep",
  },
  {
    icon: IdentificationCard,
    title: "Recruiter Outreach",
    desc: "Warm introductions to hiring managers you cannot reach cold.",
    tag: "Outreach",
  },
  {
    icon: Compass,
    title: "Career Guidance",
    desc: "1:1 with a partner-level career strategist. No junior handoffs.",
    tag: "Advisory",
  },
  {
    icon: ShieldCheck,
    title: "H1B Transfer Guidance",
    desc: "Operational playbook and timeline coordination (not legal advice).",
    tag: "Advisory",
  },
  {
    icon: GraduationCap,
    title: "Green Card (PERM/I-140)",
    desc: "Employer-side process coordination and timeline planning.",
    tag: "Advisory",
  },
  {
    icon: ChartLineUp,
    title: "Career Roadmap",
    desc: "3-year progression plan with quarterly OKRs and hiring targets.",
    tag: "Advisory",
  },
  {
    icon: Sparkle,
    title: "Personal Branding",
    desc: "Executive positioning, thought-leadership content, and speaker kits.",
    tag: "Branding",
  },
  {
    icon: TrendUp,
    title: "Long-term Partnership",
    desc: "Alumni network with quarterly check-ins for the next promotion.",
    tag: "Advisory",
  },
];

const FILTERS = ["All", "Placement", "Branding", "Outreach", "Prep", "Advisory"];

export default function Services() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? SERVICES : SERVICES.filter((s) => s.tag === filter);

  return (
    <section id="services" className="section-y relative bg-white border-t border-slate-200/80">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="font-display text-[11px] font-bold uppercase tracking-[0.28em] text-[#1F06AC] mb-4">
          02 / Capabilities
        </div>
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-10">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.06]">
            <span className="ink-text font-medium">Full-stack</span>{" "}
            <span className="brand-text font-bold">career</span>
            <br />
            <span className="ink-text font-medium">infrastructure.</span>
          </h2>

          <div className="flex flex-wrap gap-2 lg:pt-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
                  filter === f
                    ? "bg-[#1F06AC] text-white font-semibold ring-1 ring-[#E5C170]/70 shadow-md shadow-[#1F06AC]/25"
                    : "bg-[#F6F7FC] border border-slate-200 text-slate-600 hover:text-[#1F06AC] hover:border-[#D4A449]/50"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <MobileSwipeGrid
          gridClassName="md:grid-cols-2 lg:grid-cols-4 gap-4"
          resetKey={filter}
          desktopLimit={8}
          desktopMoreLabel="Show More Services"
        >
          {visible.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.02 }}
                className="bg-[#F6F7FC] border border-slate-200/80 card-hover rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-xl bg-white border border-[#D4A449]/40 flex items-center justify-center text-[#1F06AC] shadow-sm">
                      <Icon size={19} weight="duotone" />
                    </div>
                    <span className="font-display text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#9A6E1C] bg-[#D4A449]/15 border border-[#D4A449]/35 px-2.5 py-1 rounded-full">
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-base lg:text-[17px] font-semibold tracking-tight text-[#0F172A] mb-1.5">
                    {s.title}
                  </h3>
                  <p className="font-sans text-[13.5px] text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </MobileSwipeGrid>
      </div>
    </section>
  );
}
