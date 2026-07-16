import siteData from "@/data/site.json";
import homeData from "@/data/home.json";
import teamData from "@/data/team.json";
import Badge from "@/components/ui/Badge";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import FadeInUp from "@/components/motion/FadeInUp";
import ContactCta from "@/components/sections/ContactCta";
import { IconCheck } from "@/components/ui/Icons";

export const metadata = {
  title: "About Us",
  description: "Pulseforge is a kinetic digital agency built by senior strategists, designers, and engineers who ship fast without cutting corners.",
};

const values = [
  {
    title: "Momentum over meetings",
    description: "We spend our hours building, not narrating a status update. Async-first, decision-fast.",
  },
  {
    title: "Craft is non-negotiable",
    description: "Every animation, every line of copy, every query is reviewed by someone senior before it ships.",
  },
  {
    title: "Data ends debates",
    description: "When opinions clash, we test. Conversion data and user research settle arguments, not seniority.",
  },
  {
    title: "Own the outcome",
    description: "We measure our work in client revenue and retention, not just deliverables checked off a list.",
  },
];

const timeline = [
  { year: "2018", title: "Two-person freelance studio", description: "Maya Okonkwo begins taking on brand and web projects solo out of Oakland." },
  { year: "2020", title: "First full-time hires", description: "Daniel Cho and Priya Ramaswamy join, forming the founding engineering and strategy core." },
  { year: "2022", title: "50th client milestone", description: "Pulseforge crosses 50 completed engagements and opens its San Francisco studio." },
  { year: "2024", title: "Full-stack service expansion", description: "Mobile app development and custom platform engineering added as core offerings." },
  { year: "2026", title: "240+ projects shipped", description: "A team of specialists across strategy, design, and engineering, still senior-only." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-0 h-96 w-96 rounded-full bg-violet/20 blur-[120px]"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <FadeInUp>
            <Badge className="mx-auto">Our Story</Badge>
          </FadeInUp>
          <FadeInUp delay={0.08}>
            <h1 className="mt-6 font-display text-[clamp(2.4rem,6vw,5.2rem)] font-bold leading-[1.02] tracking-tight text-ink">
              Built by people who got tired of slow agencies.
            </h1>
          </FadeInUp>
          <FadeInUp delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
              {siteData.description} We&apos;ve spent {new Date().getFullYear() - siteData.foundedYear} years proving
              that speed and craft aren&apos;t opposites.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
          <SectionHeading eyebrow={homeData.about.eyebrow} title={homeData.about.headline} />
          <FadeInUp delay={0.1} className="flex flex-col gap-6">
            <p className="text-base leading-relaxed text-ink-muted md:text-lg">{homeData.about.copy}</p>
            <ul className="flex flex-col gap-4">
              {homeData.about.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan/15 text-cyan">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-relaxed text-ink md:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </FadeInUp>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="What We Believe" title="The principles behind every engagement." className="mb-14" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <FadeInUp key={value.title} delay={i * 0.08} className="glass-panel rounded-3xl p-7">
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet/30 to-cyan/20 font-display text-sm font-bold text-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-semibold text-ink">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{value.description}</p>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <SectionHeading eyebrow="Our Timeline" title="From two people to a full-stack team." className="mb-14" />
          <div className="relative flex flex-col gap-10 border-l border-white/10 pl-8">
            {timeline.map((item, i) => (
              <FadeInUp key={item.year} delay={i * 0.06} className="relative">
                <span className="absolute -left-[2.35rem] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-violet to-cyan shadow-[0_0_12px_3px_rgba(139,92,246,0.5)]" />
                <span className="font-display text-sm font-semibold text-cyan">{item.year}</span>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-14 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Leadership" title="The people steering the studio." />
            <Button href="/team" variant="secondary" className="shrink-0">
              Meet the full team
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teamData.slice(0, 3).map((member, i) => (
              <FadeInUp key={member.slug} delay={i * 0.08} className="glass-panel rounded-3xl p-6">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl font-display text-lg font-bold text-bg"
                  style={{ background: `linear-gradient(135deg, var(--color-violet), var(--color-cyan))` }}
                >
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-ink">{member.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-wide text-cyan">{member.role}</p>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
