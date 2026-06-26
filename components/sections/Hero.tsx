"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site";
import { fadeUp } from "@/lib/animations";
import { motion } from "framer-motion";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section id="inicio" className="relative w-full bg-gradient-to-br from-[var(--color-lila-deep)] via-[var(--color-lila-mid)] to-[var(--color-lila-bright)] overflow-hidden min-h-[600px] flex items-center pt-10 md:pt-0">
      
      {/* Background Decorators */}
      <div className="absolute -right-10 -top-10 w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full bg-white/5 blur-3xl pointer-events-none"></div>
      <div className="absolute right-1/4 -bottom-20 w-[200px] h-[200px] md:w-[400px] md:h-[400px] rounded-full bg-white/5 blur-2xl pointer-events-none"></div>
      <div className="absolute right-[5%] top-[10%] opacity-[0.03] flex items-center justify-center pointer-events-none hidden md:flex">
        <i className="ti ti-ear text-[450px] text-white" aria-hidden="true"></i>
      </div>

      <div className="w-full max-w-[1300px] mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center md:gap-4 lg:gap-10 relative min-h-[550px] md:min-h-[600px] pt-20 md:pt-24 pb-0">
          
          {/* Left Text Content */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="flex-1 w-full text-center md:text-left z-20"
          >
            <div className="flex items-center justify-center md:justify-start gap-3 mb-5 md:mb-6">
              <div className="w-6 md:w-8 h-[2px] bg-[var(--color-lila-light)]"></div>
              <span className="text-[9px] md:text-[11px] tracking-[3px] uppercase text-[var(--color-lila-light)] font-medium">
                Audiología en {siteConfig.city}
              </span>
            </div>
            
            <h1 className="font-playfair text-[38px] md:text-[50px] lg:text-[65px] font-normal leading-[1.1] text-white mb-5 md:mb-6 tracking-tight">
              Recupera el<br className="hidden md:block" /> placer de<br className="hidden md:block" />
              <em className="italic text-[var(--color-lila-light)]"> escuchar</em>
            </h1>
            
            <p className="text-[13px] md:text-[15px] text-white/80 leading-relaxed font-light mb-8 max-w-[400px] md:max-w-[500px] mx-auto md:mx-0 px-4 md:px-0">
              No dejes que la pérdida de audición te impida disfrutar la vida. Soy <strong className="font-medium text-white">{siteConfig.audiologist}</strong>, experta en adaptación de audífonos y te ofrezco la solución con atención experta y personalizada.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-4">
              <a 
                href={buildWhatsAppUrl(siteConfig.whatsappGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[var(--color-lila-mid)] px-8 py-3.5 md:py-4 rounded-full text-[11px] md:text-[12px] tracking-[1.5px] uppercase font-semibold flex items-center gap-2 hover:bg-[var(--color-lila-ghost)] hover:scale-105 transition-all shadow-lg w-auto justify-center"
              >
                Agenda tu cita ahora
              </a>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-4 mb-8 md:hidden">
              <div className="flex items-center gap-1.5 text-[var(--color-lila-bright)] text-[12px]">
                ★★★★★
              </div>
              <span className="text-[11px] text-white/80 font-light">
                <strong className="font-medium text-white">{siteConfig.rating}</strong> en Doctoralia
              </span>
            </div>

            <div className="text-[10px] md:text-[12px] text-white/70 font-light flex items-center justify-center md:justify-start gap-2">
              <i className="ti ti-shield-check text-[14px] md:text-[16px] text-[var(--color-lila-light)]"></i>
              Miembro honorario de la Asoc. Colombiana de Audiología
            </div>
          </motion.div>

          {/* Right Image Content - Absolute on Mobile / Relative on Desktop */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="absolute md:relative bottom-0 right-0 w-full md:flex-1 h-[85%] md:h-[600px] flex justify-center items-end z-10 pointer-events-none md:pointer-events-auto"
          >
            {/* Cutout Doctor Image - Faded background on mobile, solid on desktop */}
            <div className="relative w-full h-full md:w-[450px] md:h-[550px] lg:w-[500px] lg:h-[600px] flex items-end opacity-20 md:opacity-100">
              <Image 
                src="/Dra.png"
                alt={siteConfig.audiologist}
                fill
                className="object-contain object-bottom md:object-bottom drop-shadow-[0_20px_50px_rgba(30,15,55,0.5)] z-10"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />

              {/* Top Touch: Floating Glassmorphism Badge 1 (Experience) */}
              <motion.div 
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden lg:flex absolute top-[25%] -left-[5%] z-20 bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(31,38,135,0.15)] rounded-2xl p-3 items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-lila-light)] to-[var(--color-lila-mid)] flex items-center justify-center text-white shrink-0 shadow-inner">
                  <i className="ti ti-award text-[22px]"></i>
                </div>
                <div className="flex flex-col pr-2">
                  <span className="text-white font-playfair font-semibold text-[16px] leading-tight">+30 Años</span>
                  <span className="text-white/70 text-[9px] tracking-[1px] uppercase">de Experiencia</span>
                </div>
              </motion.div>

              {/* Top Touch: Floating Glassmorphism Badge 2 (Doctoralia) */}
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="hidden lg:flex absolute bottom-[20%] -right-[5%] z-20 bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(31,38,135,0.15)] rounded-2xl p-3 px-4 items-center gap-3"
              >
                <div className="flex flex-col items-center justify-center">
                  <div className="flex items-center gap-1 text-[#00b39b] text-[12px] mb-0.5">
                    ★★★★★
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-white font-bold text-[18px] leading-tight">4.9</span>
                    <span className="text-white/70 text-[10px] font-light mt-1">Doctoralia</span>
                  </div>
                </div>
              </motion.div>
              
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
