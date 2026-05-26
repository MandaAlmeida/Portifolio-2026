import { motion } from "motion/react";
import { Section } from "@/components/Section";

export function Sobre() {
  return (
    <Section
      id="sobre"
      eyebrow="Sobre mim"
      title={<>Código com <span className="text-gradient">propósito</span> e estética.</>}
      subtitle="Sou Amanda Almeida, desenvolvedora Full Stack apaixonada por construir produtos digitais que unem performance, design e experiência. Trabalho desde a modelagem do banco até a última animação da interface."
    >
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { n: "Full Stack", l: "Front-end + Back-end" },
          { n: "Clean Code", l: "Manutenibilidade em primeiro lugar" },
          { n: "UI focada", l: "Detalhe em cada interação" },
        ].map((s) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-8"
          >
            <div className="text-3xl font-bold text-gradient font-display">{s.n}</div>
            <div className="mt-2 text-muted-foreground">{s.l}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
