"use client";

import { motion } from "framer-motion";
import homeData from "@/data/home.json";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";

export default function Stats() {
  const { stats } = homeData;

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <StaggerContainer className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={staggerItem} className="glass-panel rounded-3xl p-6 text-center md:p-8">
              <p className="font-display text-[clamp(2rem,4vw,3.2rem)] font-bold text-gradient">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-ink-muted">{stat.label}</p>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
