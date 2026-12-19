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
    <div className="min-h-screen bg-[#F5F3EE] flex flex-col selection:bg-[#C7FF3D] selection:text-black">
      {/* 3-Zone Navigation Header */}
      <Navbar />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* Editorial Hero */}
        <Hero />

        {/* Horizontal Marquee */}
        <MarqueeStrip />

        {/* Professional About */}
        <About />

        {/* 4 Editorial Capability Pillars */}
        <Capabilities />

        {/* Flagship Hirevium & Curated Selected Projects */}
        <FeaturedProjects />

        {/* Interactive D3 Bubble Chart: Technologies × Projects Force Graph */}
        <TechBubbleChart />

        {/* Algorithmic Rigor & LeetCode (60+ Solved, Java) */}
        <LeetCodeSection />

        {/* Categorized Technical Skills */}
        <SkillsSection />

        {/* Industry Experience & Academic Timeline */}
        <ExperienceSection />

        {/* GDG on Campus Leadership */}
        <GdgLeadership />

        {/* Interactive Recruiter Contact Section */}
        <ContactSection />
      </main>

      {/* Clean Editorial Footer */}
      <Footer />
    </div>
  );
}
