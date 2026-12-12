import React, { useEffect, useRef, useState } from "react";
import { Star, MapPin } from "@phosphor-icons/react";
import { apiClient } from "@/lib/api";

function TestimonialCard({ t }) {
  return (
    <div className="glass card-hover rounded-2xl p-5 flex flex-col justify-between w-full min-h-[245px] select-none">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-1 text-[#D4A449]">
            {Array.from({ length: t.rating || 5 }).map((_, i) => (
              <Star key={i} size={14} weight="fill" />
            ))}
          </div>
          <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#D4A449]/15 border border-[#D4A449]/40 text-[#9A6E1C] font-semibold">
            {t.visa}
          </span>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed mb-6">“{t.text}”</p>
      </div>

      <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-2">
        <div>
          <div className="font-display font-semibold text-[#0F172A] text-sm">{t.name}</div>
          <div className="text-xs text-slate-500">{t.role}</div>
        </div>
        <div className="text-[11px] text-slate-500 inline-flex items-center gap-1 shrink-0">
          <MapPin size={12} className="text-[#1F06AC]" />
          {t.location}
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [items, setItems] = useState([]);
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);

  useEffect(() => {
    apiClient
      .get("/testimonials")
      .then((r) => setItems(r.data.testimonials || []))
      .catch(() => {});
  }, []);

  // Smooth continuous auto-glide that pauses during hover/drag and loops seamlessly
  useEffect(() => {
    const el = trackRef.current;
    if (!el || items.length === 0) return;

    let rafId;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      if (!pausedRef.current && !draggingRef.current) {
        const half = el.scrollWidth / 2;
        if (half > 0) {
          el.scrollLeft += (dt / 1000) * 38;
          if (el.scrollLeft >= half) {
            el.scrollLeft -= half;
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [items.length]);

  const handleMouseDown = (e) => {
    const el = trackRef.current;
    if (!el) return;
    draggingRef.current = true;
    pausedRef.current = true;
    startXRef.current = e.pageX;
    startScrollLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!draggingRef.current) return;
    const el = trackRef.current;
    if (!el) return;
    e.preventDefault();
    const dx = e.pageX - startXRef.current;
    let next = startScrollLeftRef.current - dx;
    const half = el.scrollWidth / 2;
    if (half > 0) {
      if (next < 0) {
        next += half;
        startScrollLeftRef.current += half;
      } else if (next >= half) {
        next -= half;
        startScrollLeftRef.current -= half;
      }
    }
    el.scrollLeft = next;
  };

  const stopDragging = () => {
    draggingRef.current = false;
  };

  const handleScrollWrap = () => {
    const el = trackRef.current;
    if (!el || draggingRef.current) return;
    const half = el.scrollWidth / 2;
    if (half > 0 && el.scrollLeft >= half) {
      el.scrollLeft -= half;
    }
  };

  const loopItems = items.length > 0 ? [...items, ...items] : [];

  return (
    <section
      id="testimonials"
      className="section-y relative bg-[#F6F7FC] border-t border-slate-200/80 overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-9">
          <div className="font-display text-[11px] font-bold uppercase tracking-[0.28em] text-[#1F06AC] mb-4">
            05 / Client Stories
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.06]">
            <span className="ink-text font-medium">Trusted by</span>{" "}
            <span className="brand-text font-bold">engineers</span>
            <br />
            <span className="ink-text font-medium">across the USA.</span>
          </h2>
        </div>

        {/* Draggable + Touch-Swipeable Auto-Gliding Carousel (zero scrollbars) */}
        {loopItems.length > 0 && (
          <div className="relative">
            {/* Soft Desktop Edge Fades */}
            <div
              className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-16 z-10"
              style={{
                background: "linear-gradient(90deg, #F6F7FC 0%, rgba(246, 247, 252, 0) 100%)",
              }}
            />
            <div
              className="pointer-events-none hidden md:block absolute inset-y-0 right-0 w-16 z-10"
              style={{
                background: "linear-gradient(270deg, #F6F7FC 0%, rgba(246, 247, 252, 0) 100%)",
              }}
            />

            <div
              ref={trackRef}
              onMouseEnter={() => {
                pausedRef.current = true;
              }}
              onMouseLeave={() => {
                draggingRef.current = false;
                pausedRef.current = false;
              }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={stopDragging}
              onTouchStart={() => {
                pausedRef.current = true;
              }}
              onTouchEnd={() => {
                pausedRef.current = false;
              }}
              onScroll={handleScrollWrap}
              className="flex gap-4 md:gap-5 overflow-x-auto overflow-y-hidden no-scrollbar py-2 -mx-6 px-6 md:mx-0 md:px-0 cursor-grab active:cursor-grabbing select-none"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              {loopItems.map((t, i) => (
                <div
                  key={`${t.id}-${i}`}
                  className="w-[82vw] max-w-[330px] md:w-[370px] md:max-w-none lg:w-[405px] shrink-0 flex"
                >
                  <TestimonialCard t={t} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
