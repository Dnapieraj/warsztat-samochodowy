type Props = {
  items: string[];
  reverse?: boolean;
  duration?: number;
  className?: string;
};

/** Seamless CSS marquee. The item set is repeated so the first half is always
 *  at least a viewport wide and translateX(-50%) loops with no visible seam. */
export function Marquee({ items, reverse, duration = 34, className }: Props) {
  const half = [...items, ...items];
  const track = [...half, ...half];

  return (
    <div className={`group/mq marquee-mask overflow-hidden py-4 ${className ?? ""}`}>
      <div
        className="marquee-track flex w-max shrink-0 items-center gap-12"
        data-dir={reverse ? "reverse" : undefined}
        style={{ "--marquee-dur": `${duration}s` } as React.CSSProperties}
      >
        {track.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-12 font-display text-sm font-medium tracking-[0.22em] text-fg-dim uppercase"
          >
            {item}
            <span className="text-accent" aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
