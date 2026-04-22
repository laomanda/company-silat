import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PhilosophyHighlightsSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const bgGlowRef = useRef(null);
  const noiseRef = useRef(null);

  // Sigil Elements
  const sigilOuterRingRef = useRef(null);
  const sigilInnerRingRef = useRef(null);
  const sigilStarRef = useRef(null);
  const sigilSecondaryStarRef = useRef(null);
  const sigilAxisRef = useRef(null);
  const sigilCoreRef = useRef(null);

  // Phrases
  const phrase1Ref = useRef(null);
  const phrase2Ref = useRef(null);
  const phrase3Ref = useRef(null);

  // Individual letter refs for kinetic micro-motion
  const kinRef = useRef({});

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;

      // ── MAIN CINEMATIC TIMELINE (SCROLL-DRIVEN) ──
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: isMobile ? "top 80%" : "top top",
          end: isMobile ? "bottom 60%" : "bottom bottom",
          scrub: 1, // Smooth dampening for a ritualistic feel
          invalidateOnRefresh: true,
        }
      });

      // 1. INVOCATION PHASE
      
      // Ambient glow focuses into the center
      if (bgGlowRef.current) {
        tl.fromTo(bgGlowRef.current,
          { autoAlpha: 0, scale: 2 },
          { autoAlpha: 1, scale: 1, duration: 2, ease: "power2.out" },
          0
        );
      }
      
      // Noise field thickens slightly
      if (noiseRef.current) {
        tl.to(noiseRef.current, { opacity: 0.04, duration: 2, ease: "none" }, 0);
      }

      // Vertical axis line descends to anchor the quote
      if (sigilAxisRef.current) {
        tl.fromTo(sigilAxisRef.current,
          { scaleY: 0, transformOrigin: "top center", autoAlpha: 0 },
          { scaleY: 1, autoAlpha: 1, duration: 1.5, ease: "power3.inOut" },
          0.2
        );
      }

      // Draw the outer and inner rings
      if (sigilOuterRingRef.current) {
        // Circumference is approx 264
        tl.fromTo(sigilOuterRingRef.current,
          { strokeDasharray: "264", strokeDashoffset: "264", autoAlpha: 0 },
          { strokeDashoffset: "0", autoAlpha: 0.25, duration: 2, ease: "power2.inOut" },
          0.4
        );
      }
      if (sigilInnerRingRef.current) {
        // Circumference is approx 202
        tl.fromTo(sigilInnerRingRef.current,
          { strokeDasharray: "202", strokeDashoffset: "202", autoAlpha: 0 },
          { strokeDashoffset: "0", autoAlpha: 0.6, duration: 1.8, ease: "power2.out" },
          0.8
        );
      }

      // Unveil the primary stars and energy core
      if (sigilStarRef.current && sigilSecondaryStarRef.current && sigilCoreRef.current) {
        tl.fromTo(sigilSecondaryStarRef.current,
          { scale: 0.5, rotation: 45, autoAlpha: 0 },
          { scale: 1, rotation: 0, autoAlpha: 0.5, duration: 1.5, ease: "back.out(1.2)" },
          1.2
        );
        tl.fromTo(sigilStarRef.current,
          { scale: 0, rotation: -45, autoAlpha: 0 },
          { scale: 1, rotation: 0, autoAlpha: 1, duration: 1.5, ease: "back.out(1.5)" },
          1.4
        );
        tl.fromTo(sigilCoreRef.current,
          { scale: 0, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 1, ease: "power2.out" },
          1.8
        );
      }


      // 2. CONSTRUCTION PHASE
      const pOffset = 2.4; // Start building after the sigil is heavily formed

      // Phrase 1: Descends from above with a mask effect
      if (phrase1Ref.current) {
        tl.fromTo(phrase1Ref.current,
          { yPercent: -120, autoAlpha: 0, scale: 1.02, filter: "blur(6px)" },
          { yPercent: 0, autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 1.5, ease: "power3.out" },
          pOffset
        );
      }

      // Phrase 2: Materializes from the depth (compression to surface)
      if (phrase2Ref.current) {
        tl.fromTo(phrase2Ref.current,
          { scale: 0.85, autoAlpha: 0, filter: "blur(12px)", yPercent: 15 },
          { scale: 1, autoAlpha: 1, filter: "blur(0px)", yPercent: 0, duration: 1.8, ease: "power2.out" },
          pOffset + 0.6
        );
      }

      // Phrase 3: Rises assertively from below
      if (phrase3Ref.current) {
        tl.fromTo(phrase3Ref.current,
          { yPercent: 120, autoAlpha: 0, scale: 0.98, filter: "blur(6px)" },
          { yPercent: 0, autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 1.5, ease: "power4.out" },
          pOffset + 1.2
        );
      }

      // Animated Keyword Highlights (Sweep effect)
      const highlights = [kinRef.current.hi1, kinRef.current.hi2, kinRef.current.hi3, kinRef.current.hi4];
      highlights.forEach((hi, idx) => {
        if (!hi) return;
        const bg = hi.querySelector('.kw-bg');
        const line = hi.querySelector('.kw-line');
        
        // Reveal clip-path organically
        tl.to(bg, {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          opacity: 0.35, // More visible solid presence
          duration: 1.2,
          ease: "power2.inOut"
        }, pOffset + 1.5 + (idx * 0.25));

        // Line slide-in
        tl.to(line, {
          opacity: 1,
          y: 0,
          scaleX: 1,
          duration: 1.2,
          ease: "power4.out"
        }, pOffset + 1.7 + (idx * 0.25));
      });

      // Final settling state: deepen contrast and ground the quote
      tl.to([phrase1Ref.current, phrase2Ref.current, phrase3Ref.current], {
        textShadow: "0px 6px 28px rgba(0,0,0,1)",
        duration: 1.5,
        ease: "power2.inOut"
      }, pOffset + 1.8);

      // Ensure the timeline has resting space at the end of the scroll (consecration duration)
      tl.to(sectionRef.current, { duration: !isMobile ? 1.5 : 0.5 });


      // 3. CONSECRATION PHASE (Afterglow ambient independent of scroll)
      if (prefersReduced) return;

      const k = kinRef.current;

      // Sigil core breathing
      if (sigilCoreRef.current) {
        gsap.to(sigilCoreRef.current, {
          scale: 1.15, opacity: 0.9,
          duration: 3, ease: "sine.inOut",
          yoyo: true, repeat: -1
        });
      }

      // Keyword Highlights Shimmer Drift
      highlights.forEach((hi, idx) => {
        if (!hi) return;
        const bg = hi.querySelector('.kw-bg');
        gsap.to(bg, {
          backgroundPosition: "200% 50%",
          duration: 12 + (idx * 2),
          ease: "none",
          repeat: -1,
          delay: 4
        });
      });

      // ── WAKE UP PUNCTUATION & BASE GLYPHS ──
      // Transition key characters to a gentle gold state to give them life after quote arrives
      const targetGlyphs = [k.iDot1, k.iDot2, k.period, k.comma, k.sBase].filter(Boolean);
      gsap.to(targetGlyphs, {
        color: "#d4c19a", // Softer, more muted cream-gold blend
        textShadow: "0px 0px 8px rgba(205,178,116,0.2)",
        duration: 3,
        ease: "power2.inOut",
        delay: 1.5
      });

      // ── "S" Mirrored Echo Ghost ──
      if (k.sGhost) {
        const sTl = gsap.timeline({ repeat: -1, repeatDelay: 8, delay: 3 });
        sTl.fromTo(k.sGhost,
          { scale: 1, rotationY: 0, opacity: 0, filter: "blur(0px)" },
          { scale: 1.3, rotationY: 180, opacity: 0.25, filter: "blur(4px)", duration: 1.2, ease: "power2.out", color: "#d4c19a" }
        ).to(k.sGhost,
          { scale: 1.1, rotationY: 360, opacity: 0, filter: "blur(8px)", duration: 1.5, ease: "power2.in" }
        );
      }

      // ── "i" Exclamation Illusion (Micro-drop precision) ──
      if (k.iDot1 && k.iStem1) {
        const i1Tl = gsap.timeline({ repeat: -1, repeatDelay: 6, delay: 0.5 });
        i1Tl.to(k.iDot1, { yPercent: -10, scale: 1.05, duration: 2.5, ease: "sine.inOut" })
            .to(k.iDot1, { yPercent: 45, scaleY: 1.4, duration: 0.35, ease: "power4.in", filter: "brightness(1.5)", color: "#cdb274" })
            .to(k.iDot1, { yPercent: 50, scaleY: 0.6, duration: 0.15, ease: "power2.out", color: "#ffffff" })
            .to(k.iDot1, { yPercent: 0, scaleY: 1, scale: 1, duration: 1.5, ease: "elastic.out(1, 0.4)", filter: "brightness(1)", color: "#cdb274" });

        const stem1Tl = gsap.timeline({ repeat: -1, repeatDelay: 6, delay: 0.5 });
        stem1Tl.to(k.iStem1, { duration: 2.5, ease: "sine.inOut" })
               .to(k.iStem1, { scaleY: 0.95, duration: 0.35, ease: "power4.in" })
               .to(k.iStem1, { scaleY: 0.85, yPercent: 4, duration: 0.15, ease: "power2.out" })
               .to(k.iStem1, { scaleY: 1, yPercent: 0, duration: 1.5, ease: "elastic.out(1, 0.4)" });
      }

      if (k.iDot2 && k.iStem2) {
        const i2Tl = gsap.timeline({ repeat: -1, repeatDelay: 7, delay: 2.5 });
        i2Tl.to(k.iDot2, { yPercent: -8, rotation: -6, duration: 3, ease: "sine.inOut" })
            .to(k.iDot2, { yPercent: 45, rotation: 0, scaleY: 1.4, duration: 0.35, ease: "power4.in", filter: "brightness(1.5)", color: "#cdb274" })
            .to(k.iDot2, { yPercent: 50, scaleY: 0.6, duration: 0.15, ease: "power2.out", color: "#ffffff" })
            .to(k.iDot2, { yPercent: 0, scaleY: 1, rotation: 0, duration: 1.5, ease: "elastic.out(1, 0.4)", filter: "brightness(1)", color: "#cdb274" });
            
        const stem2Tl = gsap.timeline({ repeat: -1, repeatDelay: 7, delay: 2.5 });
        stem2Tl.to(k.iStem2, { duration: 3, ease: "sine.inOut" })
               .to(k.iStem2, { scaleY: 0.95, duration: 0.35, ease: "power4.in" })
               .to(k.iStem2, { scaleY: 0.85, yPercent: 4, duration: 0.15, ease: "power2.out" })
               .to(k.iStem2, { scaleY: 1, yPercent: 0, duration: 1.5, ease: "elastic.out(1, 0.4)" });
      }

      // ── Comma & Period Ambience ──
      if (k.comma) {
        gsap.to(k.comma, {
          rotation: 20, yPercent: 12, xPercent: -5,
          duration: 4, ease: "sine.inOut",
          yoyo: true, repeat: -1, delay: 1.2,
        });
      }

      if (k.period) {
        const pTl = gsap.timeline({ repeat: -1, repeatDelay: 4, delay: 2.0 });
        pTl.to(k.period, { scale: 1.15, opacity: 0.7, duration: 2, ease: "sine.inOut" })
           .to(k.period, { scale: 1.05, opacity: 1, color: "#d4c19a", duration: 0.8, ease: "power2.out" })
           .to(k.period, { textShadow: "0 0 12px rgba(205,178,116,0.3)", duration: 0.4, yoyo: true, repeat: 1 })
           .to(k.period, { scale: 1, opacity: 0.8, color: "inherit", duration: 2, ease: "sine.inOut" });
      }

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // ── HELPER COMPONENTS ──

  // Kinetic "i" as two independent layers (dot + stem) via clip-path
  const KineticI = ({ dotRef, stemRef }) => (
    <span className="inline-block relative" style={{ width: '0.28em', margin: '0 0.02em' }}>
      <span
        ref={dotRef}
        className="absolute inset-0 block origin-bottom will-change-transform z-20"
        style={{ clipPath: 'inset(0 0 68% 0)' }}
        aria-hidden="true"
      >i</span>
      <span
        ref={stemRef}
        className="inline-block origin-bottom will-change-transform relative z-10"
        style={{ clipPath: 'inset(32% 0 0 0)' }}
      >i</span>
    </span>
  );

  // Transient echoed "S" layer
  const KineticS = ({ baseRef, ghostRef }) => (
    <span className="relative inline-block">
      <span 
        ref={ghostRef} 
        className="absolute inset-0 origin-center select-none opacity-0 drop-shadow-[0_0_8px_rgba(205,178,116,0.6)] z-20" 
        aria-hidden="true"
      >S</span>
      <span ref={baseRef} className="relative z-10 inline-block transition-colors duration-1000">S</span>
    </span>
  );

  // Painted Background Ribbon for keywords
  const HighlightKeyword = ({ children, kwRef }) => (
    <span className="relative inline-block whitespace-nowrap px-1 md:px-2 -mx-1 md:-mx-2" ref={kwRef}>
      <span className="kw-bg absolute inset-0 bg-[#cdb274] rounded-sm opacity-0" 
            style={{ clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)' }} />
      <span className="kw-line absolute -bottom-[1.5px] left-0 right-0 h-[2px] bg-[#cdb274] opacity-0 origin-center" 
            style={{ transform: 'scaleX(0) translateY(2px)' }} />
      <span className="relative z-10 text-inherit">{children}</span>
    </span>
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#0d0c0a] text-silat-cream min-h-screen md:h-[260vh]"
      id="philosophy"
    >
      {/* STAGE: Sticky container that freezes perfectly in viewport while wrapper scrolls */}
      {/* Offset top by 88px to fit exactly under the fixed Navbar, adjusting height so it remains perfectly full-viewport-height minus the navbar space */}
      <div 
        ref={stageRef}
        className="relative w-full h-full min-h-screen md:h-[calc(100vh-88px)] md:sticky md:top-[88px] flex flex-col items-center justify-center overflow-hidden py-16 px-4 md:px-12 select-none"
      >
        
        {/* ── AMBIENT ENVIRONMENT ── */}
        {/* Subtle Vignette Overlay to force center focus */}
        <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(13,12,10,0.85)_80%,#0d0c0a_100%)]" />
        
        {/* Background Noise with low presence */}
        <div
          ref={noiseRef}
          className="absolute inset-0 opacity-[0.015] mix-blend-overlay pointer-events-none z-0"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
        />

        <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center justify-center">
          
          {/* ── PHASE 1: INVOCATION (SIGIL) ── */}
          {/* Tightened mb space and slightly scaled-down sigil to give breathing room beneath the Navbar offset */}
          <div className="relative flex flex-col items-center w-full max-w-xs md:max-w-sm mb-4 md:mb-5">
            {/* Radial light pool behind the sigil */}
            <div 
              ref={bgGlowRef}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-72 md:h-72 rounded-full pointer-events-none opacity-0 mix-blend-screen"
              style={{ background: 'radial-gradient(circle, rgba(205,178,116,0.08) 0%, rgba(205,178,116,0.02) 40%, transparent 70%)' }}
            />

            {/* Elaborate Geometric Sigil / Star / Compass (Slightly reduced in size for elegance and clearance) */}
            <svg
              width="100"
              height="100"
              viewBox="0 0 100 100"
              fill="none"
              className="text-silat-gold relative z-10 overflow-visible"
              style={{ filter: 'drop-shadow(0 0 16px rgba(205,178,116,0.3))' }}
            >
              <circle ref={sigilOuterRingRef} cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="0.5" strokeDasharray="264" strokeDashoffset="264" opacity="0" />
              <circle ref={sigilInnerRingRef} cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="1" strokeDasharray="202" strokeDashoffset="202" opacity="0" />
              <g ref={sigilSecondaryStarRef} style={{ transformOrigin: '50px 50px' }} opacity="0">
                <path d="M50 20L54 46L80 50L54 54L50 80L46 54L20 50L46 46Z" fill="currentColor" opacity="0.4" />
                <path d="M26 26L45 45M74 26L55 45M74 74L55 55M26 74L45 55" stroke="currentColor" strokeWidth="0.75" opacity="0.6" />
              </g>
              <g ref={sigilStarRef} style={{ transformOrigin: '50px 50px' }} opacity="0">
                <path d="M50 8L55 45L92 50L55 55L50 92L45 55L8 50L45 45Z" fill="currentColor" opacity="0.85" />
              </g>
              <g ref={sigilCoreRef} style={{ transformOrigin: '50px 50px' }} opacity="0">
                <circle cx="50" cy="50" r="6" fill="#0d0c0a" />
                <circle cx="50" cy="50" r="2.5" fill="currentColor" />
              </g>
            </svg>
            
            {/* Axis length minimized to connect directly without creating a void */}
            <div 
              ref={sigilAxisRef}
              className="w-[1px] h-8 md:h-10 bg-gradient-to-b from-silat-gold/80 via-silat-gold/25 to-transparent absolute top-[calc(50%+42px)] opacity-0"
            />
          </div>

          {/* ── PHASE 2 & 3: CONSTRUCTION & CONSECRATION (QUOTE) ── */}
          {/* Typographic hierarchy is unified in sizing, guided purely by subtle tracking, opacity, and delicate italics */}
          <div className="flex flex-col items-center w-full text-center font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[4rem] xl:text-[4.5rem] leading-[1.3] tracking-wide">

            {/* Phrase 1: "Silat bukan semata tentang melukai lawan," */}
            {/* Slightly lighter opacity (85%) and relaxed tracking to start quietly */}
            <div className="overflow-hidden px-4 pb-2 pt-4 mb-3 md:mb-5">
              <h2 ref={phrase1Ref} className="origin-bottom will-change-transform font-normal m-0 p-0 text-silat-cream/85 tracking-widest">
                <KineticS baseRef={el => kinRef.current.sBase = el} ghostRef={el => kinRef.current.sGhost = el} />
                <KineticI dotRef={el => kinRef.current.iDot1 = el} stemRef={el => kinRef.current.iStem1 = el} />lat bukan semata<br className="hidden md:block" />
                tentang <HighlightKeyword kwRef={el => kinRef.current.hi1 = el}>melukai</HighlightKeyword> lawan<span ref={el => kinRef.current.comma = el} className="inline-block origin-bottom transition-colors duration-1000">,</span>
              </h2>
            </div>

            {/* Phrase 2: "melainkan seni menaklukkan diri sendiri" */}
            {/* Standard baseline tracking, standard opacity (90%), subtle elegant italic emphasis */}
            <div className="px-4 py-2 relative z-10 w-full overflow-visible mb-3 md:mb-5">
              <h2 ref={phrase2Ref} className="origin-center will-change-transform font-normal m-0 p-0 text-silat-cream/90 tracking-wide">
                melainkan seni <HighlightKeyword kwRef={el => kinRef.current.hi2 = el}>menaklukkan</HighlightKeyword><br className="hidden md:block" />
                <HighlightKeyword kwRef={el => kinRef.current.hi3 = el}><span className="italic">diri sendir</span><span className="italic"><KineticI dotRef={el => kinRef.current.iDot2 = el} stemRef={el => kinRef.current.iStem2 = el} /></span></HighlightKeyword>
              </h2>
            </div>

            {/* Phrase 3: "sebelum menaklukkan dunia." */}
            {/* Highest opacity (100%), slightly tighter tracking for finality, text-shadow ground */}
            <div className="overflow-hidden px-4 pt-2 pb-6">
              <h2 ref={phrase3Ref} className="origin-top will-change-transform font-normal m-0 p-0 text-silat-cream/100 tracking-normal text-shadow-sm">
                sebelum menaklukkan <HighlightKeyword kwRef={el => kinRef.current.hi4 = el}>dunia</HighlightKeyword><span ref={el => kinRef.current.period = el} className="inline-block origin-center transition-colors duration-1000">.</span>
              </h2>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
