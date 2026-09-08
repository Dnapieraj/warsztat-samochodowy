"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

/**
 * Site-wide inertial scrolling. Honours prefers-reduced-motion by handing
 * Lenis a near-instant lerp so the page still scrolls natively for those users.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <ReactLenis
      root
      options={{
        lerp: reduced ? 1 : 0.09,
        duration: 1.1,
        smoothWheel: !reduced,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
      }}
    >
      {children}
    </ReactLenis>
  );
}
