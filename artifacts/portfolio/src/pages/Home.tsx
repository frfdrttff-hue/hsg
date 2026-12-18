import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SkillsMarquee from "../components/SkillsMarquee";
import About from "../components/About";
import Services from "../components/Services";
import Methodology from "../components/Methodology";
import Projects from "../components/Projects";
import Stats from "../components/Stats";
import Experience from "../components/Experience";
import Clients from "../components/Clients";
import Certificates from "../components/Certificates";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import FloatingWidgets from "../components/FloatingWidgets";
import { CursorGlow, ScrollProgress } from "../components/design/Primitives";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip text-foreground">
      <ScrollProgress />
      <CursorGlow />

      {/* Ambient page backdrop */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(60rem 40rem at 85% -10%, rgba(0, 229, 160, 0.10), transparent 60%), radial-gradient(50rem 36rem at -10% 15%, rgba(0, 160, 255, 0.07), transparent 62%), radial-gradient(70rem 50rem at 50% 110%, rgba(0, 229, 160, 0.06), transparent 65%)",
          }}
        />
        <div className="absolute inset-0 bg-grid mask-radial opacity-45" />
        <div className="animate-aurora absolute -top-40 start-[-10%] h-[36rem] w-[36rem] rounded-full bg-[#00E5A0]/[0.08] blur-[120px]" />
        <div
          className="animate-aurora absolute top-[45%] end-[-12%] h-[32rem] w-[32rem] rounded-full bg-[#1d8fff]/[0.06] blur-[120px]"
          style={{ animationDelay: "-6s" }}
        />
      </div>
      <div aria-hidden className="noise-bg pointer-events-none fixed inset-0 z-[55] opacity-[0.035] mix-blend-soft-light" />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <SkillsMarquee />
        <About />
        <Services />
        <Methodology />
        <Projects />
        <Stats />
        <Experience />
        <Clients />
        <Certificates />
        <Contact />
        <Footer />
      </div>
      <FloatingWidgets />
    </main>
  );
}
