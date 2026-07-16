"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import teamData from "@/data/team.json";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";

function initials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

export default function TeamPreview() {
  const featured = teamData.slice(0, 4);

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="The People"
            title="Senior talent. No hand-offs."
            subcopy="The strategists, designers, and engineers who show up on your kickoff call are the same ones shipping your project."
          />
          <Button href="/team" variant="secondary" className="shrink-0">
            Meet the full team
          </Button>
        </div>

        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((member, i) => (
            <motion.div key={member.slug} variants={staggerItem}>
              <Link
                href={`/team/${member.slug}`}
                className="group glass-panel flex h-full flex-col gap-4 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40"
              >
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl font-display text-xl font-bold text-bg"
                  style={{
                    background: `linear-gradient(135deg, var(--color-violet) ${20 + i * 8}%, var(--color-cyan))`,
                  }}
                >
                  {initials(member.name)}
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">{member.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-wide text-cyan">{member.role}</p>
                </div>
                <p className="text-sm leading-relaxed text-ink-muted">{member.bio.slice(0, 92)}…</p>
              </Link>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
