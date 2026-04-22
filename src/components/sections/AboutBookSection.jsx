import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, Compass, Feather } from "lucide-react";
import { useRevealOnView } from "../../hooks/useRevealOnView";
import { fadeUp } from "../../lib/motionVariants";

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  {
    id: "01",
    title: "Sejarah & Asal-usul",
    desc: "Melacak kembali manuskrip dan catatan kuno yang menjadi pondasi awal berdirinya aliran-aliran persilatan utama di muka bumi Nusantara.",
    icon: Compass
  },
  {
    id: "02",
    title: "Filosofi & Adab",
    desc: "Menyingkap dimensi batin, moralitas, dan tata krama teguh yang membedakan pencak silat dari sekadar wewenang kekerasan dan seni pertarungan fisik.",
    icon: Feather
  },
  {
    id: "03",
    title: "Anatomi Gerak Pusaka",
    desc: "Analisis teknis perpindahan langkah, kuda-kuda, dan geometri serangan melalui reproduksi sketsa pergerakan otentik dengan presisi luar biasa.",
    icon: BookOpen
  }
];

export default function AboutBookSection() {
  const { ref, inView } = useRevealOnView();
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Deteksi Mobile untuk Graceful Degradation
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // GSAP 1: Base Background Parallax (Aktif di Semua Layar)
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (bgRef.current && sectionRef.current) {
        gsap.fromTo(bgRef.current, 
          { yPercent: -5, scale: 1, opacity: 0.25 },
          { yPercent: 5, scale: 1.15, opacity: 0.65, ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom", 
              end: "bottom top",
              scrub: 1.5
            }
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  // GSAP 2: Scrollytelling Panels Sequence (Eksklusif Desktop)
  useEffect(() => {
    if (isMobile) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray(".highlight-panel");
      if(panels.length === 0) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
          onUpdate: (self) => {
            // Pemetaan akurat berbasis overlap timeline:
            // Transisi ke-1 matang di ~30% progress, Transisi ke-2 matang di ~70%
            const prog = self.progress;
            let idx = 0;
            if (prog >= 0.3 && prog < 0.7) idx = 1;
            else if (prog >= 0.7) idx = 2;
            
            setActiveIndex(prev => prev !== idx ? idx : prev);
          }
        }
      });

      // Status Inisial
      panels.forEach((panel, i) => {
        if (i === 0) {
          gsap.set(panel, { autoAlpha: 1, y: 0 });
        } else {
          gsap.set(panel, { autoAlpha: 0, y: 40 });
        }
      });

      // Merangkai sequence Fade In & Out dengan eksplicit Hold Duration
      panels.forEach((panel, i) => {
        
        // Fase Masuk (Untuk Panel ke-2 dan seterusnya, di-overlap sedikit dengan keluarnya panel sebelumnya)
        if (i !== 0) {
           tl.to(panel, { autoAlpha: 1, y: 0, duration: 1.5, ease: "power2.out" }, "-=1");
        }
        
        // Memberikan waktu baca statis yang presisi dan stabil di tengah layar (Hold Duration)
        tl.to({}, { duration: 2.5 });
        
        // Fase Keluar (Panel terakhir tidak perlu fade out krn sejalan dgn akhir pergerakan scroll)
        if (i !== panels.length - 1) {
           tl.to(panel, { autoAlpha: 0, y: -40, duration: 1.5, ease: "power2.in" });
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section 
      ref={sectionRef} 
      // Menggunakan tinggi proporsional yg menyokong 3 babak penceritaan secara lega
      className={`relative bg-[#0f0c0a] text-silat-cream ${isMobile ? 'py-24' : 'h-[300vh]'}`} 
      id="about-book"
    >
      
      {/* ----------------------------------------------------- */}
      {/* Editorial Viewport (Sticky on Desktop)                */}
      {/* ----------------------------------------------------- */}
      <div className={`${isMobile ? 'relative w-full' : 'sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden'}`}>
        
        {/* Majestic Resonance Backdrop */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#0f0c0a]">
          <div 
            ref={bgRef}
            // Efek background dilembutkan: peningkatan blur, grayscale moderat agar ia bertindak murni sebagai "atmosfer", bukan foto subjek agresif
            className="absolute -inset-[5%] w-[110%] h-[110%] bg-[url('/images/about.webp')] bg-cover bg-center lg:bg-[80%_35%] blur-[4px] opacity-80 grayscale-[25%] contrast-[1.1] will-change-transform"
          />
          
          {/* Smart Vignette System: Protect the left text block profoundly */}
          <div className="absolute inset-0 bg-[#0f0c0a]/85 lg:hidden" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f0c0a_45%,rgba(15,12,10,0.85)_65%,rgba(15,12,10,0.2)_100%)] hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0c0a] via-transparent to-[#0f0c0a]/60" />
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.35] mix-blend-overlay" />
        </div>

        <div className="max-w-[75rem] mx-auto px-6 md:px-12 relative z-10 w-full h-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 h-full items-center">
            
            {/* L E F T  C O L U M N   (Sticky Anchor) */}
            <motion.div 
              ref={ref}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="lg:col-span-5 flex flex-col space-y-10"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-silat-copper/50" />
                  <span className="uppercase tracking-[0.25em] text-[0.65rem] font-medium text-silat-gold-muted/80">
                    Mengenai Buku
                  </span>
                </div>
                
                <h2 className="font-heading text-4xl md:text-[3rem] lg:text-[3.5rem] leading-[1.1] tracking-tight text-silat-cream drop-shadow-sm">
                  Menyingkap Dimensi <br className="hidden md:block" /> 
                  <span className="italic text-silat-copper/90 font-light">Tak Terlihat.</span>
                </h2>

                <p className="text-silat-cream/80 text-[1rem] lg:text-[1.1rem] leading-[1.8] font-light max-w-[28rem]">
                  Sebuah dokumentasi editorial eksklusif yang membedah keutuhan pencak silat—tidak sebatas memvisualisasikan mekanik pertarungan murni, melainkan melacak tata nilai peradaban utuh Nusantara.
                </p>
              </div>

              {/* Progress Indicator (Eksklusif Aktif di Desktop) */}
              <div className="hidden lg:flex items-center gap-6 pt-6 border-t border-silat-copper/15 max-w-[14rem]">
                <div className="flex space-x-2">
                  {HIGHLIGHTS.map((_, i) => (
                    <div key={i} className={`h-[2px] rounded-full transition-all duration-700 ${activeIndex === i ? 'w-8 bg-silat-copper' : 'w-3 bg-silat-cream/20'}`} />
                  ))}
                </div>
                <span className="text-xs font-medium tracking-[0.2em] text-silat-cream/50 tabular-nums">
                   0{activeIndex + 1} / 0{HIGHLIGHTS.length}
                </span>
              </div>
            </motion.div>

            {/* R I G H T  C O L U M N   (ScrollyTelling Feature Panels) */}
            <motion.div 
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ delay: 0.3 }}
              className={`lg:col-span-7 relative w-full ${isMobile ? 'flex flex-col space-y-6 mt-8' : 'h-[60vh] flex items-center'}`}
            >
              {HIGHLIGHTS.map((h, i) => {
                const Icon = h.icon;
                return (
                  <div 
                    key={h.id} 
                    className={`highlight-panel w-full flex flex-col justify-center ${isMobile ? 'relative' : 'absolute inset-0'}`}
                  >
                    {/* Hover physics fixed: hover transform dipisah dari group-hover interior */}
                    <div className="relative p-6 md:p-8 lg:p-10 overflow-hidden backdrop-blur-md border border-silat-copper/15 bg-[#120e0b]/50 hover:bg-[#15110d]/90 hover:-translate-y-1 transition-all duration-500 shadow-2xl group">
                      
                      {/* Microinteraction Glow Hover */}
                      <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                        <div className="w-24 h-24 bg-silat-copper/10 rounded-full blur-[40px]" />
                      </div>

                      <div className="flex flex-col sm:flex-row items-start lg:items-center gap-6 relative z-10 w-full">
                        <div className="p-3 bg-silat-copper/10 rounded-sm border border-silat-copper/20 shrink-0 group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-500">
                          <Icon className="w-6 h-6 text-silat-copper" strokeWidth={1.5} />
                        </div>
                        <div className="space-y-2 pt-1">
                          <h3 className="text-xl md:text-2xl font-serif text-silat-cream tracking-wide group-hover:text-silat-copper transition-colors duration-300 drop-shadow-md">
                            {h.title}
                          </h3>
                          <p className="text-[0.95rem] text-silat-cream/70 leading-[1.8] font-light max-w-lg">
                            {h.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
