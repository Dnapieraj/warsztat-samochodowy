type Props = {
  items: string[];
  reverse?: boolean;
  duration?: number;
  className?: string;
};

/** Seamless CSS marquee. The track is duplicated so translateX(-50%) loops cleanly. */
export function Marquee({ items, reverse, duration = 34, className }: Props) {
  const track = [...items, ...items];

  return (
    <div className={`group/mq overflow-hidden py-4 ${className ?? ""}`}>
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
