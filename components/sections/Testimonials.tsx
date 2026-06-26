"use client";

import { fadeUp, stagger } from "@/lib/animations";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Carmen Rodríguez",
    age: "68 años",
    quote: "Gracias a la Dra. Lady Yuliana volví a escuchar con claridad las risas de mis nietos. Su paciencia y profesionalismo durante toda la adaptación fueron excepcionales.",
    stars: 5,
  },
  {
    name: "Jorge Mario T.",
    age: "55 años",
    quote: "Pensé que los audífonos serían incómodos y muy visibles, pero me adaptó unos tan pequeños que nadie los nota en mi trabajo. Me cambió la vida al 100%.",
    stars: 5,
  },
  {
    name: "Lucía Gómez",
    age: "72 años",
    quote: "Llevaba años aislándome en las reuniones familiares porque no entendía las conversaciones. La atención de la doctora fue muy cálida y ahora no me pierdo de nada.",
    stars: 5,
  }
];

export function Testimonials() {
  return (
    <section id="testimonios" className="bg-white py-20 md:py-32 px-6 md:px-10 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[var(--color-lila-ghost)] rounded-full blur-[100px] opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[var(--color-lila-soft)] rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

      <div className="container mx-auto max-w-[1200px] relative z-10">
        
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16 md:mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-[1px] bg-[var(--color-lila-mid)]"></div>
            <span className="text-[10px] tracking-[3px] uppercase text-[var(--color-lila-mid)] font-bold">
              Historias Reales
            </span>
            <div className="w-8 h-[1px] bg-[var(--color-lila-mid)]"></div>
          </div>
          <h2 className="font-playfair text-[38px] md:text-[46px] font-medium text-[var(--color-ink)] mb-4">
            Pacientes que <em className="italic text-[var(--color-lila-mid)]">transformaron su vida</em>
          </h2>
          <p className="text-[14px] md:text-[16px] text-[var(--color-mid)] font-light max-w-[600px] mx-auto">
            La mayor satisfacción es ver cómo nuestros pacientes recuperan su independencia y la conexión con sus seres queridos.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {testimonials.map((testimonio, idx) => (
            <motion.div 
              key={idx}
              variants={fadeUp}
              className="bg-[var(--color-surface)] border border-[var(--color-bd)] rounded-[32px] p-8 md:p-10 hover:shadow-[0_20px_40px_rgba(229,179,254,0.3)] hover:-translate-y-2 transition-all duration-500 relative group"
            >
              {/* Quote Icon */}
              <div className="absolute top-8 right-8 text-[var(--color-lila-ghost)] group-hover:text-[var(--color-lila-pale)] transition-colors duration-500">
                <i className="ti ti-quote text-[60px] leading-none opacity-50"></i>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(testimonio.stars)].map((_, i) => (
                  <i key={i} className="ti ti-star-filled text-[14px] text-yellow-400"></i>
                ))}
              </div>

              {/* Quote text */}
              <p className="text-[15px] text-[var(--color-ink-2)] font-light leading-relaxed mb-8 relative z-10 italic">
                "{testimonio.quote}"
              </p>

              {/* Patient Info */}
              <div className="flex items-center gap-4 relative z-10 pt-6 border-t border-[var(--color-bd)]">
                <div className="w-12 h-12 rounded-full bg-[var(--color-lila-light)] flex items-center justify-center text-white font-playfair text-[18px]">
                  {testimonio.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-[14px] font-bold text-[var(--color-ink)]">{testimonio.name}</h4>
                  <p className="text-[12px] text-[var(--color-mid)]">{testimonio.age}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
