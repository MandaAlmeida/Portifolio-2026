import { motion } from "motion/react";
import { Star } from "lucide-react";
import { Section } from "@/components/Section";
import { testimonials } from "@/data/testimonials-data";

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Depoimentos"
      title={
        <>
          O que <span className="text-gradient">clientes</span> dizem.
        </>
      }
      subtitle="Feedback de pessoas que trabalharam comigo e viram seus projetos saírem do papel."
    >
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, i) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass rounded-3xl p-6 border border-white/10 flex flex-col"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-neon text-neon" />
              ))}
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
              "{testimonial.text}"
            </p>

            <div className="flex items-center gap-3 pt-4 border-t border-white/10">
              <div className="text-3xl">{testimonial.avatar}</div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {testimonial.role} • {testimonial.company}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
