import React, { useEffect, useRef, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const placementByMonth = [
  { m: "Aug", v: 178 },
  { m: "Sep", v: 212 },
  { m: "Oct", v: 264 },
  { m: "Nov", v: 298 },
  { m: "Dec", v: 322 },
  { m: "Jan", v: 356 },
  { m: "Feb", v: 412 },
];

const salaryUplift = [
  { m: "Aug", v: 22, color: "#93C5FD" },
  { m: "Sep", v: 26, color: "#60A5FA" },
  { m: "Oct", v: 31, color: "#3B82F6" },
  { m: "Nov", v: 33, color: "#2563EB" },
  { m: "Dec", v: 36, color: "#1D4ED8" },
  { m: "Jan", v: 37, color: "#2A15C8" },
  { m: "Feb", v: 38, color: "#1F06AC" },
];

const topDomains = [
  { name: "AI/ML", v: 24, from: "#1F06AC", to: "#3B28CC" },
  { name: "Cloud", v: 22, from: "#1D4ED8", to: "#3B82F6" },
  { name: "Data Eng", v: 18, from: "#2563EB", to: "#60A5FA" },
  { name: "Cyber", v: 14, from: "#3B82F6", to: "#60A5FA" },
  { name: "DevOps", v: 12, from: "#60A5FA", to: "#93C5FD" },
  { name: "SAP/Oracle", v: 10, from: "#7DB4FC", to: "#BFDBFE" },
];

const cities = [
  { name: "San Francisco Bay Area", v: 412, from: "#1F06AC", to: "#3730A3" },
  { name: "New York / NJ", v: 386, from: "#1E40AF", to: "#2563EB" },
  { name: "Seattle / Bellevue", v: 298, from: "#1D4ED8", to: "#3B82F6" },
  { name: "Austin / Dallas", v: 274, from: "#2563EB", to: "#60A5FA" },
  { name: "Chicago", v: 188, from: "#3B82F6", to: "#93C5FD" },
  { name: "Atlanta", v: 152, from: "#60A5FA", to: "#BFDBFE" },
];

const tooltipStyle = {
  backgroundColor: "#FFFFFF",
  border: "1px solid rgba(31, 6, 172, 0.2)",
  borderRadius: "12px",
  color: "#0F172A",
  fontSize: "12px",
  boxShadow: "0 10px 24px -8px rgba(15, 23, 42, 0.12)",
};

export default function SuccessDashboard() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [playKey, setPlayKey] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          setPlayKey((k) => k + 1);
        } else {
          setInView(false);
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="success"
      className="section-y relative bg-white border-t border-slate-200/80"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="font-display text-[11px] font-bold uppercase tracking-[0.28em] text-[#1F06AC] mb-4">
          04 / Placement Telemetry
        </div>
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-9">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.06]">
            <span className="ink-text font-medium">Measured</span>{" "}
            <span className="brand-text font-bold">outcomes,</span>
            <br />
            <span className="ink-text font-medium">not promises.</span>
          </h2>
          <p className="text-sm md:text-base text-slate-600 max-w-md leading-relaxed lg:pt-1">
            Real-time placement velocity, compensation uplift, domain distribution, and
            hiring metro telemetry across our active US candidate cohorts.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Placements Chart */}
          <div className="min-w-0 bg-[#F6F7FC] border border-slate-200/80 rounded-3xl p-5 sm:p-6 md:p-7">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-slate-500">
                  Monthly Offers Signed
                </div>
                <div className="font-display text-2xl font-semibold text-[#0F172A] mt-1">
                  412 Offers · Feb 2026
                </div>
              </div>
              <span className="text-xs font-mono text-[#9A6E1C] bg-[#D4A449]/15 border border-[#D4A449]/40 px-2.5 py-1 rounded-full font-semibold">
                +131% YoY
              </span>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart key={`area-${playKey}`} data={placementByMonth}>
                  <defs>
                    <linearGradient id="blueAreaFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1F06AC" stopOpacity={0.34} />
                      <stop offset="55%" stopColor="#3B82F6" stopOpacity={0.16} />
                      <stop offset="100%" stopColor="#93C5FD" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="blueStroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#60A5FA" />
                      <stop offset="50%" stopColor="#2563EB" />
                      <stop offset="100%" stopColor="#1F06AC" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="m" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    cursor={{ stroke: "rgba(31, 6, 172, 0.25)", strokeDasharray: "4 4" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="v"
                    name="Placements"
                    stroke="url(#blueStroke)"
                    strokeWidth={3}
                    fill="url(#blueAreaFill)"
                    dot={{ r: 3.5, fill: "#2563EB", stroke: "#FFFFFF", strokeWidth: 2 }}
                    activeDot={{ r: 5.5, fill: "#1F06AC", stroke: "#FFFFFF", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Salary Uplift Chart */}
          <div className="min-w-0 bg-[#F6F7FC] border border-slate-200/80 rounded-3xl p-5 sm:p-6 md:p-7">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-slate-500">
                  Average Compensation Lift (%)
                </div>
                <div className="font-display text-2xl font-semibold text-[#1F06AC] mt-1">
                  +38% Avg Total Comp Uplift
                </div>
              </div>
              <span className="text-xs font-mono text-[#9A6E1C] bg-[#D4A449]/15 border border-[#D4A449]/40 px-2.5 py-1 rounded-full font-semibold">
                NEGOTIATED
              </span>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart key={`bar-${playKey}`} data={salaryUplift}>
                  <CartesianGrid stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="m" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} unit="%" />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    cursor={false}
                    formatter={(val) => [`+${val}%`, "Lift"]}
                  />
                  <Bar dataKey="v" radius={[10, 10, 0, 0]}>
                    {salaryUplift.map((entry) => (
                      <Cell key={entry.m} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Domain Share */}
          <div className="min-w-0 bg-[#F6F7FC] border border-slate-200/80 rounded-3xl p-5 sm:p-6 md:p-7">
            <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-slate-500 mb-1">
              Top Hiring Verticals (% Share)
            </div>
            <div className="font-display text-xl font-semibold text-[#0F172A] mb-6">
              Placement Share by Domain
            </div>
            <div className="space-y-4">
              {topDomains.map((d) => (
                <div key={d.name}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-700 font-semibold inline-flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full inline-block"
                        style={{ backgroundColor: d.from }}
                      />
                      {d.name}
                    </span>
                    <span className="font-mono font-semibold" style={{ color: d.from }}>
                      {d.v}%
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-200/90 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{
                        width: inView ? `${d.v * 3.5}%` : "0%",
                        background: `linear-gradient(90deg, ${d.from}, ${d.to})`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Cities */}
          <div className="min-w-0 bg-[#F6F7FC] border border-slate-200/80 rounded-3xl p-5 sm:p-6 md:p-7">
            <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-slate-500 mb-1">
              Active US Hiring Corridors
            </div>
            <div className="font-display text-xl font-semibold text-[#0F172A] mb-6">
              Top Placement Metros
            </div>
            <div className="space-y-4">
              {cities.map((c) => (
                <div key={c.name}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-700 font-semibold inline-flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full inline-block"
                        style={{ backgroundColor: c.from }}
                      />
                      {c.name}
                    </span>
                    <span className="font-mono text-slate-600">{c.v} placements</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-200/90 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{
                        width: inView ? `${Math.round((c.v / 440) * 100)}%` : "0%",
                        background: `linear-gradient(90deg, ${c.from}, ${c.to})`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
