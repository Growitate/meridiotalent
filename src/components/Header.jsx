import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { List, X, ArrowUpRight } from "@phosphor-icons/react";
import { NAV_LINKS } from "@/lib/site";
import MeridioLogo from "@/components/MeridioLogo";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const pendingHashRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background page scroll (including iOS Safari touch scroll) while drawer is open
  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    const html = document.documentElement;
    const body = document.body;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyLeft = body.style.left;
    const prevBodyRight = body.style.right;
    const prevBodyWidth = body.style.width;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);

      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.left = prevBodyLeft;
      body.style.right = prevBodyRight;
      body.style.width = prevBodyWidth;

      window.scrollTo({ top: scrollY, behavior: "instant" });

      if (pendingHashRef.current) {
        const target = pendingHashRef.current;
        pendingHashRef.current = null;
        requestAnimationFrame(() => {
          const el = document.querySelector(target);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        });
      }
    };
  }, [open]);

  const handleMobileNav = (e, href) => {
    e.preventDefault();
    setActiveHash(href);
    pendingHashRef.current = href;
    setOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 backdrop-blur-2xl ${
          scrolled
            ? "bg-[#0B1B3F]/95 border-b border-[#E5C170]/25 shadow-[0_12px_40px_-12px_rgba(6,16,42,0.55)] py-3 sm:py-3.5"
            : "bg-transparent py-3.5 sm:py-5"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 sm:gap-6">
          {/* Brand Logo & Wordmark */}
          <a href="#" aria-label="Meridio Talent Home">
            <MeridioLogo size="md" />
          </a>

          {/* Clean Center Navigation with Sliding Underline */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveHash(link.href)}
                  className={`relative py-2 font-display text-[12.5px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 ${
                    isActive ? "text-white" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full"
                      style={{
                        background: "linear-gradient(90deg, #2563EB 0%, #38BDF8 55%, #E5C170 100%)",
                        boxShadow: "0 0 10px rgba(229, 193, 112, 0.55)",
                      }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Premium Primary CTA */}
          <div className="hidden lg:flex items-center">
            <a
              href="#contact"
              className="group relative pl-6 pr-2.5 py-2 rounded-full font-display text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#081430] inline-flex items-center gap-3 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 shadow-[0_8px_22px_-8px_rgba(229,193,112,0.45)]"
              style={{
                background: "linear-gradient(90deg, #C89632 0%, #E5C170 52%, #F6E2A1 100%)",
              }}
            >
              <span>Book Consultation</span>
              <span className="w-7 h-7 rounded-full bg-[#081430]/15 group-hover:bg-[#081430]/25 flex items-center justify-center transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight size={14} weight="bold" className="text-[#081430]" />
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={open}
            className="lg:hidden w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-white hover:bg-white/[0.12] transition-colors"
          >
            {open ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
      </header>

      {/* Left-Side Mobile Slide-In Drawer */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            {/* Dimmed Backdrop (blocks background scroll & closes on tap) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-[#050C20]/65 backdrop-blur-sm touch-none"
              aria-hidden="true"
            />

            {/* Right Slide-In Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation Menu"
              className="relative ml-auto h-[100dvh] w-[82%] max-w-[320px] bg-[#0B1B3F] border-l border-white/10 shadow-[-16px_0_48px_rgba(4,10,28,0.65)] flex flex-col overscroll-contain"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 py-5 border-b border-white/10 shrink-0">
                <a
                  href="#"
                  onClick={() => setOpen(false)}
                  aria-label="Meridio Talent Home"
                >
                  <MeridioLogo size="sm" />
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Menu"
                  className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/15 flex items-center justify-center text-white hover:bg-white/[0.14] transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer Nav Links */}
              <nav className="flex-1 overflow-y-auto overscroll-contain px-4 py-6 flex flex-col gap-2">
                {NAV_LINKS.map((link) => {
                  const isActive = activeHash === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleMobileNav(e, link.href)}
                      className={`font-display text-sm font-semibold uppercase tracking-[0.1em] py-3 px-4 rounded-xl transition-colors ${
                        isActive
                          ? "text-white bg-[#1D4ED8]/25 border border-[#38BDF8]/35"
                          : "text-slate-200 hover:text-[#38BDF8] hover:bg-white/[0.06]"
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>

              {/* Drawer Footer CTA */}
              <div className="p-5 border-t border-white/10 shrink-0 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <a
                  href="#contact"
                  onClick={(e) => handleMobileNav(e, "#contact")}
                  className="w-full py-3.5 rounded-full font-display text-xs font-extrabold uppercase tracking-[0.14em] text-[#081430] text-center inline-flex items-center justify-center gap-2"
                  style={{
                    background: "linear-gradient(90deg, #C89632 0%, #E5C170 52%, #F6E2A1 100%)",
                  }}
                >
                  Book Consultation
                  <ArrowUpRight size={14} weight="bold" />
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
