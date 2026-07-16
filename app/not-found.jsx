import Button from "@/components/ui/Button";

export const metadata = {
  title: "Page Not Found",
  description: "The page you're looking for has moved or no longer exists.",
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/15 blur-[120px]"
      />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6 px-5 text-center">
        <p className="font-display text-[clamp(4rem,14vw,9rem)] font-bold leading-none text-gradient">404</p>
        <h1 className="font-display text-2xl font-semibold text-ink md:text-3xl">
          This page dropped off the grid.
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-ink-muted md:text-base">
          The page you&apos;re looking for either moved, never existed, or lost its charge. Let&apos;s get you back
          to full voltage.
        </p>
        <Button href="/">Back to Home</Button>
      </div>
    </section>
  );
}
