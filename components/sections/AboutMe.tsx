"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site";
import { fadeUp, scaleIn, stagger } from "@/lib/animations";
import { motion } from "framer-motion";

export function AboutMe() {
  return (
    <section id="about" className="relative bg-white py-20 md:py-32 px-6 md:px-10 overflow-hidden">
      {/* Background Subtle Patterns */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[var(--color-lila-ghost)] via-white to-white pointer-events-none opacity-50"></div>
      
      <div className="container mx-auto max-w-[1200px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: Professional Photo with Premium Frame */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={scaleIn}
            className="relative"
          >
            {/* Decorative background shapes */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[var(--color-lila-ghost)] to-[var(--color-lila-light)] rounded-[40px] opacity-30 blur-2xl animate-pulse"></div>
            
            <div className="bg-gradient-to-br from-[#f8f5fc] to-[#f2ebf9] rounded-[40px] aspect-[4/5] lg:h-[600px] w-full flex items-end justify-center border border-white shadow-[0_20px_50px_rgba(61,31,110,0.07)] relative overflow-hidden group">
              
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] group-hover:scale-110 transition-transform duration-700">
                <i className="ti ti-ear text-[350px] text-[var(--color-lila-deep)]" aria-hidden="true"></i>
              </div>

              {/* Real Image instead of placeholder */}
              <Image 
                src="/Dra.png"
                alt="Dra. Lady Yuliana Flórez M."
                fill
                className="object-contain object-bottom scale-105 group-hover:scale-110 transition-transform duration-700 z-10 drop-shadow-xl"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Floating Badge on Image */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 left-8 z-20 bg-white/80 backdrop-blur-md border border-white shadow-lg rounded-2xl p-4 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-[var(--color-lila-bright)] flex items-center justify-center text-white">
                  <i className="ti ti-heart-rate-monitor text-[20px]"></i>
                </div>
                <div className="flex flex-col">
                  <span className="text-[var(--color-ink)] font-bold text-[14px]">Vocación</span>
                  <span className="text-[var(--color-mid)] text-[10px] uppercase tracking-wider">por el servicio</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Bio & Roles */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="flex flex-col justify-center"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-6 mb-8">
              <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-lila-mid)]"></div>
              <span className="font-playfair text-[32px] md:text-[42px] font-medium text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-lila-deep)] to-[var(--color-lila-bright)] italic pr-4">
                Conóceme
              </span>
              <div className="flex-1 h-[1px] bg-gradient-to-r from-[var(--color-lila-mid)] to-transparent opacity-30"></div>
            </motion.div>

            <motion.p variants={fadeUp} className="text-[15px] md:text-[17px] text-[var(--color-ink-2)] leading-[1.8] font-light mb-12 text-center lg:text-left">
              {siteConfig.bio}
            </motion.p>

            <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
              {/* Main Credential - Full Width */}
              <div className="sm:col-span-2 relative overflow-hidden bg-gradient-to-br from-[var(--color-lila-mid)] to-[var(--color-lila-deep)] text-white p-6 md:p-8 rounded-[28px] shadow-[0_15px_30px_rgba(123,77,191,0.25)] hover:shadow-[0_20px_40px_rgba(123,77,191,0.4)] transition-all duration-300 group hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-5 rounded-full -mr-16 -mt-16 transition-transform duration-700 group-hover:scale-150"></div>
                <div className="relative z-10 flex items-center gap-5 md:gap-6">
                  <div className="w-16 h-16 shrink-0 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-colors">
                    <i className="ti ti-ear text-[32px] text-white" aria-hidden="true"></i>
                  </div>
                  <div>
                    <div className="text-[18px] md:text-[20px] font-playfair font-semibold mb-1">Audióloga Experta</div>
                    <div className="text-[13px] md:text-[14px] text-white/80 font-light leading-relaxed">
                      Especialista en evaluaciones auditivas y adaptación de audífonos con tecnología de punta.
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Credential 1 */}
              <div className="bg-white border border-[var(--color-bd)] p-6 rounded-[28px] hover:border-[var(--color-lila-mid)] hover:shadow-[0_10px_30px_rgba(61,31,110,0.06)] transition-all duration-300 group hover:-translate-y-1">
                <div className="w-12 h-12 mb-4 bg-[var(--color-lila-ghost)] rounded-xl flex items-center justify-center group-hover:bg-[var(--color-lila-mid)] transition-colors">
                  <i className="ti ti-school text-[24px] text-[var(--color-lila-mid)] group-hover:text-white transition-colors" aria-hidden="true"></i>
                </div>
                <div className="text-[16px] font-semibold text-[var(--color-ink)] mb-2">Docente</div>
                <div className="text-[12px] text-[var(--color-mid)] font-light leading-relaxed">
                  Ponente destacada en múltiples congresos nacionales e internacionales de audiología.
                </div>
              </div>

              {/* Secondary Credential 2 */}
              <div className="bg-white border border-[var(--color-bd)] p-6 rounded-[28px] hover:border-[var(--color-lila-mid)] hover:shadow-[0_10px_30px_rgba(61,31,110,0.06)] transition-all duration-300 group hover:-translate-y-1">
                <div className="w-12 h-12 mb-4 bg-[var(--color-lila-ghost)] rounded-xl flex items-center justify-center group-hover:bg-[var(--color-lila-mid)] transition-colors">
                  <i className="ti ti-building-store text-[24px] text-[var(--color-lila-mid)] group-hover:text-white transition-colors" aria-hidden="true"></i>
                </div>
                <div className="text-[16px] font-semibold text-[var(--color-ink)] mb-2">Empresaria</div>
                <div className="text-[12px] text-[var(--color-mid)] font-light leading-relaxed">
                  Fundadora y directora de empresa líder en adaptación de audífonos en Colombia.
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="relative bg-[var(--color-lila-ghost)] rounded-3xl p-8 md:p-10 border border-white shadow-sm group">
              <i className="ti ti-quote absolute top-6 left-6 text-[80px] text-[var(--color-lila-mid)] opacity-10 group-hover:scale-110 transition-transform duration-500"></i>
              <blockquote className="relative z-10 font-playfair text-[18px] md:text-[22px] italic text-[var(--color-ink-2)] leading-relaxed">
                "{siteConfig.quote}"
              </blockquote>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
