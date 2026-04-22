import { useCallback, useEffect, useState, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { useRevealOnView } from "../../hooks/useRevealOnView";
import { fadeUp } from "../../lib/motionVariants";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Updated content with final local assets and editorial copy
const PREVIEW_SLIDES = [
  { 
    id: 1, 
    label: "Visual 01", 
    title: "Lembar Pembuka", 
    desc: "Penjelajahan awal visual eksklusif. Menyibak mahakarya klasik dari balik sampul keras.", 
    image: "/images/preview-satu.webp" 
  },
  { 
    id: 2, 
    label: "Visual 02", 
    title: "Jalinan Narasi", 
    desc: "Format halaman terkurasi yang dirancang presisi untuk menjaga ketenangan ritme membaca.", 
    image: "/images/preview-dua.webp" 
  },
  { 
    id: 3, 
    label: "Visual 03", 
    title: "Jejak Halaman", 
    desc: "Proporsi desain premium dengan sentuhan ruang kosong yang memberikan napas pada teks.", 
    image: "/images/preview-tiga.webp" 
  }
];

export default function BookPreviewSection() {
  const { ref, inView } = useRevealOnView();
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true, 
    align: "center",
    skipSnaps: false
  });
  
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  // Custom Architecture for Synced Progress and Autoplay
  const AUTOPLAY_DURATION = 3000;
  const progressNode = useRef(null);
  const progressRatio = useRef(0);
  const lastFrameTime = useRef(performance.now());
  const rafId = useRef(null);
  
  // Interaction Locks
  const isHovered = useRef(false);
  const isDragging = useRef(false);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    
    // Hard reset progress when slide changes via nav or autoplay
    progressRatio.current = 0;
    if (progressNode.current) {
      progressNode.current.style.transform = `scaleX(0)`;
    }
    // Prevent time jump delta when selecting
    lastFrameTime.current = performance.now();
  }, [emblaApi]);

  // RequestAnimationFrame Loop for butter-smooth progress & seamless pausing
  const animate = useCallback((time) => {
    if (!emblaApi) return;
    
    let deltaTime = time - lastFrameTime.current;
    lastFrameTime.current = time;

    // Cap delta to prevent massive jumps when returning from background tabs
    if (deltaTime > 100) deltaTime = 16.6;

    if (!isHovered.current && !isDragging.current) {
      progressRatio.current += (deltaTime / AUTOPLAY_DURATION);
      
      if (progressRatio.current >= 1) {
        progressRatio.current = 0;
        emblaApi.scrollNext(); // Embla handles infinite wrap beautifully
      }
      
      if (progressNode.current) {
         progressNode.current.style.transform = `scaleX(${progressRatio.current})`;
      }
    }

    rafId.current = requestAnimationFrame(animate);
  }, [emblaApi]);

  // Handle RAF startup/cleanup
  useEffect(() => {
    if (!emblaApi) return;
    
    lastFrameTime.current = performance.now();
    rafId.current = requestAnimationFrame(animate);
    
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [animate, emblaApi]);

  // Handle Embla Select and Interactions
  useEffect(() => {
    if (!emblaApi) return;

    onSelect();
    
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    const onPointerDown = () => { isDragging.current = true; };
    const onPointerUp = () => { 
        isDragging.current = false; 
        lastFrameTime.current = performance.now(); // Prevent jump when resume
    };

    emblaApi.on("pointerDown", onPointerDown);
    emblaApi.on("pointerUp", onPointerUp);

    // Properly cleanup event listeners
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
      emblaApi.off("pointerDown", onPointerDown);
      emblaApi.off("pointerUp", onPointerUp);
    };
  }, [emblaApi, onSelect]);

  const handleMouseEnter = () => { isHovered.current = true; };
  const handleMouseLeave = () => { 
      isHovered.current = false;
      lastFrameTime.current = performance.now(); // Prevent jump when resume
  };

  return (
    <section className="py-24 md:py-32 bg-[#040303] text-silat-cream relative overflow-hidden" id="preview">
      {/* Background Section: Deep, rich dark framing */}
      <div className="absolute inset-0 bg-[#030202]" />
      <div className="absolute inset-0 opacity-80 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#14100c] via-transparent to-transparent" />

      <div className="relative z-10">
        <motion.div 
          ref={ref}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-10 md:mb-14 space-y-4 px-6 relative z-20"
        >
          <span className="text-silat-gold/80 text-[10px] md:text-xs tracking-[0.3em] uppercase font-light">Eksplorasi Lembar</span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-silat-cream drop-shadow-xl">Intip Halaman Dalam</h2>
          <p className="text-silat-cream/50 max-w-xl mx-auto font-light text-sm md:text-base">Sekilas visual eksklusif, membuka tabir di balik sampul mahakarya.</p>
        </motion.div>

        {/* Tighter wrapper, managed hover pauses to resume organically */}
        <div 
          className="relative w-full max-w-[1440px] mx-auto"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Viewport */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex items-center -ml-6 md:-ml-10 py-12">
              {PREVIEW_SLIDES.map((slide, index) => {
                const isActive = index === selectedIndex;
                
                return (
                  <div 
                    key={slide.id} 
                    className="flex-[0_0_82%] sm:flex-[0_0_65%] lg:flex-[0_0_42%] min-w-0 pl-6 md:pl-10 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                  >
                    <div 
                      className={`relative w-full aspect-[4/5] md:aspect-[3/4] bg-[#0c0a09] rounded-sm overflow-hidden transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] border cursor-grab active:cursor-grabbing ${
                        isActive ? "opacity-100 scale-100 border-silat-gold/20 shadow-[0_20px_50px_rgba(0,0,0,0.6)] shadow-silat-gold/5" : "opacity-[0.65] scale-[0.92] border-silat-gold/5 blur-[0.5px]"
                      }`}
                    >
                      {/* Editorial Plate Inner Frame: Gives the feeling of an expensive print margin */}
                      <div className="absolute inset-2 md:inset-3 border border-silat-gold/10 rounded-[2px] pointer-events-none z-30 mix-blend-overlay opacity-60" />
                      
                      {/* Paper Texture Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-[#050404] via-transparent to-silat-gold/5 mix-blend-overlay pointer-events-none z-20" />

                      {slide.image ? (
                        <div className="relative w-full h-full">
                          <img 
                            src={slide.image} 
                            alt={slide.title} 
                            className="w-full h-full object-cover transition-transform duration-[3s] ease-out z-10" 
                            style={{ 
                              transform: isActive ? "scale(1.03)" : "scale(1)", 
                              filter: isActive ? "brightness(0.95) contrast(1.05)" : "brightness(0.6) contrast(1)" 
                            }}
                          />
                        </div>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center z-10 bg-[#0f0c0a]">
                          {/* Inner premium placeholder box simulating a book spread/frame */}
                          <div className="w-[88%] h-[90%] border border-silat-gold/10 bg-[#120e0c] shadow-inner relative overflow-hidden flex flex-col">
                            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-silat-gold/5 via-transparent to-transparent opacity-40 border-t border-silat-gold/10" />
                            
                            {/* Editorial Grid Lines */}
                            <div className="absolute top-8 left-8 right-8 h-[1px] bg-silat-gold/5" />
                            <div className="absolute bottom-8 left-8 right-8 h-[1px] bg-silat-gold/5" />
                            
                            <div className="flex-1 flex items-center justify-center">
                              {/* Subtle watermark */}
                              <div className="w-24 h-24 rounded-full border border-silat-gold/10 flex items-center justify-center relative shadow-inner">
                                <div className="absolute inset-2 border border-silat-gold/5 rounded-full" />
                                <span className="text-silat-gold/20 font-heading text-4xl">0{slide.id}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Content Overlay: Refined so it guides the eye and doesn't swallow the active image */}
                      <div className={`absolute inset-x-0 bottom-0 p-8 md:p-12 flex flex-col justify-end bg-gradient-to-t from-[#040303] via-[#040303]/80 to-transparent transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] z-40 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-30 translate-y-4'}`}>
                        <div className="max-w-2xl relative z-40 transform transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]">
                          <span className="text-silat-gold text-[10px] md:text-xs tracking-[0.25em] uppercase mb-3 md:mb-4 block font-light">{slide.label}</span>
                          <h3 className="font-heading text-2xl md:text-3xl lg:text-4xl text-silat-cream mb-2 leading-[1.1]">{slide.title}</h3>
                          <p className="text-silat-cream/60 font-light text-xs md:text-sm lg:text-base leading-relaxed lg:max-w-[85%]">{slide.desc}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Integrated Controls Pill: Lock progress and buttons into a unified premium element */}
          <div className="mt-8 md:mt-12 flex justify-center relative z-20">
            <div className="flex items-center gap-6 bg-[#0c0a08]/80 backdrop-blur-md border border-silat-gold/10 px-8 py-3 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] shadow-silat-gold/5 max-w-[280px] w-full mx-6 transition-all duration-300">
              <button 
                onClick={scrollPrev} 
                className="w-8 h-8 flex shrink-0 items-center justify-center text-silat-cream/40 hover:text-silat-gold transition-colors duration-300 group cursor-pointer"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5 group-active:-translate-x-1 transition-transform" />
              </button>
              
              {/* Sync-based Minimalist Progress Bar */}
              <div className="flex-1 flex items-center">
                <div className="h-[2px] flex-1 bg-silat-cream/10 relative overflow-hidden rounded-full">
                  <div 
                    ref={progressNode}
                    className="absolute left-0 top-0 bottom-0 w-full bg-silat-gold rounded-full origin-left will-change-transform"
                    style={{ transform: "scaleX(0)" }}
                  />
                </div>
              </div>

              <button 
                onClick={scrollNext} 
                className="w-8 h-8 flex shrink-0 items-center justify-center text-silat-cream/40 hover:text-silat-gold transition-colors duration-300 group cursor-pointer"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5 group-active:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
