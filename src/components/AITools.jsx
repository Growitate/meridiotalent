import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Target,
  CurrencyDollar,
  Handshake,
  Sparkle,
  ArrowClockwise,
} from "@phosphor-icons/react";
import { toast } from "sonner";
import { apiClient } from "@/lib/api";

const TABS = [
  { id: "ats", label: "ATS Resume Checker", icon: Target },
  { id: "salary", label: "Salary Calculator", icon: CurrencyDollar },
  { id: "match", label: "Job Match", icon: Handshake },
];

export default function AITools() {
  const [tab, setTab] = useState("ats");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [resume, setResume] = useState("");
  const [role, setRole] = useState("Senior Software Engineer");

  const [sRole, setSRole] = useState("Data Engineer");
  const [sYears, setSYears] = useState(5);
  const [sLoc, setSLoc] = useState("New York, NY");
  const [sSkills, setSSkills] = useState("Python, Airflow, AWS, Snowflake");

  const [mResume, setMResume] = useState("");
  const [mJob, setMJob] = useState("");

  const submitAts = async () => {
    if (resume.trim().length < 40) {
      toast.error("Please paste at least 40 characters of resume text.");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const { data } = await apiClient.post("/tools/ats-score", {
        resume_text: resume,
        target_role: role,
      });
      setResult({ type: "ats", data });
      toast.success(`ATS Score: ${data.score}/100`);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Could not analyze resume.");
    } finally {
      setLoading(false);
    }
  };

  const submitSalary = async () => {
    if (!sRole.trim()) {
      toast.error("Please enter a target role.");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const { data } = await apiClient.post("/tools/salary", {
        role: sRole,
        years_experience: Number(sYears),
        location: sLoc,
        skills: sSkills,
      });
      setResult({ type: "salary", data });
      toast.success("Compensation benchmark generated.");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Could not estimate salary.");
    } finally {
      setLoading(false);
    }
  };

  const submitMatch = async () => {
    if (mResume.trim().length < 30 || mJob.trim().length < 30) {
      toast.error("Please paste both resume text and job description.");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const { data } = await apiClient.post("/tools/job-match", {
        resume_text: mResume,
        job_description: mJob,
      });
      setResult({ type: "match", data });
      toast.success(`Match Score: ${data.match_score}/100`);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Could not compute job match.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl bg-[#F6F7FC] border border-slate-200 px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#1F06AC] focus:bg-white transition-colors";

  return (
    <section id="tools" className="section-y relative bg-[#F6F7FC] border-t border-slate-200/80">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#1F06AC] font-semibold mb-4">
              05 / AI Career Intelligence
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-normal leading-[1.05]">
              <span className="ink-text">Instant</span>{" "}
              <span className="brand-text font-semibold">career diagnostics.</span>
            </h2>
          </div>
          <p className="text-sm md:text-base text-slate-600 max-w-md leading-relaxed">
            Test your resume against US ATS parsers, benchmark metro total compensation, or
            score your alignment against any live job description.
          </p>
        </div>

        {/* Tab Bar */}
        <div className="flex flex-wrap gap-3 mb-8">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setTab(t.id);
                  setResult(null);
                }}
                className={`px-5 py-3 rounded-2xl text-xs font-semibold inline-flex items-center gap-2 transition-all ${
                  active
                    ? "bg-[#1F06AC] text-white shadow-lg shadow-[#1F06AC]/25"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-[#1F06AC]/35 hover:text-[#1F06AC]"
                }`}
              >
                <Icon size={16} weight={active ? "fill" : "duotone"} />
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Input Panel */}
          <div className="lg:col-span-6 glass-strong rounded-3xl p-6 md:p-8">
            {tab === "ats" && (
              <div className="space-y-5">
                <Field label="Target US Role">
                  <input
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Senior Data Engineer"
                    className={inputClass}
                  />
                </Field>
                <Field label="Paste Resume Text">
                  <textarea
                    rows={8}
                    value={resume}
                    onChange={(e) => setResume(e.target.value)}
                    placeholder="Paste your experience, skills, and summary bullets here..."
                    className={`${inputClass} resize-none`}
                  />
                </Field>
                <button
                  onClick={submitAts}
                  disabled={loading}
                  className="btn-brand w-full py-3.5 rounded-full text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? (
                    <ArrowClockwise size={16} className="animate-spin" />
                  ) : (
                    <Sparkle size={16} weight="fill" />
                  )}
                  {loading ? "Analyzing ATS Signals..." : "Run ATS Score Check"}
                </button>
              </div>
            )}

            {tab === "salary" && (
              <div className="space-y-5">
                <Field label="Target Role">
                  <input
                    value={sRole}
                    onChange={(e) => setSRole(e.target.value)}
                    className={inputClass}
                  />
                </Field>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Years of Experience">
                    <input
                      type="number"
                      min={0}
                      max={25}
                      value={sYears}
                      onChange={(e) => setSYears(e.target.value)}
                      className={inputClass}
                    />
                  </Field>
                  <Field label="US Metro / Location">
                    <input
                      value={sLoc}
                      onChange={(e) => setSLoc(e.target.value)}
                      className={inputClass}
                    />
                  </Field>
                </div>
                <Field label="Core Technical Skills (comma-separated)">
                  <input
                    value={sSkills}
                    onChange={(e) => setSSkills(e.target.value)}
                    className={inputClass}
                  />
                </Field>
                <button
                  onClick={submitSalary}
                  disabled={loading}
                  className="btn-brand w-full py-3.5 rounded-full text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? (
                    <ArrowClockwise size={16} className="animate-spin" />
                  ) : (
                    <CurrencyDollar size={16} weight="bold" />
                  )}
                  {loading ? "Benchmarking Market Data..." : "Calculate US Compensation"}
                </button>
              </div>
            )}

            {tab === "match" && (
              <div className="space-y-5">
                <Field label="Your Resume Text">
                  <textarea
                    rows={5}
                    value={mResume}
                    onChange={(e) => setMResume(e.target.value)}
                    placeholder="Paste your resume summary & experience..."
                    className={`${inputClass} resize-none`}
                  />
                </Field>
                <Field label="Target Job Description">
                  <textarea
                    rows={5}
                    value={mJob}
                    onChange={(e) => setMJob(e.target.value)}
                    placeholder="Paste the job description requirements..."
                    className={`${inputClass} resize-none`}
                  />
                </Field>
                <button
                  onClick={submitMatch}
                  disabled={loading}
                  className="btn-brand w-full py-3.5 rounded-full text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? (
                    <ArrowClockwise size={16} className="animate-spin" />
                  ) : (
                    <Handshake size={16} weight="bold" />
                  )}
                  {loading ? "Scoring Role Alignment..." : "Analyze Job Match"}
                </button>
              </div>
            )}
          </div>

          {/* Output Panel */}
          <div className="lg:col-span-6 glass rounded-3xl p-6 md:p-8 flex flex-col justify-center">
            {!result ? (
              <div className="text-center py-12 px-4">
                <div className="w-14 h-14 rounded-2xl bg-[#1F06AC]/10 border border-[#1F06AC]/15 flex items-center justify-center text-[#1F06AC] mx-auto mb-5">
                  <Sparkle size={26} weight="duotone" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#0F172A] mb-2">
                  Ready for live analysis
                </h3>
                <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                  Fill out the inputs on the left and run the diagnostic to see real-time
                  US market benchmarks, ATS scoring, and actionable recruiter feedback.
                </p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {result.type === "ats" && <AtsResult d={result.data} />}
                {result.type === "salary" && <SalaryResult d={result.data} />}
                {result.type === "match" && <MatchResult d={result.data} />}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-slate-500 font-semibold mb-2">
        {label}
      </div>
      {children}
    </label>
  );
}

