import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { PortfolioProvider } from "@/components/PortfolioProvider";
import { ContactSection } from "@/sections/ContactSection";
import { EducationSection } from "@/sections/EducationSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { ExpertiseSection } from "@/sections/ExpertiseSection";
import { FaqSection } from "@/sections/FaqSection";
import { GallerySection } from "@/sections/GallerySection";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { StackSection } from "@/sections/StackSection";

export default function Home() {
  return (
    <PortfolioProvider>
      <PersonJsonLd />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ExpertiseSection />
        <ExperienceSection />
        <ProjectsSection />
        <StackSection />
        <EducationSection />
        <GallerySection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </PortfolioProvider>
  );
}
