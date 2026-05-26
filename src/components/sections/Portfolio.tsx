import { motion } from "motion/react";
import { ArrowRight, Github } from "lucide-react";
import { Section } from "@/components/Section";
import { projects } from "@/data/projects";

export function Portfolio() {
  return (
    <Section
      id="portfolio"
      eyebrow="Projetos"
      title={
        <>
          Coisas que <span className="text-gradient">construí</span>.
        </>
      }
      subtitle="Uma seleção de projetos pessoais e profissionais. Veja mais no meu GitHub."
    >
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.a
            key={p.title}
            href="https://github.com/MandaAlmeida"
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="group relative glass rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-500 block"
          >
            <div className={`relative aspect-16/10 bg-gradient-to-br ${p.grad} overflow-hidden`}>
              <div className="absolute inset-0 grid-bg opacity-40" />
              {p.image && (
                <img
                  src={p.image}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
              )}
              <div className="absolute inset-8 rounded-xl bg-background/80 backdrop-blur border border-border shadow-2xl group-hover:scale-105 transition-transform duration-700">
                <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                </div>
                <div className="p-5 space-y-2">
                  <div className="h-2 w-1/3 rounded bg-foreground/20" />
                  <div className="h-2 w-2/3 rounded bg-foreground/10" />
                  <div className="grid grid-cols-3 gap-2 pt-3">
                    <div className="aspect-square rounded bg-[var(--violet)]/30" />
                    <div className="aspect-square rounded bg-[var(--cyan)]/30" />
                    <div className="aspect-square rounded bg-[var(--neon)]/30" />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-7 flex items-start justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-[var(--neon)] mb-2">
                  {p.tag}
                </div>
                <h3 className="text-2xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-[var(--neon)] group-hover:translate-x-1 transition" />
            </div>
          </motion.a>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <a
          href="https://github.com/MandaAlmeida"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-semibold hover:border-[var(--neon)] transition"
        >
          <Github className="h-4 w-4" /> Ver todos no GitHub
        </a>
      </div>
    </Section>
  );
}
