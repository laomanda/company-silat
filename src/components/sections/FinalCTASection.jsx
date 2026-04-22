import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { CTA_LINK } from "../../data/initialData";

const ASSURANCES = [
  { id: "01", title: "Cetakan Terbatas", desc: "Jumlah edar dijaga untuk mempertahankan nilai eksklusif." },
  { id: "02", title: "Edisi Kolektor", desc: "Dirancang sebagai literatur dan artefak visual premium." },
  { id: "03", title: "Konfirmasi Privat", desc: "Reservasi diproses langsung secara personal." }
];

export default function FinalCTASection() {
  const containerRef = useRef(null);
  const [activeId, setActiveId] = useState("01");
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[100vh] bg-[#020101] flex flex-col lg:flex-row overflow-hidden border-t border-silat-copper/5" 
      id="cta"
    >
      
      {/* -------------------------------------------
          LEFT WING: THE MANIFESTO / TENSION STAGE
          ------------------------------------------- */}
      <div className="relative w-full lg:w-[55%] min-h-[50vh] lg:min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-20 xl:px-32 z-20 pt-24 pb-16 lg:py-0">
        
        {/* Atmospheric Breathing Light */}
        <motion.div 
          animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.05, 1] }} 
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle_at_left,_rgba(184,115,51,0.06)_0%,_transparent_70%)] pointer-events-none" 
        />
        
        {/* Subdued structural architectural lines */}
        <div className="absolute inset-0 bg-[#020101] mix-blend-overlay opacity-25 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.7) 1px, transparent 1px)', backgroundSize: '120px 120px' }} />

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-col"
        >
          <span className="inline-block text-silat-copper text-[10px] md:text-xs tracking-[0.3em] uppercase mb-12 lg:mb-16 border-l border-silat-copper/30 pl-4 w-fit">
            Ambang Terakhir
          </span>

          {/* Calibrated Monumental Typography giving more breathing room */}
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5.5rem] text-silat-cream leading-[1.05] tracking-tight drop-shadow-2xl flex flex-col mb-10 lg:mb-14">
            <span className="opacity-60 text-3xl md:text-4xl lg:text-5xl mb-4 italic font-light drop-shadow-none">Warisi</span>
            <span className="opacity-80 mb-3 drop-shadow-md">Pengetahuannya,</span>
            <span className="bg-gradient-to-br from-silat-gold via-[#e6c27a] to-silat-copper bg-clip-text text-transparent italic relative block w-fit pb-1">
               Miliki Karyanya.
               <motion.span 
                 initial={{ width: 0 }}
                 whileInView={{ width: "100%" }}
                 transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                 className="absolute bottom-0 lg:-bottom-2 left-0 h-[1px] bg-gradient-to-r from-silat-gold to-transparent" 
               />
            </span>
          </h2>

          <p className="text-silat-cream/60 font-light text-sm md:text-base lg:text-lg leading-[1.8] max-w-lg lg:max-w-xl">
            Sebuah mahakarya cetak yang menghidupkan kembali filosofi leluhur. Saatnya mengambil peran teguh dalam menjaga pustaka Nusantara, sebelum lembar akses edisi tertutup.
          </p>
        </motion.div>
      </div>

      {/* -------------------------------------------
          RIGHT WING: THE RESERVATION ALTAR
          ------------------------------------------- */}
      <div className="relative w-full lg:w-[45%] lg:min-h-screen flex items-center justify-center lg:justify-end z-30 p-4 sm:p-8 lg:p-12 xl:pr-32 pb-24 lg:pb-0">
        
        <motion.div 
          style={{ y: parallaxY }} 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[480px] bg-[#050302] border border-silat-copper/20 rounded-sm flex flex-col p-1.5 md:p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)] overflow-hidden group/altar transition-all duration-700 hover:shadow-[0_40px_100px_-20px_rgba(212,175,55,0.15)]"
        >
           {/* Inner layer for double border & depth aesthetic */}
           <div className="relative w-full h-full border border-silat-copper/5 bg-gradient-to-br from-[#0a0604] to-[#040201] flex flex-col p-6 sm:p-10 z-10 overflow-hidden">
               
               {/* Internal breathing chamber light */}
               <motion.div 
                 animate={{ opacity: [0.1, 0.25, 0.1] }}
                 transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute top-0 right-0 w-full h-[60%] bg-[radial-gradient(circle_at_top_right,_rgba(212,175,55,0.08)_0%,_transparent_70%)] pointer-events-none"
               />

               {/* Premium Identity Strip Header */}
               <div className="flex flex-col mb-10 pb-6 relative z-10 border-b border-silat-copper/10">
                  <div className="flex justify-between items-start sm:items-center mb-5 flex-col sm:flex-row gap-4 sm:gap-0">
                     <span className="font-heading text-xl sm:text-2xl text-silat-cream/90 flex items-center gap-3 drop-shadow-sm">
                        <span className="w-1.5 h-1.5 bg-silat-gold rounded-full shadow-[0_0_8px_rgba(212,175,55,1)]" />
                        Gerbang Reservasi
                     </span>
                     <span className="inline-block px-3 py-1.5 bg-silat-copper/10 border border-silat-copper/20 text-[9px] uppercase tracking-[0.2em] text-silat-copper/80">
                        Jalur Khusus
                     </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-silat-cream/50 tracking-wide font-light leading-[1.7] max-w-[280px]">
                    Pemesanan eksklusif untuk melindungi nilai arsip dan memastikan akurasi data kepemilikan.
                  </p>
               </div>

               {/* Interactive Stack (Accordion-lite) Assurances */}
               <div className="flex flex-col gap-2 mb-12 relative z-10" onMouseLeave={() => setActiveId("01")}>
                  {ASSURANCES.map((item, i) => {
                     const isActive = activeId === item.id;
                     return (
                       <motion.div 
                          key={item.id}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: 0.4 + (i * 0.1), ease: "easeOut" }}
                          onMouseEnter={() => setActiveId(item.id)}
                          className={`relative flex flex-col p-4 sm:p-5 border cursor-default transition-all duration-500 ease-out overflow-hidden rounded-sm ${
                            isActive 
                              ? "bg-[#0c0705] border-silat-copper/30 shadow-[inset_0_0_20px_rgba(184,115,51,0.05)]" 
                              : "bg-[#060302] border-transparent hover:border-silat-copper/10"
                          }`}
                       >
                          {/* Active accent line on the left */}
                          <div className={`absolute left-0 top-0 bottom-0 w-[2.5px] bg-silat-gold transition-transform duration-500 origin-top ${isActive ? "scale-y-100" : "scale-y-0"}`} />
                          
                          {/* Inner glowing hover/active highlight */}
                          <div className={`absolute inset-0 bg-gradient-to-r from-silat-gold/5 via-silat-copper/0 to-transparent transition-opacity duration-500 pointer-events-none ${isActive ? "opacity-100" : "opacity-0"}`} />

                          <div className="flex items-center gap-4 relative z-10">
                             <span className={`font-heading text-xs transition-colors duration-500 ${isActive ? "text-silat-gold" : "text-silat-copper/40"}`}>{item.id}</span>
                             <span className={`text-[13px] sm:text-sm tracking-wide transition-colors duration-500 ${isActive ? "text-silat-cream/90" : "text-silat-cream/60"}`}>{item.title}</span>
                          </div>
                          
                          {/* Description expands gracefully */}
                          <div className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0 mt-0"}`}>
                             <div className="overflow-hidden">
                                <span className="block text-[10.5px] sm:text-[11px] leading-relaxed tracking-[0.05em] text-silat-cream/40 pl-8 pb-1">
                                   {item.desc}
                                </span>
                             </div>
                          </div>
                       </motion.div>
                     );
                  })}
               </div>

               {/* Integrated CTA Trigger */}
               <div className="relative mt-auto z-10 flex flex-col gap-6 pt-6 border-t border-silat-copper/10">
                  <a 
                    href={CTA_LINK} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-full relative group flex items-center justify-between bg-[#040201] border border-silat-gold/40 hover:border-silat-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.15)] overflow-hidden transition-all duration-[600ms] p-5 sm:p-6"
                  >
                      {/* Sweeping light reflection */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-silat-gold/15 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] skew-x-12" />
                      
                      {/* Magnetic internal glow */}
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.15)_0%,_transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                      <span className="relative z-10 text-silat-gold text-[10px] sm:text-[11px] tracking-[0.25em] uppercase font-light group-hover:text-silat-cream transition-colors duration-500">
                        Reservasi via WhatsApp
                      </span>
                      
                      <motion.span 
                        className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full border border-silat-gold/30 group-hover:bg-silat-gold group-hover:translate-x-1 transition-all duration-500 shrink-0 ml-4"
                      >
                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-silat-gold group-hover:text-[#040201] transition-colors duration-500" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                            <path d="M5 12h14M12 5l7 7-7 7"/>
                         </svg>
                      </motion.span>
                  </a>
                  
                  <div className="flex justify-center w-full px-2">
                     <span className="text-silat-cream/30 text-[9px] md:text-[10px] tracking-wide text-center leading-[1.6]">
                        Reservasi dilanjutkan ke WhatsApp untuk konfirmasi personal.
                     </span>
                  </div>
               </div>

           </div>
        </motion.div>
      </div>

      {/* Global CSS noise texture overlay to fuse everything */}
      <div 
        className="absolute inset-0 z-40 opacity-[0.035] mix-blend-overlay pointer-events-none" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />

    </section>
  );
}
