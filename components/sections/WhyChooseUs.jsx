"use client";

import { motion } from "framer-motion";
import homeData from "@/data/home.json";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";

export default function WhyChooseUs() {
  const { whyChooseUs } = homeData;

  return (
    <section className="relative py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-72 -translate-y-1/2 bg-gradient-to-r from-transparent via-violet/10 to-transparent"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow={whyChooseUs.eyebrow}
          title={whyChooseUs.headline}
          subcopy={whyChooseUs.subcopy}
          align="center"
          className="mb-14"
        />

        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.items.map((item, i) => (
            <motion.div
              key={item.title}
              variants={staggerItem}
              className="glass-panel flex flex-col gap-4 rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-magenta/40"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet/30 to-cyan/20 text-sm font-bold text-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
