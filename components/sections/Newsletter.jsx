"use client";

import { useState } from "react";
import homeData from "@/data/home.json";
import FadeInUp from "@/components/motion/FadeInUp";

export default function Newsletter() {
  const { newsletter } = homeData;
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <FadeInUp>
          <div className="glass-panel relative overflow-hidden rounded-[2.5rem] p-10 text-center md:p-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet/15 via-transparent to-cyan/10"
            />
            <div className="relative flex flex-col items-center gap-5">
              <h2 className="font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-semibold text-ink">
                {newsletter.headline}
              </h2>
              <p className="max-w-md text-sm text-ink-muted md:text-base">{newsletter.subcopy}</p>

              {submitted ? (
                <p className="mt-2 text-sm font-medium text-cyan">You&apos;re in. First pulse lands next month.</p>
              ) : (
                <form onSubmit={handleSubmit} className="mt-2 flex w-full max-w-md flex-col gap-3 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={newsletter.placeholder}
                    className="w-full min-w-0 rounded-full border border-white/10 bg-white/5 px-5 py-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-cyan/50 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3.5 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
                  >
                    {newsletter.cta}
                  </button>
                </form>
              )}
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
