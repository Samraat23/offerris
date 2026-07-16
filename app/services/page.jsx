import servicesData from "@/data/services.json";
import Badge from "@/components/ui/Badge";
import FadeInUp from "@/components/motion/FadeInUp";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ContactCta from "@/components/sections/ContactCta";

export const metadata = {
  title: "Services",
  description: "Explore Pulseforge's full range of digital services — web design, mobile apps, SEO, email marketing, social, custom platforms, WordPress, and UI/UX design.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-cyan/15 blur-[120px]"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <FadeInUp>
            <Badge className="mx-auto">{servicesData.length} Core Services</Badge>
          </FadeInUp>
          <FadeInUp delay={0.08}>
            <h1 className="mt-6 font-display text-[clamp(2.4rem,6vw,5.2rem)] font-bold leading-[1.02] tracking-tight text-ink">
              Full-stack digital, delivered in one current.
            </h1>
          </FadeInUp>
          <FadeInUp delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
              Every discipline your brand needs to launch, grow, and scale — run by one senior team instead of six
              disconnected vendors.
            </p>
          </FadeInUp>
        </div>
      </section>

      <ServicesGrid />
      <ContactCta />
    </>
  );
}
