import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MarqueeStrip from '@/components/MarqueeStrip';
import About from '@/components/About';
import Capabilities from '@/components/Capabilities';
import FeaturedProjects from '@/components/FeaturedProjects';
import TechBubbleChart from '@/components/TechBubbleChart';
import LeetCodeSection from '@/components/LeetCodeSection';
import ExperienceSection from '@/components/ExperienceSection';
import GdgLeadership from '@/components/GdgLeadership';
import SkillsSection from '@/components/SkillsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#101113] text-[#F1F0EC] selection:bg-[#7798B8] selection:text-[#101113]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <MarqueeStrip />
        <About />
        <Capabilities />
        <FeaturedProjects />
        <TechBubbleChart />
        <LeetCodeSection />
        <SkillsSection />
        <ExperienceSection />
        <GdgLeadership />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
