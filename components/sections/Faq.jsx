import faqData from "@/data/faq.json";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";

export default function Faq() {
  return (
    <section id="faq" className="relative py-24">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Questions"
          title="Everything you're wondering before you reach out."
          align="center"
          className="mb-14"
        />
        <Accordion items={faqData} />
      </div>
    </section>
  );
}
