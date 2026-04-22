import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from "framer-motion";

const DOSSIERS = [
  { 
    id: "01",
    title: "Praktisi & Pelatih", 
    descriptor: "Pewaris Akar Beladiri",
    desc: "Lebih dari sekadar membedah teknik permukaan, buku ini hadir sebagai referensi otentik untuk memantapkan pemahaman anatomi, struktur gerak, dan esensi filosofis di baliknya.",
    bgImage: "/images/audi-satu.webp",
    imgPosition: "center 40%",
    // Praktisi: Fokus gerak, kontras tinggi, blur minimal untuk ketajaman gesture
    overlay: <div className="absolute inset-0 bg-[#030202]/30 mix-blend-multiply" />,
    filter: "blur(0px) contrast(1.15) brightness(0.85)"
  },
  { 
    id: "02",
    title: "Kolektor Edisi Seni", 
    descriptor: "Penghargai Material Klasik",
    desc: "Dirancang secara teliti menonjolkan mutu material kriya cetak dan karya ilustrasi presisi. Sebuah objek budaya bernilai simpan tinggi yang pantas melengkapi ruang arsip privat Anda.",
    bgImage: "/images/audi-dua.webp",
    imgPosition: "center 60%",
    // Kolektor: Lebih material, hangat, bersinar emas gelap / sepia rich
    overlay: <div className="absolute inset-0 bg-gradient-to-br from-[#1c0f05]/50 via-[#361d0a]/30 to-[#4d280b]/10 mix-blend-color" />,
    filter: "blur(1px) sepia(0.5) contrast(1.05) brightness(0.9)"
  },
  { 
    id: "03",
    title: "Pecinta Budaya", 
    descriptor: "Pengkaji Sejarah Nusantara",
    desc: "Menawarkan perspektif literatur dan historis yang membentang lebih luas dari sekadar bela diri. Manuskrip ini menggali jejak masa lalu yang kerap tidak tersentuh oleh narasi arus utama.",
    bgImage: "/images/audi-tiga.webp",
    imgPosition: "center 30%",
    // Budaya: Jauh, atmosferik, arsip, tekstur suram elegan
    overlay: <div className="absolute inset-0 bg-[#000000]/40 mix-blend-saturation" />,
    filter: "blur(3px) grayscale(0.5) contrast(1.1) brightness(0.8)"
  }
];

