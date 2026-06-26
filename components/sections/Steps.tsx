"use client";

import { fadeUp, stagger } from "@/lib/animations";
import { motion } from "framer-motion";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const steps = [
  {
    icon: "ti-brand-whatsapp",
    title: "Escríbenos",
    desc: "Contáctanos por WhatsApp. Te respondemos en minutos para resolver tus dudas.",
  },
  {
    icon: "ti-calendar",
    title: "Agenda tu cita",
    desc: "Elige el día y hora que prefieras. Contamos con horarios flexibles para ti.",
  },
  {
    icon: "ti-mood-smile",
    title: "Vuelve a escuchar",
    desc: "Recibe tu evaluación y encuentra la solución auditiva perfecta y discreta.",
  }
];

export function Steps() {
  return (
    <section className="bg-white py-20 md:py-32 px-6 md:px-10 relative overflow-hidden">
      
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-lila-ghost)] rounded-full blur-[120px] opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[var(--color-lila-soft)] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>

      <div className="container mx-auto max-w-[1000px] relative z-10 text-center">
        
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-16 md:mb-24"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-10 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-lila-mid)]"></div>
            <span className="text-[10px] tracking-[3px] uppercase text-[var(--color-lila-mid)] font-semibold">
              Así de fácil
            </span>
            <div className="w-10 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-lila-mid)]"></div>
          </div>
          <h2 className="font-playfair text-[38px] md:text-[46px] font-medium text-[var(--color-ink)] mb-4">
            Tu cita en <em className="italic text-[var(--color-lila-mid)]">3 pasos</em>
          </h2>
        </motion.div>

        {/* Steps Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative"
        >
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[40px] left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-[var(--color-lila-soft)] to-transparent opacity-60"></div>

          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              variants={fadeUp}
              className="relative flex flex-col items-center group"
            >
              {/* Icon Circle */}
              <div className="w-20 h-20 rounded-full bg-[var(--color-surface)] border border-[var(--color-bd)] flex items-center justify-center mb-8 relative z-10 group-hover:bg-[var(--color-lila-ghost)] group-hover:border-[var(--color-lila-mid)] transition-colors duration-500 shadow-sm">
                <i className={`ti ${step.icon} text-[32px] text-[var(--color-lila-mid)] group-hover:text-[var(--color-lila-deep)] transition-colors duration-500`}></i>
                
                {/* Step Number Badge */}
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[var(--color-lila-brand)] border-[3px] border-white flex items-center justify-center text-[var(--color-ink)] text-[12px] font-bold shadow-sm">
                  {idx + 1}
                </div>
              </div>
              
              <h3 className="font-playfair text-[22px] font-semibold text-[var(--color-ink)] mb-4">
                {step.title}
              </h3>
              
              <p className="text-[14px] text-[var(--color-mid)] font-light leading-relaxed max-w-[250px]">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-20 md:mt-28"
        >
          <p className="font-playfair text-[18px] md:text-[22px] italic text-[var(--color-lila-mid)] mb-10">
            "Sea cual sea tu estilo de vida, hay una solución auditiva para ti."
          </p>
          <a 
            href={buildWhatsAppUrl("Hola Dra. Lady Yuliana, me gustaría agendar una valoración gratuita.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-5 rounded-full bg-[var(--color-lila-mid)] hover:bg-[var(--color-lila-deep)] text-white text-[12px] font-bold tracking-[2px] uppercase hover:scale-105 transition-transform duration-300 shadow-lg"
          >
            <i className="ti ti-brand-whatsapp text-[22px]"></i>
            Agenda tu valoración gratuita
          </a>
        </motion.div>

      </div>
    </section>
  );
}
