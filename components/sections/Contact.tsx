"use client";

import { fadeUp, stagger } from "@/lib/animations";
import { motion } from "framer-motion";
import { useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", message: "" });

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola Dra. Lady Yuliana, mi nombre es ${formData.name}. ${formData.message}`;
    window.open(buildWhatsAppUrl(text), "_blank");
  };

  return (
    <section className="bg-[#f8f9fa] py-20 md:py-32 px-6 md:px-10 relative overflow-hidden">
      <div className="container mx-auto max-w-[1200px]">
        
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-16 md:mb-20 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
              <div className="w-8 h-[1px] bg-[var(--color-lila-mid)]"></div>
              <span className="text-[10px] tracking-[3px] uppercase text-[var(--color-lila-mid)] font-semibold">
                Estamos Cerca de Ti
              </span>
            </div>
            <h2 className="font-playfair text-[42px] md:text-[56px] font-medium text-[var(--color-ink)] leading-[1.1]">
              Hablemos de tu <br className="hidden md:block" />
              <em className="italic text-[var(--color-lila-mid)]">Salud Auditiva</em>
            </h2>
          </div>
          <p className="text-[15px] text-[var(--color-mid)] font-light max-w-[400px] leading-relaxed mx-auto md:mx-0">
            Agenda tu valoración, resuelve tus dudas o visítanos directamente en nuestra clínica.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8"
        >
          
          {/* Card 1: Direct Contact Info (Span 4) */}
          <motion.div variants={fadeUp} className="md:col-span-5 lg:col-span-4 bg-[var(--color-lila-mid)] rounded-[32px] p-8 lg:p-10 text-white relative overflow-hidden flex flex-col justify-between group shadow-lg">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white rounded-full blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            
            <div className="relative z-10 mb-12">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/30 shadow-sm">
                <i className="ti ti-headphones-filled text-[24px] text-white"></i>
              </div>
              <h3 className="font-playfair text-[26px] font-semibold mb-2">Información</h3>
              <p className="text-[13px] text-white/60 font-light">Atención personalizada inmediata.</p>
            </div>

            <div className="relative z-10 flex flex-col gap-8">
              <div>
                <span className="text-[10px] uppercase tracking-[2px] text-[var(--color-lila-light)] font-bold block mb-2">Teléfonos</span>
                <a href="tel:6025550192" className="text-[16px] font-medium block hover:text-[var(--color-lila-light)] transition-colors">Fijo: 602 555 0192</a>
                <a href={buildWhatsAppUrl("Hola, necesito agendar una cita.")} target="_blank" rel="noopener noreferrer" className="text-[16px] font-medium block text-[#00E5FF] hover:text-white transition-colors mt-1">WA: 300 555 0199</a>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[2px] text-[var(--color-lila-light)] font-bold block mb-2">Horario</span>
                <p className="text-[14px] font-light text-white/80">Lunes a Viernes<br/>8:00 AM - 6:00 PM</p>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Interactive Form (Span 4) */}
          <motion.div variants={fadeUp} className="md:col-span-7 lg:col-span-4 bg-white rounded-[32px] p-8 lg:p-10 border border-[var(--color-bd)] shadow-[0_20px_40px_rgba(61,31,110,0.04)] flex flex-col justify-between">
            <div className="mb-8">
              <h3 className="font-playfair text-[26px] font-semibold text-[var(--color-ink)] mb-2">Escríbenos</h3>
              <p className="text-[13px] text-[var(--color-mid)] font-light">Te responderemos en menos de 5 minutos.</p>
            </div>

            <form onSubmit={handleWhatsAppSend} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase tracking-[1px] text-[var(--color-ink)] ml-1">Tu Nombre</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-[var(--color-surface)] border border-[var(--color-bd)] rounded-xl px-4 py-3 text-[14px] outline-none focus:border-[var(--color-lila-mid)] focus:bg-white transition-colors"
                  placeholder="Ej. Juan Pérez"
                />
              </div>
              <div className="flex flex-col gap-1.5 mb-2">
                <label className="text-[11px] font-bold uppercase tracking-[1px] text-[var(--color-ink)] ml-1">¿En qué podemos ayudarte?</label>
                <textarea 
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-[var(--color-surface)] border border-[var(--color-bd)] rounded-xl px-4 py-3 text-[14px] outline-none focus:border-[var(--color-lila-mid)] focus:bg-white transition-colors resize-none"
                  placeholder="Quiero agendar una cita para..."
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-[var(--color-lila-mid)] hover:bg-[var(--color-lila-deep)] text-white font-bold text-[12px] uppercase tracking-[1px] py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <i className="ti ti-brand-whatsapp text-[18px]"></i>
                Enviar por WhatsApp
              </button>
            </form>
          </motion.div>

          {/* Card 3: The Map (Span 4) */}
          <motion.div variants={fadeUp} className="md:col-span-12 lg:col-span-4 bg-white rounded-[32px] p-2 border border-[var(--color-bd)] shadow-[0_20px_40px_rgba(61,31,110,0.04)] relative group min-h-[300px]">
            <div className="w-full h-full rounded-[24px] overflow-hidden relative">
              <iframe 
                src="https://maps.google.com/maps?q=Centro%20M%C3%A9dico,%20Bogota,%20Colombia&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 grayscale-[20%] contrast-[95%] group-hover:grayscale-0 transition-all duration-700"
              ></iframe>

              {/* Floating Address Overlay */}
              <div className="absolute top-4 left-4 right-4 bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-lg border border-white">
                <p className="text-[12px] font-bold text-[var(--color-ink)] leading-tight mb-1">Centro Médico</p>
                <p className="text-[11px] text-[var(--color-mid)] font-light leading-tight">Avenida Principal #123<br/>Consultorio 504</p>
              </div>

              {/* Directions Button */}
              <a 
                href="https://goo.gl/maps/" 
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 w-12 h-12 bg-[var(--color-ink)] text-white rounded-full flex items-center justify-center shadow-xl hover:bg-[var(--color-lila-mid)] hover:scale-110 transition-all duration-300"
              >
                <i className="ti ti-location-filled text-[20px]"></i>
              </a>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
