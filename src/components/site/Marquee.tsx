export function Marquee({ items }: { items: string[] }) {
  // Duplicated once so the CSS animation (translateX -50%) loops seamlessly.
  const track = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-white/10 bg-steel py-3">
      <div className="animate-marquee flex w-max shrink-0 gap-10">
        {track.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-3 text-sm font-semibold tracking-[0.16em] text-paper/70 uppercase"
          >
            {item}
            <span className="text-rust" aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
