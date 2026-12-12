import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Profile Review",
    body: "Deep dive into your background, visa timeline, target roles, and career aspirations. 60 min working session.",
  },
  {
    n: "02",
    title: "Resume Enhancement",
    body: "Architecture rebuild by a senior writer. ATS-tested across 27 parsers. Two revisions included.",
  },
  {
    n: "03",
    title: "LinkedIn Optimization",
    body: "Full profile rewrite, banner design, headline framework, and inbound content strategy.",
  },
  {
    n: "04",
    title: "Resume Marketing",
    body: "Distribution to 400+ vetted recruiters aligned to your stack, location, and visa profile.",
  },
  {
    n: "05",
    title: "Interview Preparation",
    body: "Behavioral (STAR), system design, coding, and case walkthroughs tailored to target companies.",
  },
  {
    n: "06",
    title: "Job Applications",
    body: "Concierge apply-out on Dice, LinkedIn, portal-direct, and referral channels every 24 hours.",
  },
  {
    n: "07",
    title: "Interview Scheduling",
    body: "Calendar coordination, prep briefings the night before, and post-interview debriefs.",
  },
  {
    n: "08",
    title: "Offer Support",
    body: "Compensation benchmarking, negotiation scripts, counter-offer strategy, start-date planning.",
  },
  {
    n: "09",
    title: "Career Growth",
    body: "Quarterly check-ins for 3 years. Promotion prep, salary reviews, and next-move planning.",
  },
];

const EASE = [0.22, 1, 0.36, 1];

export default function Process() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 62%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      className="section-y relative bg-[#F6F7FC] border-t border-slate-200/80 overflow-x-clip"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center max-w-2xl mx-auto mb-10 md:mb-12"
        >
          <div className="font-display text-[11px] font-bold uppercase tracking-[0.28em] text-[#1F06AC] mb-4">
            03 / Process
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-medium leading-[1.08]">
            <span className="ink-text font-medium">The 9-step</span>{" "}
            <span className="brand-text font-bold">MERIDIO Method.</span>
          </h2>
          <p className="mt-4 text-sm md:text-base text-slate-600 leading-relaxed">
            A repeatable, transparent operating system for USA career transitions. Trusted by
            2,800+ professionals across enterprise clients nationwide.
          </p>
        </motion.div>

        {/* Vertical Alternating Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Base Track Spine */}
          <div
            className="absolute left-1/2 top-4 bottom-4 w-[2px] -translate-x-1/2 z-0 rounded-full"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(31, 6, 172, 0.14) 6%, rgba(31, 6, 172, 0.14) 94%, transparent 100%)",
            }}
          />

          {/* Live Scroll-Progress Glowing Spine */}
          <motion.div
            style={{
              scaleY: lineScale,
              transformOrigin: "top",
              background:
                "linear-gradient(180deg, #38BDF8 0%, #1F06AC 62%, #D4A449 100%)",
              boxShadow: "0 0 12px rgba(212, 164, 73, 0.4)",
            }}
            className="absolute left-1/2 top-4 bottom-4 w-[2px] -translate-x-1/2 z-0 rounded-full will-change-transform"
          />

          <div className="space-y-5 md:space-y-6">
            {STEPS.map((step, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={step.n}
                  className={`relative grid items-center ${
                    isLeft
                      ? "grid-cols-[1fr_20px_58px] sm:grid-cols-[1fr_32px_84px]"
                      : "grid-cols-[58px_20px_1fr] sm:grid-cols-[84px_32px_1fr]"
                  } md:grid-cols-[1fr_72px_1fr]`}
                >
                  {/* Left Column */}
                  <div className="min-w-0 relative z-10">
                    {isLeft ? (
                      <motion.div
                        initial={{ opacity: 0, x: -34, scale: 0.96 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        viewport={{ once: false, amount: 0.22 }}
                        transition={{ duration: 0.55, ease: EASE }}
                        className="bg-white border border-[#1F06AC]/[0.12] shadow-[0_8px_28px_-12px_rgba(31,6,172,0.12)] card-hover rounded-2xl p-4 sm:p-5 text-left relative overflow-hidden"
                      >
                        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#1F06AC] via-[#2563EB] to-[#D4A449]" />
                        <span className="inline-block font-display text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.22em] text-[#1F06AC] bg-[#1F06AC]/[0.08] px-2.5 sm:px-3 py-1 rounded-full mb-2.5 sm:mb-3.5">
                          Step {step.n}
                        </span>
                        <h3 className="font-display text-base sm:text-lg md:text-xl font-semibold tracking-tight text-[#0F172A] mb-1.5 sm:mb-2">
                          {step.title}
                        </h3>
                        <p className="font-sans text-[13px] sm:text-sm text-slate-600 leading-relaxed">
                          {step.body}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, x: -18, scale: 0.86 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        viewport={{ once: false, amount: 0.22 }}
                        transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
                        className="flex justify-end pr-2 sm:pr-4 md:pr-6"
                      >
                        <span className="font-display text-[38px] sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#1F06AC]/[0.28] select-none leading-none">
                          {step.n}
                        </span>
                      </motion.div>
                    )}
                  </div>

                  {/* Timeline Node */}
                  <div className="flex items-center justify-center relative z-10">
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: false, amount: 0.35 }}
                      transition={{ type: "spring", stiffness: 420, damping: 22 }}
                      className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-[#1F06AC] dot-glow ring-4 ring-[#F6F7FC]"
                    />
                  </div>

                  {/* Right Column */}
                  <div className="min-w-0 relative z-10">
                    {!isLeft ? (
                      <motion.div
                        initial={{ opacity: 0, x: 34, scale: 0.96 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        viewport={{ once: false, amount: 0.22 }}
                        transition={{ duration: 0.55, ease: EASE }}
                        className="bg-white border border-[#1F06AC]/[0.12] shadow-[0_8px_28px_-12px_rgba(31,6,172,0.12)] card-hover rounded-2xl p-4 sm:p-5 text-left relative overflow-hidden"
                      >
                        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#1F06AC] via-[#2563EB] to-[#D4A449]" />
                        <span className="inline-block font-display text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.22em] text-[#1F06AC] bg-[#1F06AC]/[0.08] px-2.5 sm:px-3 py-1 rounded-full mb-2.5 sm:mb-3.5">
                          Step {step.n}
                        </span>
                        <h3 className="font-display text-base sm:text-lg md:text-xl font-semibold tracking-tight text-[#0F172A] mb-1.5 sm:mb-2">
                          {step.title}
                        </h3>
                        <p className="font-sans text-[13px] sm:text-sm text-slate-600 leading-relaxed">
                          {step.body}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, x: 18, scale: 0.86 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        viewport={{ once: false, amount: 0.22 }}
                        transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
                        className="flex justify-start pl-2 sm:pl-4 md:pl-6"
                      >
                        <span className="font-display text-[38px] sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#1F06AC]/[0.28] select-none leading-none">
                          {step.n}
                        </span>
                      </motion.div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
