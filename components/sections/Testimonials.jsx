"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import testimonialsData from "@/data/testimonials.json";
import SectionHeading from "@/components/ui/SectionHeading";
import { IconStar, IconArrowRight } from "@/components/ui/Icons";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonialsData.length;

  const next = () => setIndex((i) => (i + 1) % total);
  const prev = () => setIndex((i) => (i - 1 + total) % total);

  const current = testimonialsData[index];

  return (
    <section className="relative py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/10 blur-[140px]"
      />
      <div className="relative mx-auto max-w-4xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Client Voices"
          title="Brands running at Pulseforge speed."
          align="center"
          className="mb-14"
        />

        <div className="relative min-h-[320px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel flex flex-col items-center gap-6 rounded-[2rem] p-8 text-center md:p-14"
            >
              <div className="flex items-center gap-1 text-cyan">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStar key={i} className={`h-5 w-5 ${i < current.rating ? "" : "opacity-25"}`} />
                ))}
              </div>
              <p className="font-display text-xl font-medium leading-relaxed text-ink md:text-2xl">
                &ldquo;{current.quote}&rdquo;
              </p>
              <div>
                <p className="text-sm font-semibold text-ink">{current.name}</p>
                <p className="text-xs text-ink-muted">
                  {current.role}, {current.company}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-ink transition-colors hover:border-cyan/50 hover:text-cyan"
          >
            <IconArrowRight className="h-4 w-4 rotate-180" />
          </button>
          <div className="flex items-center gap-2">
            {testimonialsData.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-cyan" : "w-2 bg-white/20"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-ink transition-colors hover:border-cyan/50 hover:text-cyan"
          >
            <IconArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
