"use client";

import Link from "next/link";
import { useState } from "react";
import siteData from "@/data/site.json";
import navData from "@/data/nav.json";
import servicesData from "@/data/services.json";
import { IconTwitter, IconInstagram, IconLinkedin, IconDribbble, IconYoutube, IconArrowUp } from "@/components/ui/Icons";

const SOCIAL_ICONS = {
  twitter: IconTwitter,
  instagram: IconInstagram,
  linkedin: IconLinkedin,
  dribbble: IconDribbble,
  youtube: IconYoutube,
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const year = new Date().getFullYear();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-bg-elevated">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-violet/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-20 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div className="flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet to-cyan text-base font-black text-bg">
                P
              </span>
              {siteData.logoText}
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-ink-muted">{siteData.description}</p>
            <div className="flex items-center gap-3">
              {Object.entries(siteData.social).map(([key, url]) => {
                const Icon = SOCIAL_ICONS[key];
                if (!Icon) return null;
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Pulseforge on ${key}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink-muted transition-colors hover:border-cyan/50 hover:text-cyan"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.14em] text-ink">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              {navData.footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink-muted transition-colors hover:text-cyan">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.14em] text-ink">Services</h3>
            <ul className="flex flex-col gap-3">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-ink-muted transition-colors hover:text-cyan"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-5">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink">Get the Pulse</h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              One email a month. Growth tactics, design breakdowns, zero fluff.
            </p>
            {submitted ? (
              <p className="text-sm font-medium text-cyan">You&apos;re on the list. Welcome aboard.</p>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full min-w-0 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-cyan/50 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-gradient-to-r from-violet to-cyan px-5 py-3 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
                >
                  Subscribe
                </button>
              </form>
            )}
            <ul className="flex flex-col gap-2 pt-1">
              {navData.footerResources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-xs text-ink-muted/80 transition-colors hover:text-cyan">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-ink-muted">
            &copy; {year} {siteData.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-xs text-ink-muted transition-colors hover:text-cyan">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="text-xs text-ink-muted transition-colors hover:text-cyan">
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ink-muted transition-all hover:-translate-y-1 hover:border-cyan/50 hover:text-cyan"
            >
              <IconArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
