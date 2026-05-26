import { Coffee } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border mt-20">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="rounded-full text-neon flex items-center justify-center font-bold gap-1">
            <span className="leading-none mr-0.5">&lt;</span>
            <Coffee className="h-4 w-4 text-neon" />
            <span className="leading-none ml-0.5">/&gt;</span>
          </div>
          <span>© 2026 Amanda Almeida · Feito com café e código.</span>
        </div>
        <div className="flex gap-6">
          <a href="#sobre" className="hover:text-foreground transition">
            Sobre
          </a>
          <a href="#portfolio" className="hover:text-foreground transition">
            Projetos
          </a>
          <a href="#contato" className="hover:text-foreground transition">
            Contato
          </a>
        </div>
      </div>
    </footer>
  );
}
