import { ParticleField } from "@/components/ParticleField";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Sobre } from "@/components/sections/Sobre";
import { Stats } from "@/components/sections/Stats";
import { Experience } from "@/components/sections/Experience";
import { Servicos } from "@/components/sections/Servicos";
import { Education } from "@/components/sections/Education";
import { Diferenciais } from "@/components/sections/Diferenciais";
import { Portfolio } from "@/components/sections/Portfolio";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contato } from "@/components/sections/Contato";
import { Footer } from "@/components/sections/Footer";

export function LandingPage({ onAdminClick }: { onAdminClick: () => void }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ParticleField />
      <div className="relative z-10">
        <Nav onAdminClick={onAdminClick} />
        <Hero />
        <Stats />
        <Sobre />
        <Experience />
        <Servicos />
        <Education />
        <Diferenciais />
        <Portfolio />
        {/* <Testimonials /> */}
        <Contato />
        <Footer />
      </div>
    </div>
  );
}
