"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Reusable mobile auto-advancing roller carousel.
 * Displays one item at a time with directional slide animation,
 * touch swipe support, prev/next arrows, and pagination dots.
 */
export default function MobileRollerCarousel({
  items = [],
  renderItem,
  getKey,
  interval = 4000,
  ariaLabelPrefix = "item",
  className = "",
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const count = items.length;
  const safeIndex = count > 0 ? index % count : 0;

  // Auto-advance roller timer
  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % count);
    }, interval);
    return () => clearInterval(timer);
  }, [count, isPaused, interval, safeIndex]);

  if (count === 0) return null;

  const goPrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + count) % count);
  };

  const goNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % count);
  };

  const goTo = (nextIdx) => {
    setDirection(nextIdx >= safeIndex ? 1 : -1);
    setIndex(nextIdx);
  };

  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    const startX = touchStartX.current;
    touchStartX.current = null;
    setIsPaused(false);
    if (startX === null || count <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? startX;
    const delta = endX - startX;
    if (Math.abs(delta) > 40) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const activeItem = items[safeIndex];
  const itemKey = getKey
    ? getKey(activeItem, safeIndex)
    : activeItem?._id || activeItem?.id || activeItem?.slug || safeIndex;

  return (
    <div
      className={`overflow-x-clip ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={itemKey}
          custom={direction}
          initial={{ opacity: 0, x: direction * 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -28 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          {renderItem(activeItem, safeIndex)}
        </motion.div>
      </AnimatePresence>

      {count > 1 && (
        <div className="flex items-center justify-center gap-4 mt-5">
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Previous ${ariaLabelPrefix}`}
            className="h-9 w-9 rounded-full bg-white border border-slate-200 text-navy flex items-center justify-center shadow-xs active:scale-95 transition-transform cursor-pointer shrink-0"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {items.map((item, idx) => {
              const dotKey = getKey
                ? getKey(item, idx)
                : item?._id || item?.id || item?.slug || idx;
              const isActive = idx === safeIndex;
              return (
                <button
                  key={dotKey}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Show ${ariaLabelPrefix} ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive ? "w-6 bg-crimson" : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label={`Next ${ariaLabelPrefix}`}
            className="h-9 w-9 rounded-full bg-white border border-slate-200 text-navy flex items-center justify-center shadow-xs active:scale-95 transition-transform cursor-pointer shrink-0"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
