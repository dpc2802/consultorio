"use client";

import Image from "next/image";
import { fadeUp, stagger } from "@/lib/animations";
import { motion } from "framer-motion";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const products = [
  {
    id: "invisible",
    name: "Línea Invisible (IIC)",
    badge: "Discreción Total",
    desc: "Diseñados a la medida exacta de tu canal auditivo. Tan pequeños que nadie, ni siquiera tú, notará que los llevas puestos.",
    image: "/product_invisible.png",
    commercial: "Ideal para vida profesional activa",
    includes: ["Molde anatómico 3D", "Calibración computarizada", "Garantía premium"],
    highlight: false
  },
  {
    id: "ric",
    name: "Línea Inteligente Bluetooth",
    badge: "⭐ Más Vendido",
    desc: "Escucha las llamadas de tu celular y la TV directo en tus oídos. Cancelación de ruido avanzada para restaurantes y reuniones.",
    image: "/product_ric.png",
    commercial: "¡Prueba de sonido sin compromiso!",
    includes: ["Conectividad iOS/Android", "Batería recargable", "Controles táctiles"],
    highlight: true // This will give it the premium theme without making it dark
  },
  {
    id: "cases",
    name: "Línea Estilo Earbuds",
    badge: "Alta Autonomía",
    desc: "El diseño moderno que parece un audífono de música. Olvídate de comprar pilas gracias a su estuche cargador portátil.",
    image: "/product_case.png",
    commercial: "24 horas de uso con 1 carga",
    includes: ["Estuche PowerBank", "Carga ultra-rápida", "Protección contra humedad"],
    highlight: false
  }
];

