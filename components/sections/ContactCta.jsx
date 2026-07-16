import homeData from "@/data/home.json";
import Button from "@/components/ui/Button";
import FadeInUp from "@/components/motion/FadeInUp";

export default function ContactCta() {
  const { contactCta } = homeData;

  return (
    <section className="relative overflow-hidden py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-violet/25 via-cyan/10 to-transparent blur-[120px]"
      />
      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <FadeInUp>
          <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.2rem)] font-bold leading-[1.05] tracking-tight text-ink">
            {contactCta.headline}
          </h2>
        </FadeInUp>
        <FadeInUp delay={0.1}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
            {contactCta.subcopy}
          </p>
        </FadeInUp>
        <FadeInUp delay={0.2}>
          <div className="mt-10 flex justify-center">
            <Button href={contactCta.cta.href} variant="magenta">
              {contactCta.cta.label}
            </Button>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
