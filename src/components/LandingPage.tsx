import { ParticleField } from "@/components/ParticleField";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Sobre } from "@/components/sections/Sobre";
import { Servicos } from "@/components/sections/Servicos";
import { Diferenciais } from "@/components/sections/Diferenciais";
import { Portfolio } from "@/components/sections/Portfolio";
import { Contato } from "@/components/sections/Contato";
import { Footer } from "@/components/sections/Footer";

export function LandingPage({ onAdminClick }: { onAdminClick: () => void }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ParticleField />
      <div className="relative z-10">
        <Nav onAdminClick={onAdminClick} />
        <Hero />
        <Sobre />
        <Servicos />
        <Diferenciais />
        <Portfolio />
        <Contato />
        <Footer />
      </div>
    </div>
  );
}
