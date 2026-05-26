import { motion } from "motion/react";
import { Section } from "@/components/Section";
import { services } from "@/data/services";

export function Servicos() {
  return (
    <Section
      id="servicos"
      eyebrow="O que eu faço"
      title={<>Soluções <span className="text-gradient">end-to-end</span> em código.</>}
      subtitle="Atuo em todas as etapas — do conceito ao deploy — entregando produtos digitais com qualidade e cuidado."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group relative glass rounded-2xl p-7 overflow-hidden hover:border-[var(--violet)] transition-all duration-500 hover:-translate-y-1"
          >
            <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[var(--violet)]/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <s.icon className="h-9 w-9 text-[var(--neon)] mb-5 relative" />
            <h3 className="text-xl font-semibold relative">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground relative">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
