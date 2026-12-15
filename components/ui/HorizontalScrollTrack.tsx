"use client";

import { useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HorizontalScrollTrackProps {
  label: string;
  children: ReactNode;
  buttonTopClass?: string;
}

export function HorizontalScrollTrack({
  label,
  children,
  buttonTopClass = "top-[38%]",
}: HorizontalScrollTrackProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.8, 320);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => scrollByAmount("left")}
        aria-label={`Scroll ${label} left`}
        className={`absolute ${buttonTopClass} -left-2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface/90 text-foreground shadow-lg backdrop-blur-sm transition-colors hover:border-accent hover:text-accent sm:-left-3`}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <div
        ref={scrollRef}
        className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-2"
      >
        {children}
      </div>

      <button
        type="button"
        onClick={() => scrollByAmount("right")}
        aria-label={`Scroll ${label} right`}
        className={`absolute ${buttonTopClass} -right-2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface/90 text-foreground shadow-lg backdrop-blur-sm transition-colors hover:border-accent hover:text-accent sm:-right-3`}
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
