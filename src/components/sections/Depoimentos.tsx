import { motion } from "motion/react";
import { Star } from "lucide-react";
import { Section } from "@/components/Section";
import { testimonials } from "@/data/testimonials";

export function Depoimentos() {
  return (
    <Section
      id="depoimentos"
      eyebrow="Depoimentos"
      title={<>Quem sonha com a gente, <span className="text-gradient">recomenda</span>.</>}
    >
      <div className="grid md:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass rounded-2xl p-7 flex flex-col"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="h-4 w-4 fill-[var(--neon)] text-[var(--neon)]" />
              ))}
            </div>
            <p className="text-foreground/90 flex-1">"{t.text}"</p>
            <div className="mt-6 pt-6 border-t border-border">
              <div className="font-semibold">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
