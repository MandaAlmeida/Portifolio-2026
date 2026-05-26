import { motion } from "motion/react";
import { Section } from "@/components/Section";
import { differentials } from "@/data/differentials";

export function Diferenciais() {
  return (
    <Section
      id="stack"
      eyebrow="Stack"
      title={<>Tecnologias que <span className="text-gradient">domino</span>.</>}
      subtitle="Ferramentas que uso no dia a dia para construir aplicações modernas."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {differentials.map((d, i) => (
          <motion.div
            key={d.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="flex items-start gap-4 p-5"
          >
            <div className="flex-shrink-0 h-11 w-11 rounded-xl bg-gradient-to-br from-[var(--violet)]/30 to-[var(--cyan)]/20 border border-border flex items-center justify-center glow-cyan">
              <d.icon className="h-5 w-5 text-[var(--neon)]" />
            </div>
            <div>
              <h4 className="font-semibold">{d.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{d.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
