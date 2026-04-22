import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Mendaftarkan plugin GSAP
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ==========================================
// MOCK DATA (Dipindahkan ke sini agar file mandiri)
// ==========================================
const LABELS = [
  "Fondasi & Akar",
  "Karakteristik & Aliran",
  "Mekanika Pertarungan",
  "Kepanjangan Tangan",
  "Tataran Filosofis"
];

const COMPASS_NARASI = [
  {
    phase: "Fase Pertama",
    headline: "Membaca Akar",
    insight: "Menelusuri jejak persilatan dari prasasti kuno, tradisi lisan, dan catatan kolonial yang membentuk fondasi seni bela diri Nusantara.",
    keyword: "Sejarah & Genealogi"
  },
  {
    phase: "Fase Kedua",
    headline: "Memetakan Ragam",
    insight: "Memahami konstelasi aliran dari Minangkabau hingga Madura — masing-masing dengan filosofi, kuda-kuda, dan identitas gerak yang unik.",
    keyword: "Tipologi & Distribusi"
  },
  {
    phase: "Fase Ketiga",
    headline: "Membedah Gerak",
    insight: "Mengurai anatomi teknik dari prinsip biomekanik dasar hingga aplikasi pertarungan nyata yang membedakan silat dari seni bela diri lain.",
    keyword: "Teknik & Biomekanik"
  },
  {
    phase: "Fase Keempat",
    headline: "Merentang Senjata",
    insight: "Dari keris hingga karambit — setiap senjata pusaka bukan sekadar alat tempur, melainkan perpanjangan filosofi sang pesilat.",
    keyword: "Persenjataan Tradisi"
  },
  {
    phase: "Fase Kelima",
    headline: "Menyelam Batin",
    insight: "Memasuki dimensi terdalam silat: tenaga dalam, laku prihatin, dan falsafah spiritual yang menjadikan pendekar lebih dari sekadar petarung.",
    keyword: "Spiritual & Kebatinan"
  }
];

const CHAPTER_LIST = [
  { id: "c1", title: "Bab I: Lahirnya Pendekar", desc: "Bagaimana lanskap geografis dan sosial-politik Nusantara memaksa lahirnya sistem pertahanan diri yang terstruktur." },
  { id: "c2", title: "Bab II: Geometri Langkah", desc: "Analisis komparatif pola langkah segitiga, segi empat, dan lingkaran dalam berbagai perguruan silat." },
  { id: "c3", title: "Bab III: Anatomi Serangan", desc: "Dari pukulan bandul hingga sapuan bawah, membedah mekanika tubuh untuk menghasilkan daya hancur maksimal." },
  { id: "c4", title: "Bab IV: Logam Bernyawa", desc: "Evolusi persenjataan dari alat pertanian agraris menjadi bilah-bilah mematikan dengan nilai pamor dan estetika." },
  { id: "c5", title: "Bab V: Kosmologi Rasa", desc: "Eksplorasi hubungan antara pernapasan, meditasi gerak, dan penyelarasan makrokosmos dalam tubuh pesilat." }
];

