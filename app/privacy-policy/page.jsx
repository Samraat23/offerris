import siteData from "@/data/site.json";
import Badge from "@/components/ui/Badge";
import FadeInUp from "@/components/motion/FadeInUp";

export const metadata = {
  title: "Privacy Policy",
  description: "Read the Pulseforge privacy policy to understand how we collect, use, and protect your information.",
};

const sections = [
  {
    title: "1. Information We Collect",
    body: "We collect information you provide directly to us — such as your name, email address, company, and project details — when you submit a contact form, subscribe to our newsletter, or engage us for services. We also collect limited technical data automatically, including IP address, browser type, and pages visited, through standard analytics tools.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use the information we collect to respond to inquiries, deliver contracted services, send newsletter updates you've opted into, improve our website and offerings, and comply with legal obligations. We do not sell your personal information to third parties.",
  },
  {
    title: "3. Cookies & Tracking",
    body: "Our website uses cookies and similar technologies to understand site usage and improve performance. You can control cookie preferences through your browser settings; disabling cookies may affect certain site functionality.",
  },
  {
    title: "4. Data Sharing",
    body: "We may share information with service providers who support our operations — such as hosting, email delivery, and analytics platforms — under agreements that require them to protect your data. We may also disclose information if required by law.",
  },
  {
    title: "5. Data Retention",
    body: "We retain personal information for as long as necessary to fulfill the purposes described in this policy, unless a longer retention period is required by law or legitimate business need, such as active client contracts.",
  },
  {
    title: "6. Your Rights",
    body: "Depending on your jurisdiction, you may have rights to access, correct, delete, or restrict the use of your personal information. To exercise these rights, contact us using the details below.",
  },
  {
    title: "7. Security",
    body: "We implement reasonable administrative, technical, and physical safeguards designed to protect personal information from unauthorized access, disclosure, or misuse.",
  },
  {
    title: "8. Changes to This Policy",
    body: "We may update this privacy policy periodically. Material changes will be reflected by an updated revision date at the top of this page.",
  },
  {
    title: "9. Contact Us",
    body: `Questions about this privacy policy can be directed to ${siteData.email}.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="relative pt-40 pb-24">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <FadeInUp>
          <Badge>Legal</Badge>
        </FadeInUp>
        <FadeInUp delay={0.08}>
          <h1 className="mt-6 font-display text-[clamp(2rem,5vw,3.4rem)] font-bold tracking-tight text-ink">
            Privacy Policy
          </h1>
        </FadeInUp>
        <FadeInUp delay={0.14}>
          <p className="mt-4 text-sm text-ink-muted">Last updated: July 1, 2026</p>
        </FadeInUp>

        <div className="mt-12 flex flex-col gap-10">
          {sections.map((section, i) => (
            <FadeInUp key={section.title} delay={Math.min(i * 0.03, 0.3)}>
              <h2 className="font-display text-xl font-semibold text-ink">{section.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted md:text-base">{section.body}</p>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