function ScoreRing({ score }) {
  const r = 34;
  const circ = 2 * Math.PI * r;
  const offset = circ - (Math.min(100, Math.max(0, score)) / 100) * circ;
  return (
    <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={r} fill="none" stroke="#E2E8F0" strokeWidth="6" />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke="#1F06AC"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-2xl font-bold text-[#1F06AC]">{score}</span>
        <span className="text-[9px] font-mono uppercase text-slate-400">/ 100</span>
      </div>
    </div>
  );
}

function AtsResult({ d }) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-5 pb-5 border-b border-slate-200/80">
        <ScoreRing score={d.score} />
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#1F06AC] font-semibold">
            ATS Diagnostic Verdict
          </div>
          <div className="font-display text-lg font-semibold text-[#0F172A] mt-1">{d.verdict}</div>
        </div>
      </div>
      <Bloc title="Key Strengths" items={d.strengths} tone="brand" />
      <Bloc title="Priority Improvements" items={d.improvements} tone="slate" />
      {d.missing_keywords?.length > 0 && (
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-slate-500 font-semibold mb-2">
            High-Signal Missing Keywords
          </div>
          <div className="flex flex-wrap gap-2">
            {d.missing_keywords.map((kw) => (
              <span
                key={kw}
                className="text-xs font-mono px-2.5 py-1 rounded-full bg-[#1F06AC]/10 border border-[#1F06AC]/20 text-[#1F06AC]"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      )}
      <Bloc title="Recruiter Tips" items={d.recruiter_tips} tone="slate" />
    </div>
  );
}

function SalaryResult({ d }) {
  const fmt = (n) => `$${Number(n || 0).toLocaleString()}`;
  return (
    <div className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-4 pb-5 border-b border-slate-200/80">
        <div className="rounded-2xl bg-[#F6F7FC] border border-slate-200 p-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500">
            Base Salary Band
          </div>
          <div className="font-display text-2xl font-bold text-[#0F172A] mt-1">
            {fmt(d.base_min)} – {fmt(d.base_max)}
          </div>
          <div className="text-xs text-[#1F06AC] font-medium mt-1">
            Median: {fmt(d.base_median)}
          </div>
        </div>
        <div className="rounded-2xl bg-[#1F06AC] text-white p-4 shadow-lg shadow-[#1F06AC]/20">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/75">
            Total Compensation
          </div>
          <div className="font-display text-2xl font-bold text-white mt-1">
            {fmt(d.total_comp_min)} – {fmt(d.total_comp_max)}
          </div>
          <div className="text-xs text-white/80 mt-1">Base + Bonus + Equity</div>
        </div>
      </div>

      {d.market_insight && (
        <p className="text-sm text-slate-600 leading-relaxed">{d.market_insight}</p>
      )}

      {d.top_paying_companies?.length > 0 && (
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-slate-500 font-semibold mb-2">
            Top Paying US Employers
          </div>
          <div className="flex flex-wrap gap-2">
            {d.top_paying_companies.map((c) => (
              <span
                key={c}
                className="text-xs px-3 py-1 rounded-full bg-[#F6F7FC] border border-slate-200 text-slate-700 font-medium"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      )}

      <Bloc title="Negotiation Playbook" items={d.negotiation_tips} tone="brand" />
    </div>
  );
}

function MatchResult({ d }) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-5 pb-5 border-b border-slate-200/80">
        <ScoreRing score={d.match_score} />
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#1F06AC] font-semibold">
            Role Alignment Score
          </div>
          <div className="font-display text-lg font-semibold text-[#0F172A] mt-1">{d.verdict}</div>
        </div>
      </div>
      <Bloc title="Matching Skills" items={d.matching_skills} tone="brand" />
      <Bloc title="Gaps" items={d.gaps} tone="slate" />
      <Bloc title="Recommended Actions" items={d.recommended_actions} tone="brand" />
    </div>
  );
}

function Bloc({ title, items, tone }) {
  if (!items?.length) return null;
  const dotColor = tone === "brand" ? "#1F06AC" : "#64748B";
  return (
    <div>
      <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-slate-500 font-semibold mb-2">
        {title}
      </div>
      <ul className="space-y-2">
        {items.map((it, i) => (
          <li key={i} className="text-sm text-slate-700 flex gap-2 leading-relaxed">
            <span
              className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
              style={{ background: dotColor }}
            />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
