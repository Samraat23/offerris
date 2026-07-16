import Hero from "@/components/sections/Hero";
import TrustedLogos from "@/components/sections/TrustedLogos";
import Stats from "@/components/sections/Stats";
import About from "@/components/sections/About";
import ServicesGrid from "@/components/sections/ServicesGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import TeamPreview from "@/components/sections/TeamPreview";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import LatestBlogs from "@/components/sections/LatestBlogs";
import Newsletter from "@/components/sections/Newsletter";
import ContactCta from "@/components/sections/ContactCta";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedLogos />
      <Stats />
      <About />
      <ServicesGrid />
      <WhyChooseUs />
      <TeamPreview />
      <Testimonials />
      <Faq />
      <LatestBlogs />
      <Newsletter />
      <ContactCta />
    </>
  );
}
