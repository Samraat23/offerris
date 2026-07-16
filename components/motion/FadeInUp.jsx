"use client";

import { motion } from "framer-motion";

export default function FadeInUp({
  children,
  delay = 0,
  duration = 0.6,
  distance = 28,
  className = "",
  as = "div",
  once = true,
  ...rest
}) {
  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.25 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
