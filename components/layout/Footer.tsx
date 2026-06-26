"use client";

import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-[var(--color-surface)] pt-20 pb-8 px-6 md:px-10 border-t border-[var(--color-bd)] relative z-10">
      <div className="container mx-auto max-w-[1100px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
          
          {/* Brand & Bio */}
          <div className="md:col-span-5 lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[var(--color-lila-light)] to-[var(--color-lila-mid)] rounded-xl flex items-center justify-center shadow-lg">
                <i className="ti ti-ear text-[20px] text-white" aria-hidden="true"></i>
              </div>
              <span className="font-playfair text-[20px] text-[var(--color-ink)] font-medium">Lady Yuliana Flórez M.</span>
            </div>
            <p className="text-[13px] text-[var(--color-mid)] leading-relaxed font-light mb-8 max-w-[280px]">
              Fonoaudióloga - Audióloga especialista en adaptación de audífonos. Más de 30 años de experiencia transformando vidas a través de la audición.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-[var(--color-bd)] flex items-center justify-center text-[var(--color-mid)] hover:bg-[var(--color-lila-mid)] hover:text-white hover:border-[var(--color-lila-mid)] transition-all duration-300 shadow-sm">
                <i className="ti ti-brand-instagram text-[18px]"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-[var(--color-bd)] flex items-center justify-center text-[var(--color-mid)] hover:bg-[var(--color-lila-mid)] hover:text-white hover:border-[var(--color-lila-mid)] transition-all duration-300 shadow-sm">
                <i className="ti ti-brand-facebook text-[18px]"></i>
              </a>
              <a href={buildWhatsAppUrl("Hola Dra. Lady Yuliana, vengo de su sitio web.")} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white border border-[var(--color-bd)] flex items-center justify-center text-[var(--color-mid)] hover:bg-[#25D366] hover:text-white hover:border-[#25D366] transition-all duration-300 shadow-sm">
                <i className="ti ti-brand-whatsapp text-[18px]"></i>
              </a>
            </div>
          </div>

          <div className="hidden md:block md:col-span-1 lg:col-span-3"></div>

          {/* Services Links */}
          <div className="md:col-span-3 lg:col-span-2">
            <h5 className="text-[10px] tracking-[2.5px] uppercase text-[var(--color-lila-mid)] font-bold mb-6">
              Servicios
            </h5>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-[13px] text-[var(--color-ink)] hover:text-[var(--color-lila-mid)] transition-colors duration-300 font-light">Evaluación auditiva</a></li>
              <li><a href="#" className="text-[13px] text-[var(--color-ink)] hover:text-[var(--color-lila-mid)] transition-colors duration-300 font-light">Adaptación audífonos</a></li>
              <li><a href="#" className="text-[13px] text-[var(--color-ink)] hover:text-[var(--color-lila-mid)] transition-colors duration-300 font-light">Manejo del Tinnitus</a></li>
              <li><a href="#" className="text-[13px] text-[var(--color-ink)] hover:text-[var(--color-lila-mid)] transition-colors duration-300 font-light">Audífonos para niños</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-3 lg:col-span-3">
            <h5 className="text-[10px] tracking-[2.5px] uppercase text-[var(--color-lila-mid)] font-bold mb-6">
              Contacto
            </h5>
            <ul className="flex flex-col gap-5 mb-8">
              <li className="flex gap-3 items-start">
                <i className="ti ti-map-pin text-[16px] text-[var(--color-lila-mid)] mt-0.5 shrink-0"></i>
                <span className="text-[13px] text-[var(--color-ink)] font-light leading-relaxed">
                  Avenida Principal #123<br/>Centro Médico de Especialistas
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <i className="ti ti-phone text-[16px] text-[var(--color-lila-mid)] shrink-0"></i>
                <span className="text-[13px] text-[var(--color-ink)] font-light">602 555 0192</span>
              </li>
              <li className="flex gap-3 items-center">
                <i className="ti ti-brand-whatsapp text-[16px] text-[#25D366] shrink-0"></i>
                <span className="text-[13px] text-[var(--color-ink)] font-light">300 555 0199</span>
              </li>
            </ul>
            <a 
              href={buildWhatsAppUrl("Hola Dra. Lady Yuliana, me gustaría agendar una cita.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-[16px] bg-white border border-[var(--color-bd)] text-[var(--color-ink)] text-[11px] font-bold tracking-[1px] uppercase hover:bg-[var(--color-lila-mid)] hover:text-white hover:border-[var(--color-lila-mid)] transition-all duration-300 shadow-sm"
            >
              <i className="ti ti-brand-whatsapp text-[16px]"></i>
              Escribir ahora
            </a>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="pt-8 border-t border-[var(--color-bd)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-[var(--color-mid)] font-light text-center md:text-left">
            © 2026 Lady Yuliana Flórez M. Todos los derechos reservados.
          </p>
          <p className="text-[11px] text-[var(--color-lila-mid)] font-light flex items-center gap-1.5">
            Diseñado para transformar vidas <i className="ti ti-heart-filled text-[10px]"></i>
          </p>
        </div>
      </div>
    </footer>
  );
}
