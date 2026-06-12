import { ButterflyProvider } from '@/components/butterfly/ButterflyContext';
import ButterflyLoader from '@/components/butterfly/ButterflyLoader';
import Ambience from '@/components/effects/Ambience';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ContactSection from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <ButterflyProvider>
      {/* Scroll-progress bar + cursor glow */}
      <Ambience />

      {/* Persistent 3D butterfly — lives above all sections */}
      <ButterflyLoader />

      {/* Sticky navigation */}
      <Navigation />

      {/* One-page layout */}
      <main className="grain">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
    </ButterflyProvider>
  );
}
