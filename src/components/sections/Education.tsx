import { motion } from "motion/react";
import { BookOpen, Award, Globe } from "lucide-react";
import { Section } from "@/components/Section";
import { education } from "@/data/education";

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Formação"
      title={
        <>
          Educação e <span className="text-gradient">desenvolvimento</span>.
        </>
      }
      subtitle="Formação acadêmica, cursos complementares e idiomas."
    >
      <div className="grid md:grid-cols-3 gap-8">
        {/* Formação Acadêmica */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-3xl p-6 border border-white/10"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neon/20">
              <BookOpen className="h-5 w-5 text-neon" />
            </div>
            <h3 className="text-lg font-semibold">Formação Acadêmica</h3>
          </div>

          <div className="space-y-4">
            <div>
              <p className="font-medium text-foreground">{education.degree.title}</p>
              <p className="text-xs text-neon font-medium mt-1">{education.degree.school}</p>
              <p className="text-xs text-muted-foreground mt-1">{education.degree.period}</p>
              <span className="inline-block mt-2 px-2 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
                {education.degree.status}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Cursos Complementares */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass rounded-3xl p-6 border border-white/10"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neon/20">
              <Award className="h-5 w-5 text-neon" />
            </div>
            <h3 className="text-lg font-semibold">Cursos</h3>
          </div>

          <div className="space-y-3">
            {education.courses.map((course) => (
              <div key={course.title}>
                <p className="text-sm font-medium text-foreground">{course.title}</p>
                <p className="text-xs text-muted-foreground">{course.provider}</p>
                <p className="text-xs text-neon/60 mt-1">{course.year}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Idiomas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass rounded-3xl p-6 border border-white/10"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neon/20">
              <Globe className="h-5 w-5 text-neon" />
            </div>
            <h3 className="text-lg font-semibold">Idiomas</h3>
          </div>

          <div className="space-y-3">
            {education.languages.map((lang) => (
              <div key={lang.language}>
                <p className="text-sm font-medium text-foreground">{lang.language}</p>
                <p className="text-xs text-muted-foreground mt-1">{lang.level}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
