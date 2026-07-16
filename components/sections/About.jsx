import homeData from "@/data/home.json";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import FadeInUp from "@/components/motion/FadeInUp";
import { IconCheck } from "@/components/ui/Icons";

export default function About() {
  const { about } = homeData;

  return (
    <section className="relative py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
        <SectionHeading eyebrow={about.eyebrow} title={about.headline} />

        <FadeInUp delay={0.1} className="flex flex-col gap-6">
          <p className="text-base leading-relaxed text-ink-muted md:text-lg">{about.copy}</p>
          <ul className="flex flex-col gap-4">
            {about.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan/15 text-cyan">
                  <IconCheck className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm leading-relaxed text-ink md:text-base">{item}</span>
              </li>
            ))}
          </ul>
          <div>
            <Button href={about.cta.href} variant="secondary">
              {about.cta.label}
            </Button>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
