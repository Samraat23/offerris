import siteData from "@/data/site.json";
import Badge from "@/components/ui/Badge";
import FadeInUp from "@/components/motion/FadeInUp";

export const metadata = {
  title: "Terms & Conditions",
  description: "Review the terms and conditions governing use of the Pulseforge website and engagement of Pulseforge services.",
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: `By accessing or using the ${siteData.name} website, you agree to be bound by these Terms & Conditions. If you do not agree, please discontinue use of the site.`,
  },
  {
    title: "2. Services",
    body: "Pulseforge provides digital agency services including but not limited to website design and development, mobile app development, SEO, email marketing, social media marketing, custom web application development, WordPress development, and UI/UX design. Specific service engagements are governed by a separate signed service agreement or statement of work.",
  },
  {
    title: "3. Intellectual Property",
    body: "All content on this website, including text, graphics, logos, and design elements, is the property of Pulseforge unless otherwise noted, and is protected by applicable intellectual property laws. Client project deliverables are governed by the intellectual property terms of the applicable service agreement.",
  },
  {
    title: "4. User Conduct",
    body: "You agree not to use this website for any unlawful purpose, to attempt unauthorized access to our systems, or to interfere with the site's normal operation.",
  },
  {
    title: "5. Payment & Engagements",
    body: "Fees, payment schedules, and deliverables for client engagements are defined in individual service agreements. Late payments may result in pause of active work at Pulseforge's discretion.",
  },
  {
    title: "6. Limitation of Liability",
    body: "Pulseforge is not liable for any indirect, incidental, or consequential damages arising from use of this website or our services, to the fullest extent permitted by applicable law.",
  },
  {
    title: "7. Third-Party Links",
    body: "This website may contain links to third-party sites. Pulseforge is not responsible for the content or practices of any linked external site.",
  },
  {
    title: "8. Governing Law",
    body: "These Terms & Conditions are governed by the laws of the State of California, without regard to conflict of law principles.",
  },
  {
    title: "9. Changes to These Terms",
    body: "Pulseforge may revise these terms at any time. Continued use of the website after changes constitutes acceptance of the revised terms.",
  },
  {
    title: "10. Contact Us",
    body: `Questions about these terms can be directed to ${siteData.email}.`,
  },
];

export default function TermsPage() {
  return (
    <section className="relative pt-40 pb-24">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <FadeInUp>
          <Badge>Legal</Badge>
        </FadeInUp>
        <FadeInUp delay={0.08}>
          <h1 className="mt-6 font-display text-[clamp(2rem,5vw,3.4rem)] font-bold tracking-tight text-ink">
            Terms &amp; Conditions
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
