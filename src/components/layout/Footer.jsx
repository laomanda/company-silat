import { NAVIGATION, CTA_LINK } from "../../data/initialData";
import { BookOpen } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSmoothScroll = (e, path) => {
    e.preventDefault();
    const targetId = path.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      window.history.pushState(null, "", path);
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="relative bg-[#050302] text-silat-cream overflow-hidden border-t border-silat-copper/10" id="epilogue">
      {/* Subtle Noise Texture for Editorial Feel */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.035] mix-blend-overlay pointer-events-none" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 pt-32 pb-16 relative z-10">
        
        {/* Main Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-20 gap-x-12 lg:gap-x-16 border-b border-silat-copper/15 pb-20">

          {/* 1. Brand Epilogue Block (Left) */}
          <div className="lg:col-span-4 flex flex-col">
            <a href="#home" onClick={(e) => handleSmoothScroll(e, "#home")} className="flex flex-col gap-6 w-fit group mb-8">
              <BookOpen 
                strokeWidth={1} 
                className="w-10 h-10 text-silat-gold transition-colors duration-700 group-hover:text-silat-copper" 
              />
              <span className="font-heading text-4xl lg:text-5xl text-silat-cream tracking-wide drop-shadow-sm group-hover:text-silat-gold transition-colors duration-700">
                Silat Klasik
              </span>
            </a>
            <p className="text-silat-cream/60 leading-[1.8] font-light text-sm tracking-wide max-w-sm mb-12">
              Bukan sekadar lembaran sejarah, melainkan monumen pengetahuan yang dihidupkan kembali ke dalam wujud fisik untuk diwariskan melintasi zaman.
            </p>
            <div className="flex flex-col gap-1.5 border-l border-silat-copper/30 pl-4">
              <span className="text-[10px] uppercase tracking-[0.2em] text-silat-copper/70 font-medium">Buku Silat Nusantara</span>
              <span className="text-[10px] tracking-[0.1em] text-silat-cream/40">Entitas Cetak Terbatas</span>
            </div>
          </div>

          {/* 2. Index Exploration (Middle) */}
          <div className="lg:col-span-3 lg:col-start-6 flex flex-col">
            <h4 className="font-heading text-lg lg:text-xl text-silat-cream/90 mb-10 tracking-wider flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-silat-gold rounded-full shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
              Indeks Penelusuran
            </h4>
            <ul className="space-y-5">
              {NAVIGATION.map((item) => (
                <li key={item.path}>
                  <a 
                    href={item.path} 
                    onClick={(e) => handleSmoothScroll(e, item.path)}
                    className="group flex flex-col gap-1.5 w-fit"
                  >
                    <span className="text-sm font-light tracking-wide text-silat-cream/50 group-hover:text-silat-cream transition-colors duration-500">
                      {item.label}
                    </span>
                    <span className="h-[1px] w-0 bg-silat-copper/50 group-hover:w-full transition-all duration-500" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Access / Reservation Panel (Right) */}
          <div className="lg:col-span-4 flex flex-col">
            <h4 className="font-heading text-lg lg:text-xl text-silat-cream/90 mb-10 tracking-wider flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-silat-copper rounded-full shadow-[0_0_8px_rgba(184,115,51,0.8)]" />
              Akses Eksklusif
            </h4>
            <p className="text-silat-cream/50 text-xs leading-[1.8] tracking-wide mb-10 max-w-sm">
              Literatur ini tidak diedarkan secara bebas. Semua proses akuisisi direkam secara privat untuk menjaga standar sirkulasi.
            </p>
            <a 
              href={CTA_LINK} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center gap-6 p-5 sm:p-6 border border-silat-copper/20 hover:border-silat-gold/40 bg-[#080503] transition-colors duration-500 overflow-hidden relative shadow-lg"
            >
              {/* Refined Sweeping light on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-silat-gold/5 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] skew-x-12" />
              
              <div className="flex flex-col relative z-10 gap-1.5">
                <span className="text-[10px] md:text-[11px] tracking-[0.2em] font-medium text-silat-gold uppercase">
                  Saluran WhatsApp
                </span>
                <span className="text-[9px] md:text-[10px] tracking-[0.1em] text-silat-cream/40 max-w-[180px] leading-tight">
                  Tersambung langsung dengan tim kurator
                </span>
              </div>
              <div className="ml-auto relative z-10 flex items-center justify-center w-8 h-8 rounded-full border border-silat-copper/30 group-hover:border-silat-gold transition-colors duration-500 shrink-0">
                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-silat-copper group-hover:text-silat-gold transform group-hover:translate-x-[1px] transition-all duration-500" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                 </svg>
              </div>
            </a>
          </div>

        </div>

        {/* 4. Closing Ledger / Bottom Bar */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] md:text-[10px] tracking-[0.25em] text-silat-cream/30 uppercase font-light">
          <p>Tahun Cetakan: {currentYear}</p>
          <div className="flex gap-4 md:gap-6 items-center flex-wrap justify-center">
            <span>Indonesia</span>
            <span className="text-silat-copper/30">•</span>
            <span>Estetika Nusantara</span>
            <span className="text-silat-copper/30 hidden md:inline">•</span>
            <span className="hidden md:inline">Edisi Literatur Privat</span>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
