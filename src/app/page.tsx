import Hero from "@/components/Hero";
import MobileAppsSection from "@/components/MobileAppsSection";
import WebsitesSection from "@/components/WebsitesSection";
import SkillsSection from "@/components/SkillsSection";
import WhyChooseMe from "@/components/WhyChooseMe";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <MobileAppsSection />
      <WebsitesSection />
      <SkillsSection />
      <WhyChooseMe />
      <ContactSection />
    </>
  );
}
