"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFAB() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show after 3 seconds on desktop, instantly on mobile
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          initial={{ scale: 0, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          title="¡Agendar cita!"
          className="fixed bottom-[22px] right-[22px] z-[200] w-[52px] h-[52px] bg-[var(--color-wa)] rounded-full flex items-center justify-center cursor-pointer shadow-[0_4px_20px_rgba(37,211,102,0.35)] hover:scale-110 transition-transform duration-300 group"
        >
          <i className="ti ti-brand-whatsapp text-[26px] text-white"></i>
          
          {/* Tooltip */}
          <div className="absolute right-[64px] top-1/2 -translate-y-1/2 bg-white px-3 py-1.5 rounded-lg text-[11px] font-inter font-medium text-[var(--color-ink)] shadow-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap hidden md:block">
            ¡Agendar cita!
            {/* Arrow */}
            <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-white rotate-45"></div>
          </div>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
