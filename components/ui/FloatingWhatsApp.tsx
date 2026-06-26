"use client";

import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 pointer-events-none flex flex-col items-end gap-3">
      
      {/* Floating Chat Bubble (Visible on all screens) */}
      <div 
        className="flex items-center bg-white shadow-[0_10px_25px_rgba(0,0,0,0.1)] rounded-2xl p-3 pr-4 pointer-events-auto cursor-pointer hover:scale-105 hover:-translate-y-1 transition-all duration-300 animate-[bounce_3s_infinite] origin-bottom-right" 
        onClick={() => window.open(buildWhatsAppUrl(siteConfig.whatsappGreeting), '_blank')}
      >
        <div className="w-8 h-8 rounded-full bg-[var(--color-lila-ghost)] flex items-center justify-center mr-3 shrink-0">
          <i className="ti ti-calendar-event text-[16px] text-[var(--color-lila-mid)]"></i>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[1px] font-bold text-[var(--color-mid)] leading-none mb-1">Citas Disponibles</p>
          <p className="text-[13px] font-semibold text-[var(--color-ink)] leading-none">Agendar <span className="text-[#25D366]">Ahora</span></p>
        </div>
      </div>

      {/* Main WhatsApp Button */}
      <div className="relative pointer-events-auto">
        {/* Continuous Ping Effect */}
        <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30"></div>
        
        <a 
          href={buildWhatsAppUrl(siteConfig.whatsappGreeting)}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-[60px] h-[60px] bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-300 group z-10"
          aria-label="Contactar por WhatsApp"
        >
          <i className="ti ti-brand-whatsapp text-[36px]"></i>
        </a>
      </div>
      
    </div>
  );
}