export default function AudienceSection() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    let newIndex = 0;
    if (latest >= 0.33 && latest < 0.66) newIndex = 1;
    else if (latest >= 0.66) newIndex = 2;

    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    }
  });

  const progressLineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const activeData = DOSSIERS[activeIndex];

  return (
    <section ref={containerRef} className="relative bg-[#030202] md:h-[320vh]" id="audience">
      
      {/* -------------------------------------------
          DESKTOP: Immersive Sticky Scrollytelling 
          ------------------------------------------- */}
      <div className="hidden md:flex sticky top-0 w-full h-screen overflow-hidden items-center justify-center">
        
        {/* Background Environments: Render only 1 active background based on activeIndex via AnimatePresence */}
        <div className="absolute inset-0 pointer-events-none origin-center">
          <AnimatePresence>
            <motion.div 
              key={`bg-${activeIndex}`} 
              initial={{ opacity: 0, scale: 1.05, filter: "blur(4px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <img 
                src={activeData.bgImage} 
                alt={`Background ${activeIndex + 1}`} 
                className="absolute inset-0 w-full h-full object-cover" 
                style={{ filter: activeData.filter, objectPosition: activeData.imgPosition }}
              />
              
              {/* Custom overlay per scene must be placed AFTER the image */}
              <div className="absolute inset-0 pointer-events-none z-10">
                {activeData.overlay}
              </div>
              
              {/* Universal gradients combining with the custom overlays for depth placed LAST */}
              <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-r from-[#030202] via-[#030202]/60 to-transparent" />
              <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-[#030202] via-transparent to-transparent opacity-60" />
              <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#030202]/30 to-transparent z-20 pointer-events-none" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-30 w-full max-w-[1440px] px-12 lg:px-20 mx-auto">
          <div className="grid grid-cols-12 gap-12 lg:gap-24 h-full items-center">
            
            {/* Left Nav Track */}
            <div className="col-span-4 flex flex-col justify-center relative pl-4">
              <span className="text-silat-copper text-xs tracking-[0.3em] uppercase mb-16 block font-light">
                Menemukan Pembacanya
              </span>
              
              <div className="relative pl-10 lg:pl-12 border-l border-silat-brown/10 flex flex-col gap-12">
                {DOSSIERS.map((d, i) => {
                  const isActive = activeIndex === i;
                  return (
                    <div 
                      key={`index-${i}`} 
                      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? "opacity-100 scale-100" : "opacity-30 scale-95 origin-left"}`}
                    >
                      <span className={`text-4xl lg:text-5xl font-heading block mb-2 transition-colors duration-700 ${isActive ? "text-silat-copper drop-shadow-md" : "text-silat-cream/40"}`}>{d.id}</span>
                      <span className="text-xs tracking-[0.2em] uppercase text-silat-cream/50">{d.title}</span>
                    </div>
                  );
                })}
                <motion.div 
                  className="absolute left-[-1px] top-0 w-[2px] bg-silat-copper origin-top shadow-[0_0_8px_rgba(184,115,51,0.6)]"
                  style={{ height: progressLineHeight }}
                />
              </div>
            </div>

            {/* Right Actively Rendered Content */}
            <div className="col-span-8 relative h-[50vh] flex items-center">
                <div className="relative w-full h-full flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={activeIndex} 
                      initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -30, filter: "blur(8px)", transition: { duration: 0.35, ease: "easeIn" } }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 mx-auto text-left"
                    >
                      <span className="inline-block text-silat-copper/90 text-xs tracking-[0.25em] uppercase mb-8 font-light bg-black/40 backdrop-blur-md w-fit px-5 py-2 border border-white/5 shadow-inner">
                        {activeData.descriptor}
                      </span>
                      <h2 className="font-heading text-5xl lg:text-7xl xl:text-8xl text-silat-cream mb-8 leading-[1.05] drop-shadow-2xl">
                        {activeData.title}
                      </h2>
                      <p className="text-silat-cream/70 font-light text-lg lg:text-xl leading-[1.8] max-w-2xl drop-shadow-md">
                        {activeData.desc}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
            </div>
            
          </div>
        </div>
      </div>

      {/* -------------------------------------------
          MOBILE: Stacked Elegance Fallback 
          ------------------------------------------- */}
      <div className="md:hidden flex flex-col pt-32 pb-16 relative z-30">
        <div className="px-6 mb-16 text-center">
          <span className="text-silat-copper text-[10px] tracking-[0.25em] uppercase font-light border-b border-silat-copper/20 pb-2">
            Buku Ini Menemukan Pembacanya
          </span>
        </div>
        
        <div className="flex flex-col gap-8 px-4">
          {DOSSIERS.map((d, i) => (
            <div key={`mob-${i}`} className="relative h-[70vh] rounded-sm flex items-end justify-start p-6 lg:p-10 overflow-hidden border border-silat-brown/10">
              <div className="absolute inset-0 z-0">
                <img 
                  src={d.bgImage} 
                  className="w-full h-full object-cover opacity-60" 
                  alt={d.title}
                  style={{ filter: d.filter, objectPosition: d.imgPosition }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030202] via-[#030202]/80 to-[#030202]/20" />
              </div>
              
              <div className="relative z-10 w-full">
                <span className="absolute -top-24 right-0 font-heading text-8xl text-silat-cream/10 select-none">
                  {d.id}
                </span>
                
                <span className="inline-block text-silat-copper/90 text-[10px] tracking-[0.25em] uppercase mb-4 font-light bg-black/40 backdrop-blur-md px-3 py-1.5 border border-white/5">
                  {d.descriptor}
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl text-silat-cream mb-4 drop-shadow-2xl">
                  {d.title}
                </h2>
                <p className="text-silat-cream/70 font-light text-sm leading-[1.7] max-w-xs drop-shadow-md">
                  {d.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Global CSS noise texture overlay */}
      <div 
        className="absolute inset-0 z-40 opacity-[0.035] mix-blend-overlay pointer-events-none" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />
    </section>
  );
}
