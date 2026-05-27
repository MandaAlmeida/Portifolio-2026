import { motion } from "motion/react";
import { Briefcase } from "lucide-react";
import { Section } from "@/components/Section";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experiência"
      title={
        <>
          Minha jornada <span className="text-gradient">profissional</span>.
        </>
      }
      subtitle="Desenvolvimento full stack em startups e freelance, com foco em soluções escaláveis e modernas."
    >
      <div className="space-y-8">
        {experience.map((exp, i) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative"
          >
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full glass border border-neon/30">
                  <Briefcase className="h-5 w-5 text-neon" />
                </div>
                {i !== experience.length - 1 && (
                  <div className="mt-2 h-20 w-0.5 bg-gradient-to-b from-neon/50 to-transparent" />
                )}
              </div>

              <div className="pb-8 pt-2 flex-1">
                <div className="mb-1 flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{exp.title}</h3>
                    <p className="text-sm text-neon font-medium">{exp.company}</p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-neon/10 border border-neon/20 text-neon"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
