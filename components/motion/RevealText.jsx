"use client";

import { motion } from "framer-motion";

/**
 * Splits text into words and reveals them with a staggered upward mask animation.
 * Intended for headlines.
 */
export default function RevealText({
  text,
  className = "",
  as = "span",
  delay = 0,
  wordDelay = 0.045,
}) {
  const words = text.split(" ");
  const MotionTag = motion[as] || motion.span;

  return (
    <MotionTag className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-top pb-[0.15em]" aria-hidden="true">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: delay + i * wordDelay, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