export function Catalog() {
  return (
    <section id="catalog" className="bg-[var(--color-surface)] py-20 md:py-32 px-6 md:px-10 relative">
      <div className="container mx-auto max-w-[1200px]">
        
        {/* Header - More Commercial */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16 md:mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-10 h-[1px] bg-[var(--color-lila-mid)]"></div>
            <span className="text-[11px] tracking-[2px] uppercase text-[var(--color-lila-mid)] font-bold">
              Inversión en tu calidad de vida
            </span>
            <div className="w-10 h-[1px] bg-[var(--color-lila-mid)]"></div>
          </div>
          <h2 className="font-playfair text-[38px] md:text-[46px] font-medium text-[var(--color-ink)] mb-4">
            Equipos <em className="italic text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-lila-deep)] to-[var(--color-lila-mid)]">Más Vendidos</em>
          </h2>
          <p className="text-[14px] md:text-[16px] text-[var(--color-mid)] font-light max-w-[600px] mx-auto mb-6">
            Soluciones de última tecnología europea y americana. Todas nuestras adaptaciones incluyen <strong>acompañamiento especializado, garantía y facilidades de pago.</strong>
          </p>
        </motion.div>

        {/* Product Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {products.map((product, idx) => (
            <motion.div 
              key={product.id}
              variants={fadeUp}
              className={`relative rounded-[32px] p-2 border transition-all duration-500 group flex flex-col h-full ${
                product.highlight 
                  ? 'bg-white border-[var(--color-lila-mid)] shadow-[0_20px_40px_var(--color-border-lila)] md:-translate-y-4' 
                  : 'bg-white border-[var(--color-bd)] hover:shadow-[0_20px_40px_rgba(61,31,110,0.08)] hover:-translate-y-2'
              }`}
            >
              {/* Product Image Area */}
              <div className={`relative w-full aspect-square rounded-[28px] overflow-hidden mb-6 flex items-center justify-center p-6 ${product.highlight ? 'bg-[var(--color-lila-ghost)]' : 'bg-[var(--color-surface)]'}`}>
                
                {/* Badge */}
                <div className={`absolute top-4 left-4 z-20 px-4 py-1.5 rounded-full border shadow-sm flex items-center gap-2 ${product.highlight ? 'bg-gradient-to-r from-[var(--color-lila-mid)] to-[var(--color-lila-deep)] border-transparent text-white' : 'bg-white/90 backdrop-blur-md border-white/40 text-[var(--color-ink)]'}`}>
                  {product.highlight && <i className="ti ti-star-filled text-[12px] text-yellow-300"></i>}
                  {!product.highlight && <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-lila-mid)] animate-pulse"></div>}
                  <span className={`text-[10px] font-bold tracking-[1px] uppercase ${product.highlight ? 'text-white' : ''}`}>
                    {product.badge}
                  </span>
                </div>

                <div className="relative w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                  <Image 
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain drop-shadow-xl"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              </div>

              {/* Product Details */}
              <div className="px-6 pb-8 flex flex-col flex-grow">
                <h3 className={`font-playfair text-[24px] font-semibold mb-2 text-[var(--color-ink)] group-hover:text-[var(--color-lila-mid)] transition-colors duration-300`}>
                  {product.name}
                </h3>
                
                {/* Commercial Hook */}
                <div className={`text-[12px] font-bold uppercase tracking-[0.5px] mb-4 text-[var(--color-lila-mid)]`}>
                  {product.commercial}
                </div>

                <p className={`text-[14px] font-light leading-relaxed mb-8 flex-grow text-[var(--color-mid)]`}>
                  {product.desc}
                </p>

                {/* Includes List (Commercial focused) */}
                <div className={`p-4 rounded-2xl mb-8 ${product.highlight ? 'bg-[var(--color-lila-ghost)]' : 'bg-[var(--color-surface)]'}`}>
                  <p className={`text-[10px] font-bold uppercase tracking-[1px] mb-3 text-[var(--color-mid)]`}>Su compra incluye:</p>
                  <ul className="flex flex-col gap-2.5">
                    {product.includes.map((item, iIdx) => (
                      <li key={iIdx} className={`flex items-center gap-2 text-[12px] font-medium text-[var(--color-ink-2)]`}>
                        <i className={`ti ti-circle-check-filled text-[16px] text-[var(--color-lila-mid)]`}></i>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Commercial Action */}
                <a 
                  href={buildWhatsAppUrl(`Hola Dra. Lady Yuliana, me interesa cotizar la ${product.name} y conocer las opciones de pago.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 text-[12px] font-bold tracking-[1px] uppercase transition-all duration-300 shadow-md ${
                    product.highlight 
                      ? 'bg-[var(--color-lila-mid)] text-white border-none hover:bg-[var(--color-lila-deep)] hover:shadow-lg hover:scale-[1.02]' 
                      : 'bg-white border border-[var(--color-lila-mid)] text-[var(--color-lila-mid)] hover:bg-[var(--color-lila-mid)] hover:text-white hover:shadow-lg'
                  }`}
                >
                  <i className="ti ti-calculator text-[18px]"></i>
                  Cotizar ahora
                </a>
              </div>

            </motion.div>
          ))}
        </motion.div>

        {/* Financial Trust Bar */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-16 bg-white border border-[var(--color-bd)] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[var(--color-lila-ghost)] flex items-center justify-center shrink-0">
              <i className="ti ti-credit-card text-[24px] text-[var(--color-lila-mid)]"></i>
            </div>
            <div>
              <h4 className="font-playfair text-[18px] font-semibold text-[var(--color-ink)]">Facilidades de Pago</h4>
              <p className="text-[13px] text-[var(--color-mid)] font-light">Aceptamos todas las tarjetas y ofrecemos planes de financiamiento.</p>
            </div>
          </div>
          
          <a 
            href="/catalogo.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 flex items-center gap-2 text-[12px] font-bold tracking-[1px] uppercase text-[var(--color-lila-mid)] hover:text-[var(--color-lila-deep)] bg-[var(--color-lila-ghost)] hover:bg-[var(--color-lila-light)]/20 px-6 py-3 rounded-full transition-colors duration-300"
          >
            Ver Catálogo
            <i className="ti ti-external-link text-[16px]"></i>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
