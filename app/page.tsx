import AnimatedBackground from "@/src/components/AnimatedBackground";
import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import Skills from "@/src/components/Skills";
import CaseStudies from "@/src/components/CaseStudies";
import ExperienceTimeline from "@/src/components/ExperienceTimeline";
import Education from "@/src/components/Education";
import Contact from "@/src/components/Contact";
import Footer from "@/src/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar />
      
      <div className="relative z-10 flex flex-col gap-12">
        <Hero />
        <Skills />
        <CaseStudies />
        <ExperienceTimeline />
        <Education />
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
