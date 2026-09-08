"use client";

import { useEffect, useRef, useState, type ElementType } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Per-word stagger, ms. */
  stagger?: number;
  delay?: number;
  once?: boolean;
  /** Skip the scroll observer and animate in on mount (above-the-fold headings). */
  immediate?: boolean;
};

/**
 * Splits a string into words that swing up from a clipped mask.
 * `immediate` renders revealed from first paint (SSR + client match) so the
 * hero headline never depends on an effect firing in time.
 * Each word has its own overflow box so multi-line headings stay masked per word.
 */
export function TextReveal({
  text,
  as: Tag = "span",
  className,
  stagger = 55,
  delay = 0,
  once = true,
  immediate = false,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const node = ref.current;
    if (!node) return;

    // Reduced motion: globals.css force-shows .tr-word, so no state needed here.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nearViewport = (factor = 1) => {
      const rect = node.getBoundingClientRect();
      return rect.top < window.innerHeight * factor && rect.bottom > 0;
    };

    if (nearViewport()) {
      const raf = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(raf);
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) obs.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    obs.observe(node);

    const timer = window.setTimeout(() => {
      if (nearViewport(1.3)) setInView(true);
    }, 500);

    return () => {
      obs.disconnect();
      window.clearTimeout(timer);
    };
  }, [once, immediate]);

  const words = text.split(" ");

  return (
    <Tag ref={ref as never} data-tr={inView ? "in" : undefined} className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="tr-mask">
            <span
              className="tr-word"
              style={{ "--tr-delay": `${delay + i * stagger}ms` } as React.CSSProperties}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
