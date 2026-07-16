import { notFound } from "next/navigation";
import Link from "next/link";
import teamData from "@/data/team.json";
import siteData from "@/data/site.json";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import FadeInUp from "@/components/motion/FadeInUp";
import ContactCta from "@/components/sections/ContactCta";
import { IconTwitter, IconLinkedin, IconGithub, IconDribbble, IconInstagram } from "@/components/ui/Icons";

const SOCIAL_ICONS = {
  twitter: { Icon: IconTwitter, label: "Twitter" },
  linkedin: { Icon: IconLinkedin, label: "LinkedIn" },
  github: { Icon: IconGithub, label: "GitHub" },
  dribbble: { Icon: IconDribbble, label: "Dribbble" },
  instagram: { Icon: IconInstagram, label: "Instagram" },
};

export function generateStaticParams() {
  return teamData.map((member) => ({ slug: member.slug }));
}

function getMember(slug) {
  return teamData.find((member) => member.slug === slug);
}

function initials(name) {
  return name.split(" ").map((n) => n[0]).join("");
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const member = getMember(slug);
  if (!member) return {};

  return {
    title: member.name,
    description: `${member.name} — ${member.role} at ${siteData.name}. ${member.bio}`,
  };
}

export default async function TeamMemberPage({ params }) {
  const { slug } = await params;
  const member = getMember(slug);
  if (!member) notFound();

  const others = teamData.filter((m) => m.slug !== member.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-violet/20 blur-[120px]"
        />
        <div className="relative mx-auto max-w-4xl px-5 md:px-8">
          <FadeInUp>
            <Badge>{member.department}</Badge>
          </FadeInUp>
          <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <FadeInUp delay={0.06}>
              <div
                className="flex h-24 w-24 items-center justify-center rounded-3xl font-display text-3xl font-bold text-bg"
                style={{ background: "linear-gradient(135deg, var(--color-violet), var(--color-cyan))" }}
              >
                {initials(member.name)}
              </div>
            </FadeInUp>
            <FadeInUp delay={0.12}>
              <h1 className="font-display text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[1.05] tracking-tight text-ink">
                {member.name}
              </h1>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-cyan">{member.role}</p>
            </FadeInUp>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-10 px-5 md:px-8 lg:grid-cols-[1.4fr_1fr]">
          <FadeInUp className="flex flex-col gap-6">
            <p className="text-base leading-relaxed text-ink-muted md:text-lg">{member.bio}</p>
            <div className="glass-panel rounded-3xl p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Experience</p>
              <p className="mt-2 font-display text-lg font-semibold text-ink">{member.experience}</p>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.1} className="flex flex-col gap-6">
            <div className="glass-panel rounded-3xl p-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">Skills</p>
              <div className="flex flex-wrap gap-2">
                {member.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-ink-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {Object.keys(member.social).length > 0 && (
              <div className="glass-panel rounded-3xl p-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">Connect</p>
                <div className="flex items-center gap-3">
                  {Object.entries(member.social).map(([key, url]) => {
                    const entry = SOCIAL_ICONS[key];
                    if (!entry) return null;
                    const { Icon, label } = entry;
                    return (
                      <a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${member.name} on ${label}`}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink-muted transition-colors hover:border-cyan/50 hover:text-cyan"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </FadeInUp>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="mb-10 font-display text-2xl font-semibold text-ink">More from the team</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {others.map((other, i) => (
              <FadeInUp key={other.slug} delay={i * 0.08}>
                <Link
                  href={`/team/${other.slug}`}
                  className="group glass-panel flex flex-col gap-4 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40"
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl font-display text-sm font-bold text-bg"
                    style={{ background: "linear-gradient(135deg, var(--color-violet), var(--color-cyan))" }}
                  >
                    {initials(other.name)}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink">{other.name}</h3>
                    <p className="mt-1 text-xs uppercase tracking-wide text-cyan">{other.role}</p>
                  </div>
                </Link>
              </FadeInUp>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/team" variant="secondary" icon={false}>
              ← Back to full team
            </Button>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
