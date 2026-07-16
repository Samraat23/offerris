"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import siteData from "@/data/site.json";
import navData from "@/data/nav.json";
import Button from "@/components/ui/Button";
import { ServiceIcon, IconMenu, IconClose, IconChevronDown } from "@/components/ui/Icons";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Close mobile/mega menus on route change. Adjusting state during render
  // (rather than in an effect) avoids the extra render pass an effect-based
  // reset would trigger. See: https://react.dev/learn/you-might-not-need-an-effect
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setMegaOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div
          className={`flex items-center justify-between rounded-full px-5 py-3 transition-all duration-300 ${
            scrolled ? "glass-panel shadow-[0_8px_40px_-15px_rgba(0,0,0,0.6)]" : "border border-transparent"
          }`}
        >
          <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-ink">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet to-cyan text-sm font-black text-bg">
              P
            </span>
            {siteData.logoText}
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navData.primary.map((link) =>
              link.megaMenu ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive(link.href) ? "text-cyan" : "text-ink-muted hover:text-ink"
                    }`}
                    aria-expanded={megaOpen}
                  >
                    {link.label}
                    <IconChevronDown className={`h-3.5 w-3.5 transition-transform ${megaOpen ? "rotate-180" : ""}`} />
                  </Link>
                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="glass-panel absolute left-1/2 top-full mt-3 w-[680px] -translate-x-1/2 rounded-3xl p-6 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]"
                      >
                        <div className="grid grid-cols-2 gap-2">
                          {navData.servicesMenu.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              className="group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-white/5"
                            >
                              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 text-cyan transition-colors group-hover:bg-cyan/15">
                                <ServiceIcon name={service.icon} className="h-5 w-5" />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold text-ink">{service.title}</span>
                                <span className="mt-0.5 block text-xs leading-relaxed text-ink-muted">
                                  {service.description}
                                </span>
                              </span>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-4 flex items-center justify-between rounded-2xl bg-gradient-to-r from-violet/15 to-cyan/15 p-4">
                          <span className="text-sm text-ink-muted">Not sure where to start?</span>
                          <Link href="/services" className="text-sm font-semibold text-cyan hover:underline">
                            View all services →
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive(link.href) ? "text-cyan" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:block">
            <Button href={navData.cta.href} variant="primary" className="!px-5 !py-2.5 text-sm">
              {navData.cta.label}
            </Button>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <IconMenu className="h-6 w-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-bg/98 backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-full flex-col overflow-y-auto px-6 py-6">
              <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold text-ink">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet to-cyan text-sm font-black text-bg">
                    P
                  </span>
                  {siteData.logoText}
                </Link>
                <button
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-ink"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <IconClose className="h-6 w-6" />
                </button>
              </div>

              <nav className="mt-12 flex flex-1 flex-col gap-2" aria-label="Mobile">
                {navData.primary.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.4 }}
                  >
                    <Link
                      href={link.href}
                      className="block border-b border-white/5 py-4 font-display text-3xl font-semibold text-ink"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="flex flex-col gap-4 pb-4">
                <Button href={navData.cta.href} variant="primary" className="w-full justify-center">
                  {navData.cta.label}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
