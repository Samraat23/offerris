import contactData from "@/data/contact.json";
import Badge from "@/components/ui/Badge";
import FadeInUp from "@/components/motion/FadeInUp";
import ContactForm from "@/components/sections/ContactForm";
import { IconMail, IconPhone, IconPin, IconClock } from "@/components/ui/Icons";

export const metadata = {
  title: "Contact Us",
  description: "Tell Pulseforge about your project. Book a strategy call or reach out directly — we respond within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-violet/20 blur-[120px]"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <FadeInUp>
            <Badge className="mx-auto">Let&apos;s Talk</Badge>
          </FadeInUp>
          <FadeInUp delay={0.08}>
            <h1 className="mt-6 font-display text-[clamp(2.4rem,6vw,5.2rem)] font-bold leading-[1.02] tracking-tight text-ink">
              Tell us where you&apos;re headed.
            </h1>
          </FadeInUp>
          <FadeInUp delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
              Share a few details about your project and a strategist will respond within one business day.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <FadeInUp>
            <ContactForm />
          </FadeInUp>

          <FadeInUp delay={0.1} className="flex flex-col gap-6">
            <div className="glass-panel rounded-3xl p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-cyan">
                  <IconPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Office</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink">
                    {contactData.office.name}
                    <br />
                    {contactData.office.addressLine1}
                    <br />
                    {contactData.office.addressLine2}
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-cyan">
                  <IconMail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Email</p>
                  <a href={`mailto:${contactData.email}`} className="mt-1 block text-sm text-ink hover:text-cyan">
                    {contactData.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-cyan">
                  <IconPhone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Phone</p>
                  <a href={`tel:${contactData.phone}`} className="mt-1 block text-sm text-ink hover:text-cyan">
                    {contactData.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-cyan">
                  <IconClock className="h-5 w-5" />
                </span>
                <div className="w-full">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Business Hours</p>
                  <ul className="mt-2 flex flex-col gap-1">
                    {contactData.businessHours.map((slot) => (
                      <li key={slot.days} className="flex justify-between text-sm text-ink-muted">
                        <span>{slot.days}</span>
                        <span className="text-ink">{slot.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div
              aria-hidden="false"
              role="img"
              aria-label={contactData.mapEmbedPlaceholder}
              className="glass-panel relative flex h-48 items-center justify-center overflow-hidden rounded-3xl"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(139,92,246,0.25),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(34,211,238,0.2),transparent_60%)]" />
              <p className="relative px-6 text-center text-xs text-ink-muted">{contactData.mapEmbedPlaceholder}</p>
            </div>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
