"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fades a section up the first time it enters the viewport.
 *
 * Two things this guards against, because content that never appears is a far
 * worse bug than a missing animation:
 *
 *  - A fast scroll (or a jump to an anchor) can move an element from below the
 *    viewport to above it without the observer ever reporting an intersection.
 *    A shared, frame-throttled sweep catches anything the observer missed.
 *  - Without JavaScript nothing is hidden at all — the `js` class on <html>
 *    gates the hiding styles, and `prefers-reduced-motion` disables the
 *    transition.
 */

type Entry = { el: Element; show: () => void };

let registry: Set<Entry> | null = null;
let observer: IntersectionObserver | null = null;
let sweepQueued = false;

function sweep() {
  sweepQueued = false;
  if (!registry) return;
  for (const entry of registry) {
    // Anything at or above the bottom of the viewport has been seen.
    if (entry.el.getBoundingClientRect().top < window.innerHeight) {
      entry.show();
    }
  }
}

function queueSweep() {
  if (sweepQueued) return;
  sweepQueued = true;
  requestAnimationFrame(sweep);
}

function register(el: Element, show: () => void): () => void {
  if (!registry) {
    registry = new Set();
    window.addEventListener("scroll", queueSweep, { passive: true });
    window.addEventListener("resize", queueSweep, { passive: true });

    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            for (const item of registry ?? []) {
              if (item.el === entry.target) item.show();
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
    }
  }

  const entry: Entry = { el, show };
  registry.add(entry);
  observer?.observe(el);
  queueSweep();

  return () => {
    registry?.delete(entry);
    observer?.unobserve(el);
  };
}

export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  as?: "div" | "section" | "li" | "article";
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let done = false;
    const unregister = register(node, () => {
      if (done) return;
      done = true;
      setVisible(true);
      unregister();
    });

    return () => {
      done = true;
      unregister();
    };
  }, []);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`reveal ${className}`}
      data-visible={visible ? "true" : "false"}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
