import { motion } from "framer-motion";
import { useRevealOnView } from "../../hooks/useRevealOnView";
import { fadeUp, staggerContainer } from "../../lib/motionVariants";

export default function HistoricalRootsSection() {
  const { ref, inView } = useRevealOnView();

  return (
    <section className="py-24 md:py-32 bg-silat-charcoal text-silat-cream relative overflow-hidden" id="historical-roots">
      {/* Background Ambience - Clean CSS approach */}
      <div className="absolute inset-0 bg-[#161412] pointer-events-none"></div>
      <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-silat-gold/10 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-16 items-center"
        >
          {/* Visual Layer (Left) */}
          <div className="lg:col-span-6 xl:col-span-5 w-full relative">
            <div className="relative w-full aspect-[4/5] sm:max-w-md mx-auto lg:max-w-none">
              {/* Offset Frame */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, x: -15, y: 15 },
                  visible: { opacity: 1, x: 0, y: 0, transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] } }
                }}
                className="absolute inset-6 md:inset-8 border border-silat-copper/20 translate-x-4 translate-y-4 rounded-sm"
              />
              
              {/* Main Archival Canvas */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.96 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] } }
                }}
                className="relative w-full h-full bg-[#1c1a18] border border-silat-gold/20 p-4 sm:p-6 flex flex-col items-center justify-center shadow-2xl overflow-hidden rounded-sm"
              >
                {/* Texture / Noise Overlay */}
                <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, #c5a059 1px, #c5a059 2px)', backgroundSize: '100% 24px' }}></div>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-silat-charcoal/80"></div>
                
                {/* Artifact Centerpiece Frame */}
                <div className="relative w-[95%] aspect-[3/4.2] border border-silat-gold/15 bg-[#161412] flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.6)] z-10 overflow-hidden group">
                    {/* Inner Header */}
                    <div className="w-full flex justify-between items-center border-b border-silat-gold/10 p-4 bg-[#1a1816]">
                        <div className="space-y-1">
                            <p className="text-[9px] text-silat-gold uppercase tracking-[0.2em] font-medium">Representasi Arsip</p>
                            <p className="text-[10px] text-silat-cream/40 font-serif italic">Kodifikasi: ARC/HIST-01</p>
                        </div>
                        <div className="text-[10px] text-silat-gold/30 font-mono tracking-tighter">VISUAL REFERENCE</div>
                    </div>

                    {/* Main Image Container */}
                    <div className="relative flex-1 bg-silat-charcoal overflow-hidden p-3">
                        <div className="absolute inset-0 bg-silat-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"></div>
                        <motion.div 
                          variants={{
                            hidden: { scale: 1.1, opacity: 0 },
                            visible: { scale: 1, opacity: 1, transition: { duration: 1.5, ease: "easeOut" } }
                          }}
                          className="w-full h-full relative border border-silat-gold/5"
                        >
                            <img 
                              src="/images/historic.webp" 
                              alt="Historical Silat Heritage" 
                              className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000 brightness-[0.8] group-hover:brightness-100"
                            />
                            {/* Vignette Overlay */}
                            <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.6)]"></div>
                        </motion.div>

                        {/* Floating Identification Box */}
                        <div className="absolute bottom-6 left-6 z-20 bg-silat-charcoal/90 backdrop-blur-md border border-silat-gold/20 p-2 sm:p-3 shadow-xl">
                            <div className="flex items-center gap-2 mb-1">
                                <div className="w-1.5 h-1.5 bg-silat-gold rounded-full"></div>
                                <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.2em] text-silat-gold uppercase">Tinjauan Visual</span>
                            </div>
                            <p className="text-[10px] sm:text-[11px] text-silat-cream/90 font-serif">Relief Bela Diri Nusantara</p>
                        </div>
                    </div>

                    {/* Footer / Captions */}
                    <div className="w-full p-4 border-t border-silat-gold/10 flex justify-between items-center bg-[#1a1816]">
                        <div className="flex gap-4">
                            <div className="space-y-0.5">
                                <p className="text-[8px] text-silat-gold/50 tracking-widest uppercase">Referensi</p>
                                <p className="text-[10px] text-silat-cream/60">Elemen Situs Budaya</p>
                            </div>
                        </div>
                        <div className="w-10 h-10 border border-silat-gold/10 flex items-center justify-center">
                            <div className="w-6 h-6 border-t border-l border-silat-gold/20"></div>
                        </div>
                    </div>

                    {/* Floating Annotation Corner */}
                    <motion.div 
                        variants={{
                          hidden: { opacity: 0, x: 20 },
                          visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.8 } }
                        }}
                        className="absolute -right-6 top-[20%] vertical-text tracking-[0.5em] text-[8px] text-silat-gold/30 font-mono hidden sm:block"
                        style={{ writingMode: 'vertical-rl' }}
                    >
                        HISTORICAL REFLECTION
                    </motion.div>
                </div>

                {/* Decorative corner brackets for main canvas */}
                <div className="absolute top-4 left-4 w-3 sm:w-4 h-3 sm:h-4 border-t border-l border-silat-gold/30"></div>
                <div className="absolute top-4 right-4 w-3 sm:w-4 h-3 sm:h-4 border-t border-r border-silat-gold/30"></div>
                <div className="absolute bottom-4 left-4 w-3 sm:w-4 h-3 sm:h-4 border-b border-l border-silat-gold/30"></div>
                <div className="absolute bottom-4 right-4 w-3 sm:w-4 h-3 sm:h-4 border-b border-r border-silat-gold/30"></div>
              </motion.div>
            </div>
          </div>

          {/* Narrative Layer (Right) */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-12 lg:pl-6 xl:pl-12">
            
            {/* Header Content */}
            <motion.div variants={fadeUp} className="space-y-6">
                {/* Eyebrow */}
                <div className="flex items-center gap-4">
                    <span className="w-10 h-[1px] bg-silat-gold/40"></span>
                    <span className="text-xs font-semibold tracking-[0.2em] text-silat-gold uppercase">Arsip & Manuskrip</span>
                </div>
                
                {/* Heading */}
                <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-silat-cream leading-[1.1]">
                    Menelusuri Akar <br/> 
                    <span className="text-silat-gold italic font-light">Sejarah Nusantara</span>
                </h2>
                
                {/* Lead Paragraph */}
                <p className="text-silat-cream/70 font-light leading-relaxed text-lg md:text-xl max-w-2xl">
                    Lebih dari sekadar seni pertarungan, pencak silat adalah jejak ketahanan peradaban yang tumbuh beriringan dengan pasang surut sejarah Nusantara. Buku ini berupaya merangkai kepingan jejak yang tersebar menjadi sebuah pembacaan sejarah yang lebih utuh dan bernilai.
                </p>
            </motion.div>

            {/* Historical Notes */}
            <div className="space-y-6 sm:space-y-8">
                {[
                    {
                        year: "Abad ke-8 M",
                        region: "Jawa Tengah & Timur",
                        title: "Jejak Epik di Relief Batu",
                        desc: "Sikap kuda-kuda dan teknik beladiri terekam abadi pada relief Candi Borobudur dan Prambanan, menjadi rujukan sosiologis penting di era keemasan Hindu-Buddha."
                    },
                    {
                        year: "Abad ke-14 M",
                        region: "Sumatera & Semenanjung",
                        title: "Akulturasi Pesisir & Syiar",
                        desc: "Jalur perdagangan maritim yang sibuk mempertemukan berbagai aliran pesisir. Silat kemudian berakulturasi menjadi sarana pendidikan mental dan spiritual penyebaran syiar."
                    },
                    {
                        year: "Abad ke-19 M",
                        region: "Seluruh Nusantara",
                        title: "Seni Perlawanan Kolonial",
                        desc: "Bertransformasi dari tradisi eksklusif keraton menjadi kekuatan kolektif rakyat. Gerak tari yang estetis seringkali menjadi kamuflase dari teknik mematikan untuk perlawanan bawah tanah."
                    }
                ].map((item, index) => (
                    <motion.div 
                        key={index}
                        variants={fadeUp}
                        className="relative pl-6 sm:pl-8 py-1 border-l border-silat-gold/10 hover:border-silat-gold/40 transition-colors duration-500 group"
                    >
                        {/* Custom Bullet Indicator */}
                        <div className="absolute top-[10px] -left-[4px] sm:-left-[5px] w-[7px] h-[7px] sm:w-[9px] sm:h-[9px] bg-[#161412] border-2 border-silat-gold/30 rounded-full group-hover:border-silat-gold group-hover:bg-silat-gold/20 transition-all duration-300"></div>
                        
                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                            <span className="text-xs font-semibold tracking-wider text-silat-gold">{item.year}</span>
                            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-silat-cream/10"></span>
                            <span className="text-[10px] tracking-[0.15em] text-silat-copper uppercase font-medium">{item.region}</span>
                        </div>
                        
                        {/* Note Title & Description */}
                        <h4 className="text-silat-cream text-lg md:text-xl font-heading mb-2">{item.title}</h4>
                        <p className="text-silat-cream/50 text-sm md:text-base font-light leading-relaxed max-w-2xl group-hover:text-silat-cream/70 transition-colors duration-300">
                            {item.desc}
                        </p>
                    </motion.div>
                ))}
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
