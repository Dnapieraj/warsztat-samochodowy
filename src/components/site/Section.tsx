import type { ReactNode } from "react";
import { Reveal } from "@/components/site/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center justify-center gap-3 font-mono text-xs tracking-[0.28em] text-fg-mute uppercase sm:justify-start">
      <span className="h-px w-8 bg-accent" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <div
      className={
        centered
          ? "mx-auto max-w-2xl text-center"
          : "mx-auto max-w-3xl text-center sm:mx-0 sm:text-left"
      }
    >
      <Reveal>
        <div className={centered ? "flex justify-center" : ""}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
      </Reveal>
      <TextReveal
        as="h2"
        text={title}
        className="mt-5 block font-display text-[clamp(2.4rem,5.5vw,4.5rem)] leading-[0.95] font-semibold tracking-[-0.01em] uppercase"
      />
      {description && (
        <Reveal delay={120}>
          <p className="mt-5 text-base leading-relaxed text-fg-dim">{description}</p>
        </Reveal>
      )}
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-28 py-24 sm:py-32 ${className}`}>
      <div className="shell">{children}</div>
    </section>
  );
}
