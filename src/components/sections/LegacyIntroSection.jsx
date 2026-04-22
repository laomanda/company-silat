// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRevealOnView } from "../../hooks/useRevealOnView";
import { fadeUp } from "../../lib/motionVariants";

gsap.registerPlugin(ScrollTrigger);

export default function LegacyIntroSection() {
  const { ref, inView } = useRevealOnView();
  const sectionRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile for graceful fallback
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // === GSAP Shared-Element Scroll Transition Engine (Proxy Architecture) ===
  useEffect(() => {
    // On mobile, skip the complex shared-element transition entirely
    if (isMobile) return;

    const sourceEl = document.getElementById("hero-shared-book");
    const targetEl = document.getElementById("legacy-book-target");
    const heroGlow = document.getElementById("hero-book-glow");
    const heroLabel = document.getElementById("hero-book-label");

    if (!sourceEl || !targetEl) return;

    // Strict Mode / Hot Reload Defense: Always clean up potentially orphaned proxy clones before redefining context
    document.querySelectorAll("#hero-shared-proxy").forEach(el => el.remove());

    const ctx = gsap.context(() => {
      // Hide target physically but let it keep pristine final layout geometry
      gsap.set(targetEl, { autoAlpha: 0 });
      gsap.set(sourceEl, { autoAlpha: 1 }); // Ensure source remains visible initially

      let proxy = null;
      let p = { startTop: 0, startLeft: 0, dX: 0, dY: 0, tWidth: 1, sWidth: 1 };

      const refreshProxyMetrics = () => {
        const sRect = sourceEl.getBoundingClientRect();
        const tRect = targetEl.getBoundingClientRect();
        const scrollY = window.scrollY || document.documentElement.scrollTop;
        const scrollX = window.scrollX || document.documentElement.scrollLeft;

        p = {
          startTop: sRect.top + scrollY,
          startLeft: sRect.left + scrollX,
          dX: tRect.left - sRect.left,
          dY: tRect.top - sRect.top,
          sWidth: sRect.width,
          tWidth: tRect.width
        };

        if (proxy) {
          gsap.set(proxy, {
            position: "absolute",
            top: p.startTop,
            left: p.startLeft,
            width: sRect.width,
            height: sRect.height,
            margin: 0,
            zIndex: 9999,
            transformOrigin: "top left"
          });
        }
      };

      // Perform initial caching of geometry safely
      refreshProxyMetrics();

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 90%", // Start precisely as Legacy begins entering
        end: "top 30%",   // Land flawlessly
        scrub: 1.2,
        invalidateOnRefresh: true,
        onRefresh: () => {
          refreshProxyMetrics();
          if (proxy) refreshProxyMetrics();
        },
        onEnter: () => {
          // Double defensive check against duplicates 
          document.querySelectorAll("#hero-shared-proxy").forEach(el => el.remove());

          // Create Proxy dynamically ONLY when transition zone is entered
          proxy = sourceEl.cloneNode(true);
          proxy.id = "hero-shared-proxy";
          document.body.appendChild(proxy);

          refreshProxyMetrics();

          // Handover: Smoothly fade out the absolute source while proxy exists
          gsap.to(sourceEl, { autoAlpha: 0, duration: 0.1, overwrite: "auto" });
        },
        onLeaveBack: () => {
          // Scrolled back up entirely -> Destroy proxy
          if (proxy) {
            proxy.remove();
            proxy = null;
          }
          // Restore source visibility smoothly
          gsap.to(sourceEl, { autoAlpha: 1, duration: 0.1, overwrite: "auto" });
          gsap.set(targetEl, { autoAlpha: 0 }); // ensure target is fully hidden again
        },
        onUpdate: (self) => {
          if (!proxy) return;

          // Manual smoothing using an easeInOutQuad mapping to mimic power1.inOut
          const t = self.progress;
          const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

          const currentX = p.dX * ease;
          const currentY = p.dY * ease;
          const scaleDiff = p.tWidth / p.sWidth;
          const currentScale = 1 + (scaleDiff - 1) * ease;

          // Fly proxy
          gsap.set(proxy, {
            x: currentX,
            y: currentY,
            scale: currentScale
          });

          // Handover Alpha over the final 15% line of the eased motion
          if (ease > 0.85) {
            const alphaProg = (ease - 0.85) / 0.15; // 0 to 1 mapping
            gsap.set(targetEl, { autoAlpha: alphaProg });
            gsap.set(proxy, { autoAlpha: 1 - alphaProg });
          } else {
            gsap.set(targetEl, { autoAlpha: 0 });
            gsap.set(proxy, { autoAlpha: 1 }); // proxy stays natively visible during flight
          }
        }
      });

      // Synchronous atmospheric fade-outs for Hero Decorations
      if (heroGlow) {
        gsap.to(heroGlow, {
          autoAlpha: 0,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 95%",
            end: "top 60%",
            scrub: true
          }
        });
      }
      if (heroLabel) {
        gsap.to(heroLabel, {
          autoAlpha: 0,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 95%",
            end: "top 70%",
            scrub: true
          }
        });
      }

      // -----------------------------------------------------
      // Metamorphosis Transition: Exit Flow to AboutBook
      // Book panel dissolves, preparing user for the abstract background in About
      const archivalPanel = document.getElementById("legacy-archival-panel");
      if (archivalPanel) {
        gsap.to(archivalPanel, {
          autoAlpha: 0,
          scale: 1.05,
          y: -50,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "bottom 90%", // When bottom of Legacy hits 90% view (leaving)
            end: "bottom 35%",
            scrub: 1.5
          }
        });
      }
      // -----------------------------------------------------

      // Stabilize metrics when dynamic images finish drawing
      const images = Array.from(document.querySelectorAll("img"));
      Promise.all(images.map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise(resolve => {
          img.addEventListener("load", resolve);
          img.addEventListener("error", resolve);
        });
      })).then(() => {
        ScrollTrigger.refresh();
      });

    }, sectionRef);

    // Guaranteed pristine cleanup
    return () => {
      ctx.revert();
      document.querySelectorAll("#hero-shared-proxy").forEach(el => el.remove());
      gsap.set(sourceEl, { autoAlpha: 1 }); // restore source safely
    };
  }, [isMobile]);

  return (
    <section ref={sectionRef} className="relative py-32 md:py-48 bg-[#FDFBF7] overflow-hidden" id="legacy-intro">
      
      {/* Subtle Background Lighting & Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-white/80 via-transparent to-black/[0.02]" />
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.35] mix-blend-multiply pointer-events-none" />

      {/* Neutral & Subcompact Watermark (Repositioned to the Right) */}
      <div className="absolute top-1/2 right-[-5%] -translate-y-1/2 text-[18vw] font-heading text-silat-brown/[0.01] tracking-tighter leading-none select-none pointer-events-none hidden lg:block">
        Nusantara
      </div>
      
      <div className="relative z-10 max-w-[80rem] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          
          {/* ════════════════════════════════════════════ */}
          {/* TEXT AREA (Left Column)                      */}
          {/* ════════════════════════════════════════════ */}
          <motion.div 
            ref={ref}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="lg:col-span-6 flex flex-col space-y-9 lg:pr-6"
          >
            {/* Editorial Eyebrow */}
            <div className="flex items-center gap-4">
              <span className="w-8 h-[1px] bg-silat-copper/60" />
              <span className="uppercase tracking-[0.25em] text-[0.65rem] font-medium text-silat-copper">
                Filosofi &amp; Adab
              </span>
            </div>
            
            {/* Refined Heading */}
            <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.6rem] text-silat-charcoal leading-[1.05] tracking-tight">
              Lebih Dari Sekadar <br className="hidden md:block" />
              <span className="italic font-light text-silat-brown">Seni Bertarung.</span>
            </h2>
            
            {/* Deep Narrative Copy */}
            <div className="flex flex-col space-y-6 max-w-[32rem]">
              <p className="text-silat-charcoal/90 text-[1.05rem] lg:text-[1.12rem] leading-[1.8] font-light tracking-wide">
                Silat bukan hanya soal seni melumpuhkan lawan. Pada setiap tarikan napas dan kuda-kudanya bersarang laku spiritual, filosofi batin, dan jejak panjang peradaban Nusantara.
              </p>
              <p className="text-silat-charcoal/70 text-[0.95rem] lg:text-[1rem] leading-[1.8] font-light">
                Buku ini hadir sebagai jembatan masa&mdash;sebuah pustaka komprehensif penyingkap tirai mistisisme yang merangkai literatur tercecer, mengartikulasikan kedalaman persilatan untuk diwariskan secara murni dan mendalam.
              </p>
            </div>

            {/* Micro Detail Quote/Statement (Refined as Integrated Editorial Closer) */}
            <div className="relative pt-7 mt-2 border-t border-silat-brown/15 max-w-[28rem]">
              <p className="text-[0.65rem] text-silat-copper/80 uppercase tracking-[0.25em] font-medium mb-3">Esensi Utama</p>
              <p className="text-[0.95rem] text-silat-charcoal/60 italic tracking-wide leading-relaxed font-serif">
                &ldquo;Mendokumentasikan keheningan mutlak di balik setiap pergerakan refleks tubuh.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* ════════════════════════════════════════════ */}
          {/* VISUAL AREA (Right Column)                   */}
          {/* The landing zone for the shared book element */}
          {/* ════════════════════════════════════════════ */}
          <div className="lg:col-span-6 relative w-full flex items-center justify-center lg:justify-start lg:pl-10 mt-16 lg:mt-0">
            
            {/* Stable root wrapper for precise measurements unaffected by Framer Motion offsets */}
            <div id="legacy-archival-panel" className="relative w-full max-w-[24rem] lg:max-w-[26rem] will-change-transform">
              
              {/* Archival Pedestal — heavy layered backing matte */}
              <motion.div 
                variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.2 }}
                className="absolute -inset-5 md:-inset-8 bg-[#EBE7DF] border border-silat-brown/10 shadow-2xl -rotate-2 origin-bottom-left transition-all duration-700 hover:rotate-0 pointer-events-none" 
              >
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.2]" />
              </motion.div>
              
              {/* Primary Premium Frame */}
              <div className="relative z-10 w-full bg-[#fdfaf5] border border-silat-brown/15 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] p-6 md:p-8 pb-16 ring-1 ring-white/60">
                
                {/* Subtle inner bounding border */}
                <div className="absolute inset-2 border border-silat-brown/5 pointer-events-none" />

                {/* Archival Header */}
                <motion.div variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: 0.3 }} className="w-full flex justify-between items-center mb-6 text-silat-charcoal/50 border-b border-silat-brown/15 pb-4 relative z-20">
                  <span className="text-[0.55rem] uppercase tracking-[0.3em] font-medium">Volume I</span>
                  <span className="text-[0.55rem] uppercase tracking-[0.2em] font-serif italic opacity-90">Manuskrip Peradaban</span>
                </motion.div>

                {/* The Target Book — Stable measurement anchor for GSAP proxy */}
                <div id="legacy-book-target" className="relative w-full z-10">
                  <img 
                    src="/images/brand.webp" 
                    alt="Buku Silat Klasik" 
                    className="w-full h-auto object-cover shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)] ring-1 ring-silat-brown/10"
                  />
                </div>

              </div>


            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
