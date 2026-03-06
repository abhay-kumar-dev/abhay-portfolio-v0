import { Navigation } from "@/components/portfolio/Navigation";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { ParticleBackground } from "@/components/portfolio/ParticleBackground";
import { CursorGlow } from "@/components/portfolio/CursorGlow";

export default function Portfolio() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Interactive background effects */}
      <ParticleBackground />
      <CursorGlow />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
