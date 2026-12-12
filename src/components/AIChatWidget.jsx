import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkle, X, PaperPlaneRight } from "@phosphor-icons/react";
import { API } from "@/lib/api";

const SUGGESTIONS = [
  "How do I improve my resume for ATS?",
  "Best cities for AI/ML jobs on H1B?",
  "How to negotiate salary as an OPT?",
  "LinkedIn tips to attract US recruiters?",
];

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi 👋 I'm Meridio AI. Ask me anything about resumes, LinkedIn, interviews, salary, or the US tech job market. What are you working on?",
    },
  ]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [sessionId] = useState(
    () => `s_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
  );
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streaming]);

  const send = async (msg) => {
    const text = (msg !== undefined ? msg : input).trim();
    if (!text || streaming) return;
    setInput("");
    setMessages((m) => [
      ...m,
      { role: "user", content: text },
      { role: "assistant", content: "" },
    ]);
    setStreaming(true);
    try {
      const res = await fetch(`${API}/assistant/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, session_id: sessionId }),
      });
      if (!res.body) throw new Error("No stream");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages((m) => {
          const arr = [...m];
          arr[arr.length - 1] = {
            ...arr[arr.length - 1],
            content: arr[arr.length - 1].content + chunk,
          };
          return arr;
        });
      }
    } catch {
      setMessages((m) => {
        const arr = [...m];
        arr[arr.length - 1] = {
          role: "assistant",
          content: "Sorry, something went wrong. Please try again or WhatsApp us.",
        };
        return arr;
      });
    } finally {
      setStreaming(false);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9 }}
        className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6 right-4 sm:right-6 z-40 flex items-center gap-3 group transition-opacity ${
          open ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        {/* Hover label pill (desktop/hover devices only) */}
        <span className="hidden sm:inline-block pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 px-3.5 py-2 rounded-full bg-[#050D1F]/95 border border-sky-400/30 text-white font-display text-[11px] font-semibold uppercase tracking-[0.12em] shadow-xl backdrop-blur-md whitespace-nowrap">
          Ask Meridio AI
        </span>

        {/* Animated orb button */}
        <motion.button
          whileHover={{ scale: 1.08, y: -3 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(true)}
          aria-label="Open Meridio AI Assistant"
          className="relative w-14 h-14 rounded-full flex items-center justify-center transition-shadow duration-300"
          style={{
            background: "linear-gradient(135deg, #1F06AC 0%, #2563EB 55%, #0EA5E9 100%)",
            boxShadow:
              "0 12px 30px -6px rgba(31, 6, 172, 0.55), 0 0 22px -6px rgba(14, 165, 233, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.4)",
          }}
        >
          {/* Expanding concentric ripple rings */}
          <span
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#38BDF8] ripple-ring"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#2563EB] ripple-ring-delay"
            aria-hidden="true"
          />
          <Sparkle
            size={24}
            weight="fill"
            className="relative z-10 text-white transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
          />
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:bottom-6 right-3 sm:right-6 z-50 w-[calc(100vw-1.5rem)] max-w-[400px] h-[min(540px,calc(100dvh-5.5rem))] rounded-3xl bg-white border border-[#1F06AC]/20 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/15 flex items-center justify-between bg-[#1F06AC] text-white">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-[#1F06AC]">
                  <Sparkle size={16} weight="fill" />
                </div>
                <div>
                  <div className="font-display text-sm font-semibold text-white">
                    Meridio AI Advisor
                  </div>
                  <div className="text-[10px] font-mono text-white/80">Online · US Tech Career</div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto chat-scroll p-4 space-y-3 bg-[#F6F7FC]"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-[#1F06AC] text-white font-medium"
                        : "bg-white border border-slate-200 text-slate-700 shadow-sm"
                    }`}
                  >
                    {m.content || (streaming ? "..." : "")}
                  </div>
                </div>
              ))}

              {messages.length === 1 && (
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="text-[11px] text-left px-3 py-1.5 rounded-xl bg-white hover:bg-[#1F06AC]/10 border border-slate-200 hover:border-[#1F06AC]/30 text-slate-700 hover:text-[#1F06AC] transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="p-3 border-t border-slate-200 bg-white flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about ATS, H1B, salary..."
                className="flex-1 rounded-xl bg-[#F6F7FC] border border-slate-200 px-3.5 py-2.5 text-base sm:text-xs text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#1F06AC]"
              />
              <button
                type="submit"
                disabled={streaming || !input.trim()}
                className="w-10 h-10 rounded-xl bg-[#1F06AC] hover:bg-[#170485] text-white flex items-center justify-center disabled:opacity-50 transition-colors"
              >
                <PaperPlaneRight size={16} weight="fill" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
