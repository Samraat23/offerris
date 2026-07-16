export default function MarqueeRow({ items, className = "", itemClassName = "" }) {
  const doubled = [...items, ...items];

  return (
    <div className={`group relative flex overflow-hidden ${className}`}>
      <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12 group-hover:[animation-play-state:paused]">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className={`shrink-0 whitespace-nowrap font-display text-2xl font-semibold tracking-tight text-ink-muted/70 transition-colors hover:text-ink ${itemClassName}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
