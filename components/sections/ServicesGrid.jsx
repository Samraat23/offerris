"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import servicesData from "@/data/services.json";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";
import { ServiceIcon, IconArrowRight } from "@/components/ui/Icons";

const SPANS = [
  "lg:col-span-4 lg:row-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
];

export default function ServicesGrid() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title="Eight disciplines. One current."
          subcopy="Every service is built to work standalone or as part of a full-stack engagement — strategy, design, and engineering moving together."
          className="mb-14"
        />

        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {servicesData.map((service, i) => (
            <motion.div key={service.slug} variants={staggerItem} className={SPANS[i % SPANS.length]}>
              <Link
                href={`/services/${service.slug}`}
                className="group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet/40 hover:bg-white/[0.05] hover:shadow-[0_0_50px_-18px_rgba(139,92,246,0.6)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-violet/20 to-cyan/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-cyan transition-colors group-hover:bg-cyan/15">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </span>
                <div className="relative">
                  <h3 className="font-display text-xl font-semibold text-ink">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{service.shortDescription}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan">
                    Explore service
                    <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
