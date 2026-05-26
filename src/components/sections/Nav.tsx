import { ArrowRight } from "lucide-react";
import logo from "@/assets/logo_portifolio.png";

interface NavProps {
  onAdminClick?: () => void;
}

export function Nav({ onAdminClick }: NavProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mt-4 flex max-w-6xl items-center justify-between rounded-2xl glass px-5 py-3 mx-4 md:mx-auto">
        <a href="#top" className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="h-8 w-8 rounded-full object-cover" />
          <span className="font-display text-lg font-semibold tracking-tight text-gradient">
            Amanda Almeida
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          <a href="#sobre" className="hover:text-foreground transition">
            Sobre
          </a>
          <a href="#stack" className="hover:text-foreground transition">
            Stack
          </a>
          <a href="#portfolio" className="hover:text-foreground transition">
            Projetos
          </a>
          <a href="#contato" className="hover:text-foreground transition">
            Contato
          </a>
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contato"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--neon)] text-[#06121a] px-4 py-2 text-sm font-medium glow hover:scale-[1.03] transition"
          >
            Contato <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
