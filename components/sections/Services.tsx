"use client";

import { fadeUp, stagger } from "@/lib/animations";
import { motion } from "framer-motion";

const services = [
  {
    icon: "ti-activity",
    title: "Evaluación auditiva",
    desc: "Evaluación completa y precisa antes de decidir el mejor audífono para cada paciente, garantizando un diagnóstico exacto.",
    color: "bg-white",
    textColor: "text-[var(--color-ink-2)]",
    iconColor: "text-[var(--color-lila-mid)]",
    iconBg: "bg-[var(--color-lila-ghost)]",
    border: "border border-[var(--color-bd)] hover:border-[var(--color-lila-light)]",
  },
  {
    icon: "ti-device-audio-tape",
    title: "Adaptación de audífonos",
    desc: "Con más de 30 años de experiencia, buscamos la mejor opción discreta y tecnológica para un resultado auditivo perfecto.",
    color: "bg-gradient-to-br from-[var(--color-lila-mid)] to-[var(--color-lila-deep)]",
    textColor: "text-white",
    iconColor: "text-white",
    iconBg: "bg-white/10 backdrop-blur-md",
    border: "border border-transparent shadow-[0_15px_30px_rgba(123,77,191,0.3)] hover:shadow-[0_20px_40px_rgba(123,77,191,0.5)]",
  },
  {
    icon: "ti-wave-sine",
    title: "Manejo del Tinnitus",
    desc: "El tinnitus es un zumbido muy incómodo. Ofrecemos diagnóstico especializado y opciones de manejo 100% personalizadas.",
    color: "bg-white",
    textColor: "text-[var(--color-ink-2)]",
    iconColor: "text-[var(--color-lila-mid)]",
    iconBg: "bg-[var(--color-lila-ghost)]",
    border: "border border-[var(--color-bd)] hover:border-[var(--color-lila-light)]",
  }
];

export function Services() {
  return (
    <section id="services" className="bg-[var(--color-surface)] py-20 md:py-32 px-6 md:px-10 relative overflow-hidden">
      {/* Background Decorators */}
      <div className="absolute top-40 left-0 w-72 h-72 bg-[var(--color-lila-ghost)] rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      
      <div className="container mx-auto max-w-[1200px] relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16 md:mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-10 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-lila-mid)]"></div>
            <span className="text-[10px] tracking-[3px] uppercase text-[var(--color-lila-mid)] font-semibold">
              Lo que ofrecemos
            </span>
            <div className="w-10 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-lila-mid)]"></div>
          </div>
          
          <h2 className="font-playfair text-[38px] md:text-[46px] font-medium text-[var(--color-ink)] mb-4">
            Nuestros <em className="italic text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-lila-deep)] to-[var(--color-lila-bright)]">servicios</em>
          </h2>
          <p className="text-[14px] md:text-[16px] text-[var(--color-mid)] font-light max-w-[500px] mx-auto">
            Atención integral y personalizada para niños, jóvenes, adultos y adultos mayores.
          </p>
        </motion.div>

        {/* Services Editorial List (No more repetitive cards!) */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="flex flex-col border-t border-[var(--color-bd)]"
        >
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              variants={fadeUp}
              className="group relative flex flex-col md:flex-row md:items-center justify-between py-12 md:py-16 px-6 md:px-12 border-b border-[var(--color-bd)] hover:bg-[var(--color-lila-ghost)] transition-colors duration-500 cursor-pointer overflow-hidden"
            >
              {/* Huge Background Number */}
              <div className="absolute left-[-20px] top-[-20px] md:left-4 md:top-1/2 md:-translate-y-1/2 text-[120px] md:text-[180px] font-playfair font-bold text-[var(--color-lila-deep)] opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 pointer-events-none select-none">
                0{idx + 1}
              </div>

              {/* Content Left */}
              <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-16 lg:gap-24 w-full">
                {/* Icon Circle */}
                <div className="w-16 h-16 md:w-24 md:h-24 shrink-0 rounded-[20px] md:rounded-[30px] bg-white border border-[var(--color-bd)] shadow-[0_10px_30px_rgba(61,31,110,0.05)] flex items-center justify-center group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[var(--color-lila-mid)] group-hover:to-[var(--color-lila-deep)] group-hover:border-transparent transition-all duration-500">
                  <i className={`ti ${service.icon} text-[32px] md:text-[40px] text-[var(--color-lila-mid)] group-hover:text-white transition-colors duration-500`} aria-hidden="true"></i>
                </div>

                {/* Text Block */}
                <div className="flex-1">
                  <h3 className="font-playfair text-[24px] md:text-[32px] font-medium text-[var(--color-ink)] mb-3 group-hover:text-[var(--color-lila-deep)] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-[var(--color-mid)] font-light leading-relaxed max-w-[500px]">
                    {service.desc}
                  </p>
                </div>

                {/* Action / CTA */}
                <div className="hidden md:flex items-center gap-3 mt-6 md:mt-0 shrink-0">
                  <span className="text-[11px] font-semibold tracking-[2px] uppercase text-[var(--color-lila-mid)] opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                    Saber más
                  </span>
                  <div className="w-12 h-12 rounded-full border border-[var(--color-bd)] flex items-center justify-center group-hover:bg-[var(--color-lila-mid)] group-hover:border-[var(--color-lila-mid)] transition-colors duration-500">
                    <i className="ti ti-arrow-right text-[18px] text-[var(--color-mid)] group-hover:text-white transition-colors duration-500 -rotate-45 group-hover:rotate-0"></i>
                  </div>
                </div>
              </div>

              {/* Mobile CTA (visible only on small screens) */}
              <div className="flex md:hidden items-center gap-3 mt-8 relative z-10">
                <span className="text-[11px] font-semibold tracking-[2px] uppercase text-[var(--color-lila-mid)]">
                  Saber más
                </span>
                <i className="ti ti-arrow-right text-[16px] text-[var(--color-lila-mid)]"></i>
              </div>
              
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
}
