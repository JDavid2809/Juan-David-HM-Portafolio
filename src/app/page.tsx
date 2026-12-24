import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ScrollFocusController } from "@/components/motion/ScrollFocusController";
import { GlobalParticles } from "@/components/ui/GlobalParticles";

export default function Home() {
  return (
    <>
      <GlobalParticles />
      <main className="relative z-10 w-full">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificatesSection />
        <ContactSection />
        <ScrollFocusController />
      </main>
    </>
  );
}
