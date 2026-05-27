import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Github } from "lucide-react";
import { Section } from "@/components/Section";
import { ProjectModal } from "@/components/ProjectModal";
import { projects } from "@/data/projects";

interface Project {
  tag: string;
  title: string;
  desc: string;
  fullDesc: string;
  grad: string;
  image: string;
  link: string;
  technologies?: string[];
}

export function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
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
            <motion.button
              key={p.title}
              onClick={() => setSelectedProject(p)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative glass rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-500 block w-full text-left"
            >
              {p.image && (
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full max-h-75 object-cover group-hover:scale-105 transition-transform duration-700"
                />
              )}
              <div className="p-7 flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-widest text-neon mb-2">
                    {p.tag}
                  </div>
                  <h3 className="text-2xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-neon group-hover:translate-x-1 transition" />
              </div>
            </motion.button>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="https://github.com/MandaAlmeida"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-semibold hover:border-neon transition"
          >
            <Github className="h-4 w-4" /> Ver todos no GitHub
          </a>
        </div>
      </Section>

      <ProjectModal
        project={selectedProject}
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
