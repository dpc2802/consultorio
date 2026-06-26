"use client";

import Image from "next/image";
import { fadeUp, scaleIn } from "@/lib/animations";
import { motion } from "framer-motion";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const stages = [
  {
    id: "mayores",
    title: "Adultos mayores",
    icon: "ti-old",
    desc: "Detectar a tiempo el deterioro auditivo permite adaptar los audífonos indicados y minimizar el riesgo de deterioro cognitivo. Los audífonos modernos son pequeños y muy cómodos.",
    image: "/senior_hearing.png",
    reversed: false
  },
  {
    id: "adultos",
    title: "Adultos",
    icon: "ti-user",
    desc: "Una pérdida auditiva puede aparecer a cualquier edad y limitar las capacidades de comunicación. Evaluarla y darle solución es mi objetivo, mi misión es ayudarte a volver a oír.",
    image: "/adult_hearing.png",
    reversed: true,
  },
  {
    id: "ninos",
    title: "Niños",
    icon: "ti-baby-carriage",
    desc: "La pérdida auditiva en niños no es fácil de detectar. Puede aparecer en los primeros meses o años de vida. La detección temprana es clave para el desarrollo del lenguaje.",
    image: "/child_hearing.png",
    reversed: false
  }
];

export function LifeStages() {
  return (
    <section className="bg-white py-20 md:py-32 px-6 md:px-10">
      <div className="container mx-auto max-w-[1100px]">
        
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16 md:mb-24"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-10 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-lila-mid)]"></div>
            <span className="text-[10px] tracking-[3px] uppercase text-[var(--color-lila-mid)] font-semibold">
              Para cada etapa de la vida
            </span>
            <div className="w-10 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-lila-mid)]"></div>
          </div>
          <h2 className="font-playfair text-[38px] md:text-[46px] font-medium text-[var(--color-ink)]">
            Audífonos para <em className="italic text-[var(--color-lila-mid)]">todos</em>
          </h2>
        </motion.div>

        {/* Alternating Layout */}
        <div className="flex flex-col gap-12 md:gap-24">
          {stages.map((stage, idx) => (
            <div 
              key={stage.id} 
              className={`flex flex-col ${stage.reversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-16 lg:gap-24`}
            >
              {/* Image / Graphic Side */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={scaleIn}
                className="w-full md:w-1/2"
              >
                <div className={`relative aspect-[4/3] md:aspect-square lg:aspect-[4/3] rounded-[40px] bg-[var(--color-lila-ghost)] overflow-hidden group flex items-center justify-center shadow-[0_20px_50px_rgba(61,31,110,0.08)]`}>
                  
                  {/* Real Image */}
                  <Image 
                    src={stage.image}
                    alt={stage.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/40 to-transparent opacity-60"></div>
                  
                  {/* Decorative Icon overlaid on image */}
                  <div className="absolute bottom-6 right-6 w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <i className={`ti ${stage.icon} text-[24px]`}></i>
                  </div>

                </div>
              </motion.div>

              {/* Text Side */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="w-full md:w-1/2 flex flex-col items-center text-center md:items-start md:text-left"
              >
                <div className="w-16 h-16 rounded-2xl bg-[var(--color-lila-ghost)] flex items-center justify-center mb-6">
                  <i className={`ti ${stage.icon} text-[28px] text-[var(--color-lila-mid)]`}></i>
                </div>
                
                <h3 className="font-playfair text-[28px] md:text-[36px] font-semibold text-[var(--color-ink)] mb-6">
                  {stage.title}
                </h3>
                
                <p className="text-[15px] md:text-[16px] text-[var(--color-mid)] font-light leading-[1.8] mb-10 max-w-[450px]">
                  {stage.desc}
                </p>
                
                <a 
                  href={buildWhatsAppUrl(`Hola Dra. Yuliana, quiero consultar sobre audífonos para ${stage.title.toLowerCase()}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white border border-[var(--color-lila-mid)] text-[var(--color-lila-mid)] text-[12px] font-semibold tracking-[2px] uppercase hover:bg-[var(--color-lila-mid)] hover:text-white transition-all duration-300 shadow-sm hover:shadow-[0_10px_30px_rgba(123,77,191,0.3)] group"
                >
                  <i className="ti ti-brand-whatsapp text-[20px] group-hover:scale-110 transition-transform"></i>
                  Consultar
                </a>
              </motion.div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