// ==========================================
// KODE KOMPONEN UTAMA
// ==========================================
export default function ChapterMapSection() {
  const sectionRef = useRef(null);
  const trackContainerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Deteksi viewport mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Setup GSAP untuk Scroll Animasi Premium
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Animasi Garis Track (Scrubbing / sinkron dengan scroll)
      if (trackContainerRef.current) {
        gsap.to(".journey-track-progress", {
          scaleY: 1,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: trackContainerRef.current,
            start: "top 50%",     // Mulai menggambar saat container di tengah layar
            end: "bottom 50%",    // Selesai saat container bawah mencapai tengah layar
            scrub: 0.5,           // Halus saat di-scroll bolak balik
          }
        });
      }

      // 2. Scroll-driven deteksi Chapter Aktif (untuk mengubah konten sebelah kiri)
      const chapters = gsap.utils.toArray(".chapter-stop");
      chapters.forEach((item, i) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActiveIndex(i),
          onEnterBack: () => setActiveIndex(i),
        });

        // Efek Parallax halus pada Angka Besar di belakang tiap bab
        gsap.to(item.querySelector(".chapter-bg-number"), {
          y: 40,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentNarasi = COMPASS_NARASI[activeIndex] || COMPASS_NARASI[0];

  return (
    <section
      ref={sectionRef}
      // Menggunakan background paper/cream dengan noise tipis (via CSS/Tailwind)
      // PERBAIKAN KRUSIAL: overflow-hidden dihapus (diganti overflow-clip) karena 'overflow-hidden' 
      // secara paksa membunuh kapabilitas 'position: sticky' pada CSS native.
      className="relative py-24 md:py-32 bg-[#F6F4F0] text-[#1D1B1A] overflow-clip selection:bg-[#B34A20] selection:text-white font-sans"
    >
      {/* Ornamen Latar Belakang (Subtle Grain/Grid effect mockup) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#1D1B1A 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      {/* Container utama (Flexbox) harus punya ruang scroll untuk anak-anaknya. */}
      <div className="max-w-[85rem] mx-auto px-6 md:px-12 w-full flex flex-col lg:flex-row items-start gap-16 lg:gap-20 relative z-10">
        
        {/* ==================================================== */}
        {/* L E F T : Editorial Plaque (Dark Mode Contrast)      */}
        {/* ==================================================== */}
        {/* PERBAIKAN: self-start memastikan elemen flex tidak stretch sama panjang dengan trek kanan, 
            sehingga punya "ruang" untuk merayap (sticky) ke bawah. */}
        <div className="lg:w-[35%] lg:sticky lg:top-32 relative z-30 self-start">
            
            {/* Box Editorial dengan kontras tajam (Anti-template) */}
            <div className="bg-[#1D1B1A] text-[#F6F4F0] p-8 lg:p-10 xl:p-12 shadow-2xl relative overflow-hidden flex flex-col min-h-0 lg:min-h-[38rem]">
              {/* Dekorasi Sudut */}
              <div className="absolute top-0 left-0 w-8 h-[2px] bg-[#B34A20]" />
              <div className="absolute top-0 left-0 w-[2px] h-8 bg-[#B34A20]" />

              {/* ========================================================= */}
              {/* LAPISAN STATIS — Anchors yang selalu menetap di desktop & mobile */}
              {/* ========================================================= */}
              <div className="space-y-6 relative z-10 shrink-0">
                {/* Eyebrow */}
                <div className="flex items-center gap-4 opacity-80 mb-6">
                  <span className="w-8 h-[1px] bg-[#B34A20]" />
                  <span className="uppercase tracking-[0.3em] text-[0.65rem] font-semibold text-[#B34A20]">
                    Peta Isi Buku
                  </span>
                </div>
                
                {/* Heading Utama & Intro Selalu Tampil Memberi Massa */}
                <div className="space-y-4">
                  <h2 className="font-serif text-3xl lg:text-[2.1rem] text-[#F6F4F0] leading-[1.1] tracking-tight drop-shadow-sm pb-1">
                    Jejak Rekam <br className="hidden lg:block" />
                    <span className="italic text-[#B34A20]">Anatomi Buku.</span>
                  </h2>
                  <p className="text-[#F6F4F0]/60 text-sm lg:text-[0.95rem] leading-[1.7] font-light md:pr-4">
                    Lima lanskap studi yang merangkai perjalanan dari akar sejarah silat hingga dimensi kebatinan para pewaris Nusantara.
                  </p>
                </div>
              </div>

              {/* Garis Pemisah Halus di Desktop */}
              <div className="hidden lg:block w-full h-[1px] bg-[#F6F4F0]/10 mt-8 mb-6 relative z-10 shrink-0" />

              {/* ========================================================= */}
              {/* LAPISAN DINAMIS — Mengikuti activeIndex, crossfade mulus */}
              {/* ========================================================= */}
              {!isMobile && (
                <div className="relative min-h-[14rem] lg:min-h-[16rem] w-full z-10 my-auto">
                  <AnimatePresence>
                    <motion.div
                      key={activeIndex}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      // mode="wait" dibuang. exit diletakkan absolute agar elemen baru langsung menindih letak asal
                      exit={{ opacity: 0, y: -15, position: "absolute", left: 0, top: 0, right: 0 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-4"
                    >
                      {/* Nomor Besar Abstrak (Berpindah Halus) */}
                      <span className="font-serif text-[6rem] text-[#F6F4F0]/[0.03] leading-none block absolute -top-12 -right-4 pointer-events-none select-none">
                        0{activeIndex + 1}
                      </span>

                      {/* Phase Label — Spesial bab 5 */}
                      <div className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 bg-[#B34A20] rotate-45" />
                        <span className="text-[0.65rem] uppercase tracking-[0.2em] text-[#B34A20] font-bold">
                          {activeIndex === 4 ? "Fase Penutup" : currentNarasi.phase}
                        </span>
                      </div>

                      {/* Dynamic Headline */}
                      <h3 className="font-serif text-[1.5rem] lg:text-[1.65rem] text-[#F6F4F0] leading-[1.2] tracking-tight relative z-10">
                        {currentNarasi.headline}
                      </h3>
                      
                      {/* Insight text */}
                      <p className="text-[#F6F4F0]/70 text-[0.85rem] lg:text-[0.9rem] leading-[1.8] font-light md:pr-6">
                        {currentNarasi.insight}
                      </p>

                      {/* Keyword Tag (Special Treatment untuk Bab Terakhir - Puncak) */}
                      <div className="pt-4 flex">
                        {activeIndex === 4 ? (
                          <div className="flex flex-col gap-1.5">
                            <span className="text-[0.6rem] uppercase tracking-[0.25em] text-[#F6F4F0]/40 font-medium">
                              Destinasi Akhir
                            </span>
                            <span className="text-[0.75rem] uppercase tracking-[0.15em] text-[#B34A20] font-bold border-b border-[#B34A20]/40 pb-1 inline-block">
                              {currentNarasi.keyword}
                            </span>
                          </div>
                        ) : (
                          <span className="text-[0.6rem] uppercase tracking-[0.15em] text-[#F6F4F0]/70 font-medium px-4 py-2 border border-[#F6F4F0]/10 bg-[#F6F4F0]/[0.02]">
                            {currentNarasi.keyword}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              {/* Progress Bar Editorial Bottom (Tarik margin statis) */}
              <div className="hidden lg:flex items-center gap-3 mt-auto pt-8 border-t border-[#F6F4F0]/5 relative z-10 shrink-0 w-full">
                <span className="text-xs text-[#F6F4F0]/40 font-serif tabular-nums">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 flex gap-1 h-[2px]">
                  {CHAPTER_LIST.map((_, i) => (
                    <div 
                      key={i}
                      className={`h-full transition-all duration-700 ease-in-out ${
                        i <= activeIndex ? "bg-[#B34A20]" : "bg-[#F6F4F0]/10"
                      }`}
                      style={{ width: i === activeIndex ? "40%" : "15%" }}
                    />
                  ))}
                </div>
                <span className="text-xs text-[#F6F4F0]/40 font-serif tabular-nums">
                  {String(CHAPTER_LIST.length).padStart(2, "0")}
                </span>
              </div>
            </div>
        </div>

        {/* ==================================================== */}
        {/* R I G H T : Vertical Journey Map                     */}
        {/* ==================================================== */}
        <div className="lg:w-[65%] relative" ref={trackContainerRef}>
          
          {/* Garis Track Dasar (Pudar) */}
          <div className="absolute left-[20px] lg:left-[40px] top-8 bottom-12 w-[1px] bg-[#1D1B1A]/10 z-0" />
          
          {/* Garis Track Progres (Diisi oleh GSAP) */}
          <div className="journey-track-progress absolute left-[20px] lg:left-[40px] top-8 bottom-12 w-[2px] bg-[#B34A20] z-0 scale-y-0 origin-top" />

          <div className="flex flex-col relative z-10 w-full pt-4">
            {CHAPTER_LIST.map((chapter, i) => {
              const rawTitle = chapter.title;
              const titleSplit = rawTitle.split(":");
              const babStr = titleSplit[0];
              const cleanTitle = titleSplit[1]?.trim() || rawTitle;
              const isActive = i === activeIndex;

              return (
                <div 
                  key={chapter.id} 
                  className="chapter-stop relative pl-16 lg:pl-28 pb-24 lg:pb-36 group last:pb-8"
                >
                  {/* Titik / Node Interseksi */}
                  <div className={`absolute left-[15px] lg:left-[35px] top-[10px] w-[12px] h-[12px] rotate-45 transition-all duration-700 z-20 flex items-center justify-center
                    ${isActive ? "bg-[#B34A20] shadow-[0_0_15px_rgba(179,74,32,0.4)]" : "bg-[#F6F4F0] border border-[#1D1B1A]/30"}
                  `}>
                    <div className={`w-[4px] h-[4px] bg-[#F6F4F0] transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                  </div>

                  {/* Angka Latar Parallax Besar */}
                  <div className="chapter-bg-number hidden lg:block absolute left-24 top-[-20px] text-[8rem] font-serif text-[#1D1B1A]/[0.03] pointer-events-none select-none z-0">
                    {String(i + 1).padStart(2, '0')}
                  </div>

                  {/* Modul Konten Utama */}
                  <div className={`relative z-10 transition-all duration-700 ${
                    isActive ? "opacity-100 lg:translate-x-4" : "opacity-40 lg:translate-x-0 group-hover:opacity-70"
                  }`}>
                    
                    {/* Header Kecil di Atas Judul */}
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-4">
                      <span className="font-serif text-sm italic text-[#B34A20]">
                        {babStr}
                      </span>
                      <span className="hidden md:block w-4 h-[1px] bg-[#1D1B1A]/20" />
                      <span className="text-[0.65rem] uppercase tracking-[0.2em] font-bold text-[#1D1B1A]/60">
                        {LABELS[i]}
                      </span>
                    </div>

                    {/* Judul Bab */}
                    <h3 className={`font-serif text-3xl lg:text-5xl mb-6 leading-[1.1] transition-colors duration-500 ${
                      isActive ? "text-[#1D1B1A]" : "text-[#1D1B1A]"
                    }`}>
                      {cleanTitle}
                    </h3>
                    
                    {/* Deskripsi */}
                    <p className="text-[#1D1B1A]/70 leading-[1.8] font-light text-[0.95rem] lg:text-[1.05rem] max-w-xl">
                      {chapter.desc}
                    </p>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}