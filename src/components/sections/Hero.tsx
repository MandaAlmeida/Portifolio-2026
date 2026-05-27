import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight, Github, Linkedin, Download } from "lucide-react";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[calc(100vh-4.5rem)] sm:min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-28 pb-12 sm:pb-20"
    >
      <div className="absolute inset-0 bg-cosmic" />
      <div className="absolute inset-0 grid-bg" />
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto max-w-xl sm:max-w-3xl md:max-w-5xl px-4 sm:px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted-foreground mb-8"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon)] animate-pulse-glow" />
          Disponível para novos projetos · 2026
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold md:leading-[1.05] leading-tight"
        >
          Olá, eu sou <span className="text-gradient">Amanda</span>
          <br className="hidden sm:inline" /> Desenvolvedora{" "}
          <span className="text-gradient">Full Stack</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 sm:mt-8 mx-auto max-w-xl md:max-w-2xl text-sm sm:text-base md:text-lg text-muted-foreground px-4"
        >
          Construo interfaces modernas e APIs robustas — unindo design, performance e código limpo
          para transformar ideias em produtos digitais.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#portfolio"
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--neon)] text-[#06121a] px-7 py-3.5 text-sm font-semibold glow hover:scale-105 transition"
          >
            Ver projetos
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
          </a>
          <a
            href="/Amanda_Fonseca_Curriculo.pdf"
            download="Amanda_Fonseca_Curriculo.pdf"
            className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-semibold text-foreground hover:border-neon transition"
          >
            <Download className="h-4 w-4" /> Baixar currículo
          </a>
          <a
            href="https://github.com/MandaAlmeida"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-semibold text-foreground hover:border-[var(--violet)] transition"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/amanda-almeida-bab4541ab/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-semibold text-foreground hover:border-[var(--violet)] transition"
          >
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 sm:mt-20 flex flex-col sm:flex-row items-center justify-center gap-8 text-xs uppercase tracking-widest text-muted-foreground/60"
        >
          <span>React · Next</span>
          <span className="h-px w-12 bg-border" />
          <span>React Native</span>
          <span className="h-px w-12 bg-border" />
          <span>Node · APIs</span>
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute top-1/4 left-4 sm:left-10 h-40 w-40 rounded-full bg-[var(--violet)]/30 blur-3xl animate-float" />
      <div
        className="pointer-events-none absolute bottom-1/4 right-4 sm:right-10 h-56 w-56 rounded-full bg-[var(--cyan)]/25 blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />
    </section>
  );
}
