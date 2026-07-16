import homeData from "@/data/home.json";
import MarqueeRow from "@/components/ui/MarqueeRow";
import FadeInUp from "@/components/motion/FadeInUp";

export default function TrustedLogos() {
  const { trustedLogos } = homeData;

  return (
    <section className="border-y border-white/5 py-12">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <FadeInUp>
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            {trustedLogos.label}
          </p>
        </FadeInUp>
        <MarqueeRow items={trustedLogos.logos} />
      </div>
    </section>
  );
}
