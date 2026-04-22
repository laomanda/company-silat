import { useEffect, useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CTA_LINK } from "../../data/initialData";
import { ArrowDownRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  visible: { 
    opacity: 1, y: 0, filter: "blur(0px)", 
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
  }
};

const bookEntrance = {
  hidden: { opacity: 0, scale: 0.98, y: 40, filter: "blur(8px)" },
  visible: {
    opacity: 1, scale: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }
  }
};

export default function HeroSection() {
  const heroRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Gentle, organic floating animation for atmospheric hazes
      gsap.to(".haze-1", {
        x: 40, y: -20,
        duration: 12, repeat: -1, yoyo: true, ease: "sine.inOut"
      });
      gsap.to(".haze-2", {
        x: -30, y: 30,
        duration: 15, repeat: -1, yoyo: true, ease: "sine.inOut"
      });

      // Narrative gently glides up when scrolling
      if (textRef.current) {
        gsap.to(textRef.current, {
          y: -50,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1
          }
        });
      }

      // Cinematic fade-out of the section background
      gsap.to(".hero-bg-overlay", {
        opacity: 0.95,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "5% top",
          end: "95% top",
          scrub: 0.5
        }
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative w-full min-h-screen flex items-center justify-center bg-[#0a0a09]">
      
      {/* 1. Deep Organic Atmosphere — isolated overflow-hidden so the book can fly free */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Core base gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_35%_50%,_var(--tw-gradient-stops))] from-[#1f1a16] via-[#100d0b] to-[#070605]" />
        
        {/* Soft warm haze spots that breathe organically */}
        <div className="haze-1 absolute -left-[10%] top-[20%] w-[55vw] h-[55vw] bg-silat-copper/5 blur-[120px] rounded-full mix-blend-screen" />
        <div className="haze-2 absolute right-[5%] bottom-[-10%] w-[45vw] h-[45vw] bg-silat-gold-muted/5 blur-[120px] rounded-full mix-blend-screen" />

        {/* Faint vertical guidelines */}
        <div className="absolute left-[15%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#ffffff03] to-transparent" />
        <div className="absolute right-[25%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#ffffff03] to-transparent" />

        {/* Analog film grain */}
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.25] mix-blend-overlay" /> 
        
        {/* Dark curtain overlay triggered on scroll */}
        <div className="hero-bg-overlay absolute inset-0 bg-[#040302] opacity-0 z-10" />
      </div>

      {/* 2. Main Editorial Grid Composition */}
      <div className="relative z-20 w-full max-w-[85rem] mx-auto px-6 md:px-12 flex flex-col justify-center min-h-screen py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center w-full">
          
          {/* LEFT COLUMN: Narrative & Context */}
          <motion.div 
            ref={textRef}
            className="lg:col-span-7 flex flex-col items-start pr-0 lg:pr-10"
            variants={staggerContainer} initial="hidden" animate="visible"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeInUp} className="flex gap-4 items-center mb-6 text-[0.68rem] tracking-[0.35em] text-silat-gold-muted/80 uppercase font-medium">
              <span>Seni Bela Diri</span>
              <span className="w-[3px] h-[3px] rounded-full bg-silat-copper/40" />
              <span>Sastra Nusantara</span>
            </motion.div>

            {/* Heritage Headline */}
            <motion.h1 variants={fadeInUp} className="font-heading text-[3.8rem] md:text-[5.5rem] lg:text-[6rem] text-silat-cream leading-[1.05] tracking-tight mb-8 mix-blend-lighten drop-shadow-sm">
              Jalan Ilmu <br/>
              <span className="text-silat-gold-muted italic pr-2 font-light">di Ujung</span> Belati.
            </motion.h1>

            {/* Manifesto Frame */}
            <motion.div variants={fadeInUp} className="mb-10 border-l-[1px] border-silat-copper/30 pl-6 py-1">
              <h2 className="text-silat-cream/95 text-[1.1rem] md:text-[1.2rem] font-medium tracking-wide mb-2 drop-shadow-sm">
                Silat Klasik: Warisan Seni Bela Diri Nusantara.
              </h2>
              <p className="text-silat-cream/65 text-[0.98rem] md:text-[1.05rem] font-light leading-[1.8] max-w-[34rem]">
                Sebuah dokumentasi mendalam yang menelusuri jejak sejarah lampau, merawat filosofi batin yang hening, dan menjabarkan adab luhur peradaban persilatan.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-8 items-center sm:items-start w-full sm:w-auto">
              <a 
                href={CTA_LINK} 
                className="group w-full sm:w-auto flex items-center justify-center px-10 py-4 bg-[#141210] font-medium text-[0.7rem] uppercase tracking-[0.2em] shadow-2xl hover:bg-silat-charcoal text-silat-cream border border-silat-copper/30 hover:border-silat-gold transition-all duration-500"
              >
                Dapatkan Via WhatsApp
              </a>
              <a 
                href="#legacy-intro" 
                className="group flex-shrink-0 flex items-center gap-4 py-4 text-silat-cream/60 hover:text-silat-gold transition-colors duration-500"
              >
                <span className="text-[0.68rem] font-medium tracking-[0.25em] uppercase border-b border-silat-cream/10 group-hover:border-silat-gold pb-1 transition-all duration-300">
                  Eksplorasi Isi Buku
                </span>
                <ArrowDownRight strokeWidth={1.5} className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: Shared-Element Source — The Book */}
          <motion.div 
            className="lg:col-span-5 relative w-full flex justify-center mt-12 lg:mt-0"
            variants={bookEntrance} initial="hidden" animate="visible"
          >
            <div className="relative w-full aspect-[4/5] max-w-[22rem] lg:max-w-[24rem] flex flex-col items-center justify-center">
              
              {/* Backlight glow (stays in Hero, does not travel) */}
              <div id="hero-book-glow" className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-silat-gold/20 via-silat-copper/5 to-transparent blur-[50px] mix-blend-screen z-0 pointer-events-none scale-110" />
              <div className="absolute w-[60%] h-[80%] bg-silat-copper/15 blur-[60px] rounded-[100%] z-0 pointer-events-none" />

              {/* === THE SHARED BOOK ELEMENT === 
                   This element is animated by GSAP in LegacyIntroSection to fly 
                   from here to the target pedestal. z-50 ensures it paints above 
                   both sections during flight. */}
              <div id="hero-shared-book" className="relative z-50 w-full h-auto origin-top-left will-change-transform">
                <img 
                  src="/images/brand.webp" 
                  alt="Buku Silat Klasik" 
                  className="w-full h-auto object-cover shadow-2xl shadow-black/80 ring-1 ring-silat-gold-muted/20"
                />
              </div>
              
              {/* Micro-Copy below book */}
              <div id="hero-book-label" className="absolute -bottom-14 inset-x-0 w-full flex justify-center z-20">
                <span className="text-[0.55rem] tracking-[0.45em] text-silat-cream/50 uppercase font-medium">
                  Naskah Kepustakaan
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* 3. Scroll Cue */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 1.5, ease: "easeOut" }}
        className="absolute bottom-8 left-6 md:left-[4vw] flex flex-col items-center gap-5 z-20 pointer-events-none"
      >
        <span className="text-[0.55rem] tracking-[0.45em] text-silat-gold-muted/60 uppercase" style={{ writingMode: 'vertical-lr', transform: 'rotate(180deg)' }}>
          Jelajahi Lembaran
        </span>
        <div className="w-[1px] h-12 md:h-16 bg-gradient-to-t from-silat-copper/50 via-silat-gold/10 to-transparent relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[3px] h-[3px] rotate-45 bg-silat-gold-muted/70" />
        </div>
      </motion.div>
    </section>
  );
}
