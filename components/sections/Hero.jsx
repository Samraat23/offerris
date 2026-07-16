"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import homeData from "@/data/home.json";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import RevealText from "@/components/motion/RevealText";
import { IconBolt } from "@/components/ui/Icons";

export default function Hero() {
  const { hero } = homeData;
  const sectionRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowBackground = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(139,92,246,0.18), transparent 70%)`;

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-32 pb-24"
    >
      {/* Aurora mesh blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden grid-fade-mask">
        <div className="absolute -left-20 top-10 h-[32rem] w-[32rem] animate-aurora rounded-full bg-violet/30 blur-[110px]" />
        <div className="absolute right-[-10%] top-32 h-[28rem] w-[28rem] animate-aurora rounded-full bg-cyan/25 blur-[110px] [animation-delay:3s]" />
        <div className="absolute bottom-[-15%] left-1/3 h-[24rem] w-[24rem] animate-aurora rounded-full bg-magenta/20 blur-[110px] [animation-delay:6s]" />
      </div>

      {/* Mouse-follow glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{ background: glowBackground }}
      />

      {/* Floating orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="absolute left-[8%] top-[22%] h-3 w-3 animate-float-slow rounded-full bg-cyan shadow-[0_0_20px_6px_rgba(34,211,238,0.5)]" />
        <div className="absolute right-[14%] top-[16%] h-2 w-2 animate-float-slower rounded-full bg-magenta shadow-[0_0_18px_5px_rgba(247,37,133,0.5)]" />
        <div className="absolute right-[22%] bottom-[24%] h-4 w-4 animate-float-slow rounded-full bg-violet shadow-[0_0_22px_6px_rgba(139,92,246,0.5)] [animation-delay:2s]" />
        <div className="absolute left-[20%] bottom-[18%] h-2.5 w-2.5 animate-float-slower rounded-full bg-cyan/80 shadow-[0_0_16px_4px_rgba(34,211,238,0.4)] [animation-delay:4s]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-16 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div className="flex flex-col gap-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge>{hero.eyebrow}</Badge>
          </motion.div>

          <h1 className="font-display text-[clamp(2.75rem,7.4vw,7rem)] font-bold leading-[0.98] tracking-tight text-ink">
            <RevealText text={hero.headline.split(" full voltage.")[0]} />{" "}
            <span className="text-gradient">
              <RevealText text="full voltage." delay={0.25} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="max-w-xl text-lg leading-relaxed text-ink-muted"
          >
            {hero.subcopy}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Button href={hero.primaryCta.href} variant="primary">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary" icon={false}>
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden justify-self-end lg:block"
        >
          <div className="glass-panel relative flex h-72 w-72 rotate-3 flex-col justify-between rounded-[2rem] p-7 shadow-[0_20px_80px_-20px_rgba(139,92,246,0.5)]">
            <IconBolt className="h-8 w-8 text-cyan" />
            <div>
              <p className="font-display text-4xl font-bold text-ink">240+</p>
              <p className="mt-1 text-sm text-ink-muted">projects launched at full voltage since 2018</p>
            </div>
          </div>
          <div className="glass-panel absolute -left-16 -bottom-10 flex w-56 -rotate-6 flex-col gap-1 rounded-2xl p-5">
            <p className="font-display text-2xl font-bold text-gradient">98%</p>
            <p className="text-xs text-ink-muted">client retention rate</p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-[0.2em] text-ink-muted">{hero.scrollLabel}</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-5 rounded-full border border-white/20 p-1"
        >
          <span className="block h-1.5 w-1.5 rounded-full bg-cyan" />
        </motion.span>
      </motion.div>
    </section>
  );
}
