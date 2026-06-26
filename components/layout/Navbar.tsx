"use client";

"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 md:px-6 pointer-events-none">
        <div className="flex items-center justify-between w-full max-w-[1300px] pointer-events-auto transition-all duration-300 md:bg-white/85 md:backdrop-blur-xl md:border md:border-white/40 md:shadow-[0_12px_40px_rgba(61,31,110,0.12)] md:rounded-full md:px-5 md:py-2.5">
          
          {/* Logo - Gets its own pill background on mobile */}
          <div className="flex items-center gap-2 md:gap-3 cursor-pointer bg-white/95 md:bg-transparent backdrop-blur-xl md:backdrop-blur-none p-1.5 pr-4 md:p-0 rounded-full shadow-lg md:shadow-none border border-white/40 md:border-none">
            <div className="w-[34px] h-[34px] md:w-[40px] md:h-[40px] bg-gradient-to-br from-[var(--color-lila-mid)] to-[var(--color-lila-bright)] rounded-full flex items-center justify-center shadow-inner shrink-0">
              <i className="ti ti-ear text-[18px] md:text-[22px] text-white" aria-hidden="true"></i>
            </div>
            <div className="hidden sm:block">
              <div className="font-playfair text-[14px] md:text-[16px] font-medium text-[var(--color-ink)] leading-tight md:leading-none mb-1 whitespace-nowrap">
                Dra. Yuliana Florez
              </div>
              <div className="text-[7.5px] md:text-[8px] tracking-[2.5px] uppercase text-[var(--color-lila-bright)] leading-none">
                Audiología Premium
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            <a href="#inicio" className="text-[11px] tracking-[1.5px] uppercase text-[var(--color-ink-2)] hover:text-[var(--color-lila-bright)] transition-colors cursor-pointer font-semibold">Inicio</a>
            <a href="#about" className="text-[11px] tracking-[1.5px] uppercase text-[var(--color-mid)] hover:text-[var(--color-lila-bright)] transition-colors cursor-pointer font-medium">Quién soy</a>
            <a href="#services" className="text-[11px] tracking-[1.5px] uppercase text-[var(--color-mid)] hover:text-[var(--color-lila-bright)] transition-colors cursor-pointer font-medium">Servicios</a>
            <a href="#catalog" className="text-[11px] tracking-[1.5px] uppercase text-[var(--color-mid)] hover:text-[var(--color-lila-bright)] transition-colors cursor-pointer font-medium">Audífonos</a>
          </div>

          {/* CTA and Mobile Menu */}
          <div className="flex items-center gap-2 md:gap-4">
            <a 
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex bg-gradient-to-r from-[var(--color-lila-mid)] to-[var(--color-lila-bright)] text-white px-5 py-2.5 md:py-3 rounded-full text-[10px] md:text-[11px] tracking-[1.5px] uppercase border-none cursor-pointer font-inter font-semibold items-center gap-2 hover:shadow-[0_4px_20px_rgba(123,77,191,0.4)] hover:scale-105 transition-all"
            >
              <i className="ti ti-brand-whatsapp text-[16px] md:text-[18px]" aria-hidden="true"></i> 
              <span>Agendar</span>
            </a>
            
            {/* Mobile Menu Button - Gets its own circle background on mobile */}
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="lg:hidden w-[44px] h-[44px] rounded-full bg-white/95 backdrop-blur-xl border border-white/40 flex items-center justify-center text-[var(--color-lila-mid)] hover:bg-[var(--color-lila-ghost)] transition-colors shadow-lg"
            >
              <i className="ti ti-menu-2 text-[22px]" aria-hidden="true"></i>
            </button>
          </div>
          
        </div>
      </div>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[100] bg-[var(--color-lila-deep)] flex flex-col pointer-events-auto"
          >
            <div className="flex items-center justify-between p-6">
              <div className="flex items-center gap-3">
                <div className="w-[40px] h-[40px] bg-white/10 rounded-full flex items-center justify-center">
                  <i className="ti ti-ear text-[22px] text-white" aria-hidden="true"></i>
                </div>
                <div className="font-playfair text-[16px] text-white">Lady Yuliana Flórez M.</div>
              </div>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="w-[44px] h-[44px] rounded-full bg-white/10 flex items-center justify-center text-white"
              >
                <i className="ti ti-x text-[22px]" aria-hidden="true"></i>
              </button>
            </div>
            
            <div className="flex flex-col items-center justify-center flex-1 gap-8">
              <a onClick={() => setIsMenuOpen(false)} className="text-[18px] tracking-[2px] uppercase text-white font-medium cursor-pointer">Inicio</a>
              <a onClick={() => setIsMenuOpen(false)} className="text-[18px] tracking-[2px] uppercase text-white/70 font-light cursor-pointer">Quién soy</a>
              <a onClick={() => setIsMenuOpen(false)} className="text-[18px] tracking-[2px] uppercase text-white/70 font-light cursor-pointer">Servicios</a>
              <a onClick={() => setIsMenuOpen(false)} className="text-[18px] tracking-[2px] uppercase text-white/70 font-light cursor-pointer">Audífonos</a>
              
              <div className="mt-8">
                <a 
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-[var(--color-lila-deep)] px-8 py-4 rounded-full text-[13px] tracking-[1.5px] uppercase font-semibold flex items-center gap-2"
                >
                  <i className="ti ti-brand-whatsapp text-[20px]" aria-hidden="true"></i> 
                  Agendar Cita
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
