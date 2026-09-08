"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useState, type ReactNode } from "react";

/**
 * Inertial scrolling on pointer devices only. Phones and reduced-motion users
 * get plain native scroll — it's smoother there and skips the rAF loop.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [smooth, setSmooth] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setSmooth(!coarse && !reduced);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  if (!smooth) return <>{children}</>;

  return (
    <ReactLenis root options={{ lerp: 0.09, duration: 1.1, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
