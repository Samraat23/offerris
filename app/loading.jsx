export default function Loading() {
  return (
    <div className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/15 blur-[120px]"
      />
      <div className="relative flex flex-col items-center gap-4">
        <span className="relative flex h-14 w-14 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-violet/40" />
          <span className="absolute inset-0 rounded-full border border-violet/60" />
          <span className="h-3 w-3 rounded-full bg-gradient-to-br from-violet to-cyan" />
        </span>
        <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-ink-muted">
          Charging up
        </p>
      </div>
    </div>
  );
}
