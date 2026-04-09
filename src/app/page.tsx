import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Consultation } from "@/components/Consultation";
import { CanvasWrapper } from "@/components/CanvasWrapper";
import { Contact } from "@/components/Contact";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white relative">
      {/* Global 3D Background - fixed to top hero section or absolute to screen */}
      <div className="absolute inset-x-0 top-0 h-screen overflow-hidden">
        <CanvasWrapper />
      </div>

      <div className="relative z-10 flex flex-col gap-8 md:gap-16">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Consultation />
      </div>

      <Contact />
    </main>
  );
}
