import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, ArrowUpRight, CaretDown } from "@phosphor-icons/react";
import { apiClient } from "@/lib/api";

export default function Insights() {
  const [posts, setPosts] = useState([]);
  const [showAllDesktop, setShowAllDesktop] = useState(false);

  useEffect(() => {
    apiClient
      .get("/blog/posts")
      .then((r) => setPosts(r.data.posts || []))
      .catch(() => {});
  }, []);

  return (
    <section id="insights" className="section-y relative bg-white border-t border-slate-200/80">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="font-display text-[11px] font-bold uppercase tracking-[0.28em] text-[#1F06AC] mb-4">
          06 / Intelligence Briefs
        </div>
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-9">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.06]">
            <span className="ink-text font-medium">Playbooks for the</span>
            <br />
            <span className="brand-text font-bold">2026 market.</span>
          </h2>
          <p className="text-sm md:text-base text-slate-600 max-w-md leading-relaxed lg:pt-1">
            Actionable field notes on ATS architecture, LinkedIn search algorithms,
            H1B operational timelines, and Fortune 500 interview loops.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
          {posts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`bg-[#F6F7FC] border border-slate-200/80 card-hover rounded-2xl overflow-hidden flex flex-col group min-w-0 ${
                !showAllDesktop && idx >= 3 ? "lg:hidden" : ""
              }`}
            >
              <div className="h-28 sm:h-48 overflow-hidden relative bg-slate-100">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 text-[8.5px] sm:text-[10px] font-mono uppercase tracking-[0.16em] sm:tracking-[0.2em] px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#D4A449]/50 text-[#1F06AC] font-semibold shadow-sm max-w-[calc(100%-1.25rem)] truncate">
                  {post.category}
                </span>
              </div>

              <div className="p-3.5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] sm:text-[11px] font-mono text-slate-500 mb-2 sm:mb-3">
                    <span>{post.date}</span>
                    <span className="hidden sm:inline">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={11} className="sm:w-3 sm:h-3" />
                      {post.read_time}
                    </span>
                  </div>
                  <h3 className="font-display text-sm sm:text-lg font-semibold text-[#0F172A] group-hover:text-[#1F06AC] transition-colors leading-snug mb-1.5 sm:mb-2.5">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {post.excerpt}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="mt-3.5 sm:mt-5 inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#1F06AC] font-semibold hover:underline"
                >
                  <span className="sm:hidden">Full Playbook</span>
                  <span className="hidden sm:inline">Request Full Playbook</span>
                  <ArrowUpRight size={13} className="sm:w-3.5 sm:h-3.5 shrink-0" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {posts.length > 3 && (
          <div className="hidden lg:flex justify-center mt-8">
            <button
              type="button"
              onClick={() => setShowAllDesktop((v) => !v)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F6F7FC] border border-[#1F06AC]/20 text-[#1F06AC] hover:bg-[#1F06AC] hover:text-white hover:border-[#1F06AC] font-display text-xs font-bold uppercase tracking-[0.12em] transition-all duration-200"
            >
              <span>
                {showAllDesktop ? "Show Less" : `Show More Briefs (${posts.length - 3})`}
              </span>
              <CaretDown
                size={15}
                weight="bold"
                className={`transition-transform duration-200 ${showAllDesktop ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
