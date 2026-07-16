import Link from "next/link";
import teamData from "@/data/team.json";
import Badge from "@/components/ui/Badge";
import FadeInUp from "@/components/motion/FadeInUp";
import ContactCta from "@/components/sections/ContactCta";
import { IconTwitter, IconLinkedin, IconGithub, IconDribbble, IconInstagram } from "@/components/ui/Icons";

export const metadata = {
  title: "Team",
  description: "Meet the strategists, designers, and engineers behind Pulseforge — senior talent, zero hand-offs.",
};

const departments = ["All", ...new Set(teamData.map((m) => m.department))];

function initials(name) {
  return name.split(" ").map((n) => n[0]).join("");
}

export default function TeamPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan/15 blur-[120px]"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <FadeInUp>
            <Badge className="mx-auto">The Team</Badge>
          </FadeInUp>
          <FadeInUp delay={0.08}>
            <h1 className="mt-6 font-display text-[clamp(2.4rem,6vw,5.2rem)] font-bold leading-[1.02] tracking-tight text-ink">
              The current running through every project.
            </h1>
          </FadeInUp>
          <FadeInUp delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
              Senior strategists, designers, and engineers — no juniors learning on your budget, no hand-offs between
              the pitch and the work.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-12 flex flex-wrap justify-center gap-3 text-xs uppercase tracking-wide text-ink-muted">
            {departments.map((dept) => (
              <span key={dept} className="rounded-full border border-white/10 px-4 py-2">
                {dept}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamData.map((member, i) => (
              <FadeInUp key={member.slug} delay={i * 0.06}>
                <Link
                  href={`/team/${member.slug}`}
                  className="group glass-panel flex h-full flex-col gap-5 rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet/40"
                >
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl font-display text-xl font-bold text-bg"
                    style={{ background: `linear-gradient(135deg, var(--color-violet) ${20 + i * 6}%, var(--color-cyan))` }}
                  >
                    {initials(member.name)}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">{member.name}</h3>
                    <p className="mt-1 text-xs uppercase tracking-wide text-cyan">{member.role}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-muted">{member.bio}</p>
                  <div className="mt-auto flex items-center gap-3 pt-2">
                    {member.social.twitter && (
                      <span aria-label="Twitter profile"><IconTwitter className="h-4 w-4 text-ink-muted" /></span>
                    )}
                    {member.social.linkedin && (
                      <span aria-label="LinkedIn profile"><IconLinkedin className="h-4 w-4 text-ink-muted" /></span>
                    )}
                    {member.social.github && (
                      <span aria-label="GitHub profile"><IconGithub className="h-4 w-4 text-ink-muted" /></span>
                    )}
                    {member.social.dribbble && (
                      <span aria-label="Dribbble profile"><IconDribbble className="h-4 w-4 text-ink-muted" /></span>
                    )}
                    {member.social.instagram && (
                      <span aria-label="Instagram profile"><IconInstagram className="h-4 w-4 text-ink-muted" /></span>
                    )}
                  </div>
                </Link>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
