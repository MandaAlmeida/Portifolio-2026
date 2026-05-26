import { motion } from "motion/react";
import { ReactNode } from "react";

interface SectionProps {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  children: ReactNode;
}

export function Section({ id, eyebrow, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="relative py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <div className="text-xs uppercase tracking-[0.25em] text-[var(--neon)] mb-4">{eyebrow}</div>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">{title}</h2>
          {subtitle && <p className="mt-5 text-muted-foreground text-lg">{subtitle}</p>}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
