import { notFound } from "next/navigation";
import Link from "next/link";
import servicesData from "@/data/services.json";
import siteData from "@/data/site.json";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import FadeInUp from "@/components/motion/FadeInUp";
import ContactCta from "@/components/sections/ContactCta";
import { ServiceIcon, IconCheck, IconArrowRight } from "@/components/ui/Icons";

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

function getService(slug) {
  return servicesData.find((service) => service.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.heroSubcopy,
    openGraph: {
      title: `${service.title} | ${siteData.name}`,
      description: service.heroSubcopy,
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const relatedServices = service.relatedSlugs
    .map((slug) => getService(slug))
    .filter(Boolean);

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-[28rem] w-[28rem] rounded-full bg-violet/20 blur-[120px]"
        />
        <div className="relative mx-auto max-w-5xl px-5 md:px-8">
          <FadeInUp>
            <Badge>{service.title}</Badge>
          </FadeInUp>
          <FadeInUp delay={0.08}>
            <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.2rem,5.5vw,4.4rem)] font-bold leading-[1.04] tracking-tight text-ink">
              {service.heroHeadline}
            </h1>
          </FadeInUp>
          <FadeInUp delay={0.16}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
              {service.heroSubcopy}
            </p>
          </FadeInUp>
          <FadeInUp delay={0.24}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/contact">Start This Project</Button>
              <Button href="/services" variant="secondary" icon={false}>
                All Services
              </Button>
            </div>
          </FadeInUp>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Benefits" title="Why brands choose Pulseforge for this." className="mb-14" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((benefit, i) => (
              <FadeInUp key={benefit.title} delay={i * 0.08} className="glass-panel rounded-3xl p-7">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-cyan">
                  <ServiceIcon name={service.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-ink">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{benefit.description}</p>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <SectionHeading
              eyebrow="What's Included"
              title="Everything this service covers."
              subcopy="A full feature set built to run standalone or plug into a larger Pulseforge engagement."
            />
            <FadeInUp delay={0.1}>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <li key={feature} className="glass-panel flex items-start gap-3 rounded-2xl p-4">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan/15 text-cyan">
                      <IconCheck className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm leading-relaxed text-ink">{feature}</span>
                  </li>
                ))}
              </ul>
            </FadeInUp>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Process" title="How the engagement runs." className="mb-14" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-5">
            {service.workflow.map((step, i) => (
              <FadeInUp key={step.title} delay={i * 0.08} className="glass-panel relative rounded-3xl p-6">
                <span className="font-display text-3xl font-bold text-gradient">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-base font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.description}</p>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <SectionHeading eyebrow="Tech Stack" title="Tools we build this with." align="center" className="mb-10" />
          <FadeInUp className="flex flex-wrap justify-center gap-3">
            {service.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-ink-muted"
              >
                {tech}
              </span>
            ))}
          </FadeInUp>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <FadeInUp className="glass-panel relative overflow-hidden rounded-[2.5rem] p-10 text-center md:p-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet/20 via-transparent to-magenta/10"
            />
            <div className="relative flex flex-col items-center gap-5">
              <h2 className="font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-semibold text-ink">
                {service.pricingCta.headline}
              </h2>
              <p className="max-w-md text-sm text-ink-muted md:text-base">{service.pricingCta.subcopy}</p>
              <Button href={service.pricingCta.cta.href} variant="magenta">
                {service.pricingCta.cta.label}
              </Button>
            </div>
          </FadeInUp>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <SectionHeading eyebrow="FAQ" title="Common questions about this service." className="mb-14" />
          <Accordion items={service.faq} />
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionHeading eyebrow="Related" title="Pairs well with these services." className="mb-14" />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((related, i) => (
                <FadeInUp key={related.slug} delay={i * 0.08}>
                  <Link
                    href={`/services/${related.slug}`}
                    className="group glass-panel flex h-full flex-col gap-4 rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-cyan transition-colors group-hover:bg-cyan/15">
                      <ServiceIcon name={related.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-ink">{related.title}</h3>
                    <p className="text-sm leading-relaxed text-ink-muted">{related.shortDescription}</p>
                    <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-cyan">
                      Explore service
                      <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </FadeInUp>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCta />
    </>
  );
}
