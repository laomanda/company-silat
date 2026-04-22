import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRevealOnView } from "../../hooks/useRevealOnView";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
};

// Extracted Plate Layer Component for clean architecture
const LayerPlate = ({ layerId, activeLayer, imageSrc, title, subtitle, physics }) => {
  const isActive = activeLayer === layerId;

  return (
    <motion.div 
      className="absolute inset-0 bg-[#0a0907] border border-silat-gold/20 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden"
      animate={physics(layerId)}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Background Image Layer */}
      <motion.img 
        src={imageSrc} 
        alt={title} 
        className="absolute inset-0 w-full h-full object-cover"
        animate={{
          scale: isActive ? 1.02 : 1.15,
          opacity: isActive ? 0.75 : 0.25,
          filter: isActive ? 'grayscale(20%) sepia(10%) contrast(1.1)' : 'grayscale(80%) sepia(30%)'
        }}
        transition={{ duration: 2.5, ease: "easeOut" }}
      />
      
      {/* Ritual Vignette & Overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#0a0907_130%)] mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0907] via-transparent to-transparent opacity-95" />
      
      {/* Structural Golden Inner Boundaries */}
      <div className="absolute inset-4 border border-silat-gold/10 pointer-events-none" />
      <motion.div 
        className="absolute inset-6 border border-silat-gold/5 scale-[0.98]"
        animate={{ opacity: isActive ? 1 : 0.2, scale: isActive ? 1 : 0.96 }}
        transition={{ duration: 1.5 }}
      />

      {/* Decorative Marks & Axial Ritual Lines */}
      <motion.div 
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-5 bg-silat-gold/50" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-5 bg-silat-gold/50" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-[1px] bg-silat-gold/50" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-[1px] bg-silat-gold/50" />
        
        {/* Subtle glowing center diamond when active */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-silat-gold/20 rotate-45 blur-md" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#cdb274] rotate-45 shadow-[0_0_15px_rgba(205,178,116,0.8)]" />
      </motion.div>

      {/* Title & Caption */}
      <div className="absolute bottom-8 left-0 w-full text-center px-4">
        <motion.h3 
          className="font-heading text-silat-gold/90 text-[10px] md:text-xs tracking-[0.4em] uppercase mb-1.5 drop-shadow-md"
          animate={{ y: isActive ? 0 : 10, opacity: isActive ? 1 : 0 }}
          transition={{ duration: 1, delay: 0.1 }}
        >
          {title}
        </motion.h3>
        <motion.p 
          className="font-serif italic text-silat-cream/40 text-[10px]"
          animate={{ y: isActive ? 0 : 10, opacity: isActive ? 1 : 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          &mdash; {subtitle} &mdash;
        </motion.p>
      </div>

    </motion.div>
  );
};

export default function InnerDimensionSection() {
  const { ref, inView } = useRevealOnView({ threshold: 0.2 });
  const sectionRef = useRef(null);
  
  // Ritual Passage State
  // 3: Outer Boundary (Laku Prihatin), 2: Middle Flow (Olah Napas), 1: Deep Core (Tenaga Dalam)
  const [activeLayer, setActiveLayer] = useState(3);

  // Subtle ambient parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yAmbient = useTransform(scrollYProgress, [0, 1], [30, -30]);

  // Spatial physics interpolator for the manuscripts
  const getPlatePhysics = (plateIndex) => {
    const distance = plateIndex - activeLayer; 
    
    // distance == 0 => In Focus
    // distance > 0 => Deeper in the space
    // distance < 0 => Peeled away towards the camera

    let z = 0, opacity = 1, filter = "blur(0px)", x = 0, y = 0, scale = 1;

    if (distance === 0) {
      z = 0; opacity = 1; filter = "blur(0px)"; x = 0; y = 0; scale = 1;
    } else if (distance === 1) { // 1 layer deeper
      z = -100; opacity = 0.4; filter = "blur(3px)"; x = 20; y = -10; scale = 0.95;
    } else if (distance === 2) { // 2 layers deeper
      z = -200; opacity = 0.15; filter = "blur(10px)"; x = 40; y = -20; scale = 0.9;
    } else if (distance === -1) { // peeled away 1 layer
      z = 100; opacity = 0.1; filter = "blur(8px)"; x = -80; y = 30; scale = 1.05;
    } else if (distance === -2) { // peeled away 2 layers
      z = 200; opacity = 0; filter = "blur(16px)"; x = -160; y = 60; scale = 1.1;
    }

    return { z, opacity, filter, x, y, scale };
  };

  const pillars = [
    { id: 3, label: 'Laku Prihatin', subtitle: 'Batas Asketik', desc: 'Penempaan spiritual mengunci ego. Ekspedisi sunyi menuju kendali diri.' },
    { id: 2, label: 'Olah Napas', subtitle: 'Aliran Kehidupan', desc: 'Penyelarasan ritmik antara tubuh dan elemen semesta melalui pernapasan murni.' },
    { id: 1, label: 'Tenaga Dalam', subtitle: 'Pusat Kekuatan', desc: 'Ekstraksi energi absolut dari fokal kebatinan rahasia seorang pendekar.' }
  ];

  return (
    <section 
      ref={sectionRef} 
      className="py-24 md:py-32 lg:py-40 bg-[#0a0907] text-silat-cream relative overflow-hidden flex items-center min-h-[110vh]" 
      id="inner-dimension"
    >
      {/* Deep environmental glow that responds to descent depth */}
      <motion.div 
        animate={{ 
          opacity: activeLayer === 1 ? 0.08 : activeLayer === 2 ? 0.04 : 0.02,
          scale: activeLayer === 1 ? 1.2 : 1
        }}
        transition={{ duration: 2, ease: "anticipate" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(205,178,116,1)_0%,transparent_60%)] rounded-full pointer-events-none mix-blend-screen" 
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          
          {/* ── LEFT: DESCENT NARRATIVE ── */}
          <motion.div 
            ref={ref}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="lg:col-span-5 space-y-12 lg:space-y-16 order-2 lg:order-1"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="w-6 h-[1px] bg-silat-gold/40"></span>
                <span className="font-heading uppercase tracking-[0.25em] text-[10px] text-silat-gold/70">
                  Ritual Passage
                </span>
              </div>
              
              <h2 className="font-heading text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[4rem] text-silat-cream leading-[1.1] tracking-wide">
                Dimensi<br />
                <span className="italic font-light text-[#cdb274] opacity-90">Kebatinan</span>
              </h2>
              
              <p className="text-base lg:text-lg text-silat-cream/70 font-light leading-relaxed max-w-sm">
                Kesaktian murni tidak menempel pada kulit. Tundukkan kepala dan turunilah gerbang manuskrip batin ini selapis demi selapis.
              </p>
            </div>

            {/* Ritual Descent Depth Gauge */}
            <div className="flex flex-col gap-8 lg:gap-10 relative pl-8">
              {/* Depth Timeline Track */}
              <div className="absolute top-2 bottom-6 left-[3px] w-[1px] bg-silat-gold/10" />
              
              {/* Active Golden Thread */}
              <motion.div 
                className="absolute left-[3px] w-[2px] bg-gradient-to-b from-silat-gold to-silat-gold/20 origin-top shadow-[0_0_8px_rgba(205,178,116,0.6)]"
                animate={{
                  top: activeLayer === 3 ? '2%' : activeLayer === 2 ? '42%' : '85%',
                  height: '15%'
                }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              />

              {pillars.map((pillar, idx) => (
                <div 
                  key={pillar.id}
                  className="group flex flex-col gap-2 cursor-pointer relative"
                  onMouseEnter={() => setActiveLayer(pillar.id)}
                  onClick={() => setActiveLayer(pillar.id)}
                >
                  {/* Anchor Node */}
                  <div className="absolute -left-[31px] top-1.5 w-1.5 h-1.5 rounded-full border border-silat-gold/30 bg-[#0a0907] transition-all duration-700"
                    style={{
                      borderColor: activeLayer === pillar.id ? '#cdb274' : 'rgba(205,178,116,0.2)',
                      background: activeLayer === pillar.id ? '#cdb274' : '#0a0907',
                      boxShadow: activeLayer === pillar.id ? '0 0 10px rgba(205,178,116,0.8)' : 'none'
                    }}
                  />

                  <h4 className={`flex items-baseline gap-3 text-sm md:text-base font-heading tracking-widest uppercase transition-colors duration-700 ${activeLayer === pillar.id ? 'text-silat-gold' : 'text-silat-cream/40 group-hover:text-silat-cream/70'}`}>
                    <span className={`text-[10px] tracking-wider transition-opacity duration-700 ${activeLayer === pillar.id ? 'opacity-80' : 'opacity-30'}`}>
                      0{idx + 1}
                    </span> 
                    {pillar.label}
                  </h4>
                  
                  <motion.div 
                    initial={false}
                    animate={{ 
                      height: activeLayer === pillar.id ? 'auto' : '0px',
                      opacity: activeLayer === pillar.id ? 1 : 0.3
                    }}
                    className="overflow-hidden"
                  >
                    <p className="text-xs lg:text-sm text-silat-cream/60 font-light leading-relaxed max-w-[280px] pt-1">
                      <span className="block italic text-silat-gold/60 mb-1 font-serif text-[11px]">&mdash; {pillar.subtitle}</span>
                      {pillar.desc}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: THE RITUAL MANUSCRIPT IMAGE PORTALS ── */}
          <motion.div 
            style={{ y: yAmbient }}
            className="lg:col-span-7 w-full flex items-center justify-center order-1 lg:order-2 perspective-[1600px] h-[450px] lg:h-[550px]"
          >
            {/* 3D Spatial Container */}
            <motion.div 
              className="relative w-full max-w-[340px] md:max-w-[380px] aspect-[4/5] "
              style={{ transformStyle: 'preserve-3d', rotateX: 15, rotateY: -20 }}
              animate={{ rotateY: -15 + (activeLayer * 2) }}
              transition={{ duration: 2.5, ease: "easeOut" }}
            >

              {/* Plate 1 (Tenaga Dalam) -> id 1 -> /images/no-tiga.webp */}
              <LayerPlate 
                layerId={1} 
                activeLayer={activeLayer} 
                imageSrc="/images/no-tiga.webp" 
                title="Tenaga Dalam" 
                subtitle="Pusat Pendar Kehidupan"
                physics={getPlatePhysics}
              />

              {/* Plate 2 (Olah Napas) -> id 2 -> /images/no-dua.webp */}
              <LayerPlate 
                layerId={2} 
                activeLayer={activeLayer} 
                imageSrc="/images/no-dua.webp" 
                title="Olah Napas" 
                subtitle="Aliran Kosmis Manusia"
                physics={getPlatePhysics}
              />

              {/* Plate 3 (Laku Prihatin) -> id 3 -> /images/no-satu.webp */}
              <LayerPlate 
                layerId={3} 
                activeLayer={activeLayer} 
                imageSrc="/images/no-satu.webp" 
                title="Laku Prihatin" 
                subtitle="Benteng Kesunyian Ego"
                physics={getPlatePhysics}
              />

            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
