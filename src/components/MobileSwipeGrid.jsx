import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, CaretDown } from "@phosphor-icons/react";

export default function MobileSwipeGrid({
  children,
  gridClassName = "md:grid-cols-2 lg:grid-cols-4 gap-4",
  resetKey = "",
  desktopLimit = null,
  desktopMoreLabel = "Show More",
}) {
  const scrollerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAllDesktop, setShowAllDesktop] = useState(false);
  const items = React.Children.toArray(children);
  const count = items.length;
  const hasDesktopOverflow = desktopLimit && count > desktopLimit;

  useEffect(() => {
    setActiveIndex(0);
    setShowAllDesktop(false);
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo({ left: 0, behavior: "instant" });
    }
  }, [resetKey, count]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const handleScroll = () => {
      const firstCard = el.firstElementChild;
      if (!firstCard) return;
      const cardWidth = firstCard.getBoundingClientRect().width + 16; // gap-4 = 16px
      if (cardWidth <= 0) return;
      const idx = Math.round(el.scrollLeft / cardWidth);
      setActiveIndex(Math.max(0, Math.min(count - 1, idx)));
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [count]);

  const scrollToIdx = (idx) => {
    const el = scrollerRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    if (!firstCard) return;
    const cardWidth = firstCard.getBoundingClientRect().width + 16;
    el.scrollTo({ left: idx * cardWidth, behavior: "smooth" });
  };

  return (
    <div>
      {/* Mobile swipeable horizontal track / Desktop grid */}
      <div
        ref={scrollerRef}
        className={`flex md:grid ${gridClassName} overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none scroll-pl-6 -mx-6 px-6 md:mx-0 md:px-0 pb-2 md:pb-0 no-scrollbar`}
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {items.map((child, i) => {
          const hideOnDesktop = hasDesktopOverflow && !showAllDesktop && i >= desktopLimit;
          return (
            <div
              key={child.key ?? i}
              className={`w-[82vw] max-w-[330px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink flex [&>*]:w-full ${
                hideOnDesktop ? "md:hidden" : ""
              }`}
            >
              {child}
            </div>
          );
        })}
      </div>

      {/* Mobile Swipe Hint + Interactive Dots */}
      {count > 1 && (
        <div className="mt-4 flex md:hidden items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to card ${i + 1}`}
                onClick={() => scrollToIdx(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? "w-5 bg-[#1F06AC]"
                    : "w-1.5 bg-[#1F06AC]/25 hover:bg-[#1F06AC]/45"
                }`}
              />
            ))}
          </div>
          <span className="inline-flex items-center gap-1 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#1F06AC]/80 shrink-0">
            Swipe
            <ArrowRight size={12} weight="bold" />
          </span>
        </div>
      )}

      {/* Desktop Show More / Show Less */}
      {hasDesktopOverflow && (
        <div className="hidden md:flex justify-center mt-8">
          <button
            type="button"
            onClick={() => setShowAllDesktop((v) => !v)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border border-[#1F06AC]/20 text-[#1F06AC] hover:bg-[#1F06AC] hover:text-white hover:border-[#1F06AC] font-display text-xs font-bold uppercase tracking-[0.12em] shadow-sm transition-all duration-200"
          >
            <span>
              {showAllDesktop ? "Show Less" : `${desktopMoreLabel} (${count - desktopLimit})`}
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
  );
}
