"use client";

import { fadeUp, stagger } from "@/lib/animations";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const faqs = [
  {
    question: "¿Duele el examen de audiometría?",
    answer: "No, en absoluto. La audiometría es un examen completamente indoloro y no invasivo. Solo te colocarás unos auriculares en una cabina insonorizada y nos indicarás cuándo escuchas diferentes tonos y volúmenes."
  },
  {
    question: "¿Los audífonos modernos se notan mucho?",
    answer: "La tecnología ha avanzado muchísimo. Hoy en día contamos con audífonos intrauriculares (que van dentro del canal auditivo) y modelos retroauriculares tan pequeños y delgados que son prácticamente invisibles detrás de la oreja. Todo depende de tu anatomía y grado de pérdida."
  },
  {
    question: "¿Cuánto dura la batería de un audífono?",
    answer: "Depende del modelo. Si usas baterías tradicionales, pueden durar entre 5 y 14 días. Sin embargo, la mayoría de los audífonos modernos son recargables (como un celular); los cargas durante la noche y te garantizan más de 24 horas de uso continuo."
  },
  {
    question: "¿Tienen opciones de financiamiento o pago a cuotas?",
    answer: "Sí, entendemos que es una inversión importante para tu salud. Ofrecemos diferentes planes de financiamiento, recibimos todas las tarjetas de crédito y manejamos alianzas para facilitar tu acceso a la mejor tecnología auditiva."
  },
  {
    question: "¿Qué pasa si mis audífonos se desprograman o fallan?",
    answer: "Tu inversión está respaldada. Ofrecemos garantía directa, mantenimiento preventivo y recalibración sin costo adicional durante el periodo de adaptación. Nuestro compromiso es acompañarte en todo el proceso, no solo en la venta."
  }
];

function FAQItem({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void }) {
  return (
    <motion.div 
      variants={fadeUp}
      className={`border-b border-[var(--color-bd)] overflow-hidden transition-colors duration-300 ${isOpen ? 'bg-[var(--color-lila-ghost)]/30 rounded-2xl border-transparent px-6' : 'py-2'}`}
    >
      <button 
        onClick={onClick}
        className={`flex items-center justify-between w-full text-left py-6 ${isOpen ? '' : 'px-2 md:px-4'}`}
      >
        <span className={`text-[15px] md:text-[17px] font-medium pr-8 transition-colors duration-300 ${isOpen ? 'text-[var(--color-lila-mid)]' : 'text-[var(--color-ink)]'}`}>
          {question}
        </span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-500 ${isOpen ? 'bg-[var(--color-lila-mid)] text-white rotate-180' : 'bg-[var(--color-surface)] text-[var(--color-mid)] group-hover:bg-[var(--color-lila-ghost)]'}`}>
          <i className="ti ti-chevron-down text-[18px]"></i>
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="pb-8 text-[14px] text-[var(--color-mid)] font-light leading-relaxed pr-8 md:pr-16">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First one open by default

  return (
    <section id="faq" className="bg-[var(--color-surface)] py-20 md:py-32 px-6 md:px-10 relative">
      <div className="container mx-auto max-w-[900px]">
        
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-[1px] bg-[var(--color-lila-mid)]"></div>
            <span className="text-[10px] tracking-[3px] uppercase text-[var(--color-lila-mid)] font-bold">
              Despejamos tus dudas
            </span>
            <div className="w-8 h-[1px] bg-[var(--color-lila-mid)]"></div>
          </div>
          <h2 className="font-playfair text-[34px] md:text-[42px] font-medium text-[var(--color-ink)] mb-4">
            Preguntas <em className="italic text-[var(--color-lila-mid)]">Frecuentes</em>
          </h2>
          <p className="text-[14px] md:text-[16px] text-[var(--color-mid)] font-light">
            Es normal tener dudas antes de dar el primer paso. Aquí respondemos las consultas más comunes de nuestros pacientes.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="flex flex-col gap-2"
        >
          {faqs.map((faq, index) => (
            <FAQItem 
              key={index} 
              question={faq.question} 
              answer={faq.answer} 
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
}
