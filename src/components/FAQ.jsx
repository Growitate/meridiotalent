import React, { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "Do you place candidates on OPT and STEM OPT?",
    a: "Yes. A substantial portion of our candidates are on OPT/STEM OPT. Our recruiter network is briefed on employer preferences and we position your candidacy accordingly.",
  },
  {
    q: "How does H1B transfer support work?",
    a: "We coordinate the operational timeline with your prospective employer and provide interview support, offer negotiation, and start-date planning. For legal filings, we always recommend consulting a licensed immigration attorney.",
  },
  {
    q: "What technologies and roles do you focus on?",
    a: "IT, AI/ML, Cybersecurity, Cloud, DevOps, Data Engineering, SAP, Oracle, Workday, Salesforce, ServiceNow, plus specialized Healthcare/Finance/Banking IT. We do not staff non-tech roles.",
  },
  {
    q: "How long does the process typically take?",
    a: "Our current median time-to-offer is 6 weeks from resume finalization to signed offer. This depends on your target market, visa profile, and interview readiness.",
  },
  {
    q: "Is there a placement fee?",
    a: "Our commercial structure is transparent and depends on service scope. Most enterprise and W2 placements are employer-funded. Consulting engagements are quoted upfront during your consultation.",
  },
  {
    q: "How do you optimize resumes for ATS?",
    a: "We test drafts against 27 real ATS parsers (Workday, Greenhouse, Lever, Taleo, iCIMS, and more), verify keyword parity with your target JDs, and validate formatting on both mobile and desktop recruiter dashboards.",
  },
  {
    q: "Do you offer mock interviews?",
    a: "Yes. Live sessions with former FAANG bar-raisers and Fortune 500 hiring managers. Behavioral, system design, coding, and case interviews — all recorded with written feedback.",
  },
  {
    q: "What is included in LinkedIn optimization?",
    a: "Complete profile rewrite (headline, About, experience bullets), banner design, a 30-day content strategy, and a recruiter-facing keyword audit.",
  },
  {
    q: "Do you help with green card processes?",
    a: "We assist on the employer coordination side — timeline planning, PERM/I-140 tracking, and start-date decisions. Legal filings are handled by attorneys we can refer you to.",
  },
  {
    q: "How is Meridio different from a typical staffing agency?",
    a: "We operate like a Fortune 500 career partner, not a resume-blaster. Every candidate gets a partner-level strategist, a 9-step operating system, and a 3-year post-placement relationship.",
  },
];

const INITIAL_VISIBLE = 4;

export default function FAQ() {
  const [showAll, setShowAll] = useState(false);
  const visibleFaqs = showAll ? FAQS : FAQS.slice(0, INITIAL_VISIBLE);
  const remainingCount = FAQS.length - INITIAL_VISIBLE;

  return (
    <section id="faq" className="section-y relative bg-[#F6F7FC] border-t border-slate-200/80">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <div className="font-display text-[11px] font-bold uppercase tracking-[0.28em] text-[#1F06AC] mb-4">
            07 / Frequently Asked Questions
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-medium leading-[1.08]">
            <span className="ink-text font-medium">Clear answers,</span>{" "}
            <span className="brand-text font-bold">zero ambiguity.</span>
          </h2>
        </div>

        <div className="glass-strong rounded-3xl px-6 md:px-9 py-4 border-t-2 border-t-[#D4A449]/70">
          <Accordion type="single" collapsible className="w-full">
            {visibleFaqs.map((item, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`}>
                <AccordionTrigger className="font-display text-base md:text-lg text-[#0F172A] py-5">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-slate-600 leading-relaxed pb-5">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {remainingCount > 0 && (
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#1F06AC]/20 text-[#1F06AC] hover:bg-[#1F06AC] hover:text-white hover:border-[#1F06AC] font-display text-xs font-bold uppercase tracking-[0.12em] shadow-sm transition-all duration-200"
            >
              <span>{showAll ? "Show Less" : `Show More (${remainingCount})`}</span>
              <CaretDown
                size={15}
                weight="bold"
                className={`transition-transform duration-200 ${showAll ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
