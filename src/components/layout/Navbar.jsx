import { useState, useEffect, useCallback } from "react";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, BookOpen } from "lucide-react";
import { NAVIGATION, CTA_LINK } from "../../data/initialData";
import { cn } from "../../lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  // Sync basic navbar blur scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll(); 
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Intersection Observer for tracking Active Section during scroll
  useEffect(() => {
    const sections = NAVIGATION.map(item => item.path.substring(1)); // Extract IDs without '#'
    
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the most visible section (highest intersection ratio)
        let maxRatio = 0;
        let activeId = null;
        
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            activeId = entry.target.id;
          }
        });

        if (activeId) {
          setActiveSection(`#${activeId}`);
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -40% 0px", // Trigger slightly offset to feel natural when scrolling
        threshold: [0, 0.25, 0.5, 0.75, 1], // Multiple thresholds check
      }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const toggleMenu = useCallback(() => setIsOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  const handleSmoothScroll = (e, path) => {
    e.preventDefault();
    closeMenu();

    const targetId = path.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      window.history.pushState(null, "", path);
      // Custom offset scrolling
      const offset = 80; // approximate navbar height offset
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(path);
    }
  };

  // For SPA, navbar is always visible, but transitions slightly based on scroll state
  const navbarSolid = scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[0.16,1,0.3,1]",
        navbarSolid
          ? "bg-[#090806]/95 backdrop-blur-xl border-b border-silat-copper/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)] py-4"
          : "bg-transparent bg-gradient-to-b from-[#050403]/90 via-[#050403]/40 to-transparent py-6"
      )}
    >
      <nav className="max-w-[85rem] mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand */}
        <a href="#home" onClick={(e) => handleSmoothScroll(e, '#home')} className="flex items-center gap-3 group relative z-20 hover:opacity-80 transition-opacity duration-300">
          <BookOpen
            strokeWidth={1.5}
            className={cn(
              "w-8 h-8 transition-colors duration-700",
              (navbarSolid || isOpen)
                ? "text-silat-gold group-hover:text-silat-copper"
                : "text-silat-cream group-hover:text-silat-gold"
            )}
          />
          <span 
            className={cn(
              "font-heading text-[1.65rem] tracking-wide mt-1 transition-colors duration-700",
              (navbarSolid || isOpen) ? "text-silat-cream" : "text-silat-cream drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
            )}
          >
            Silat Klasik
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {NAVIGATION.map((item) => {
              const isActive = activeSection === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleSmoothScroll(e, item.path)}
                  className={cn(
                    "relative text-[0.7rem] tracking-[0.16em] font-medium uppercase transition-colors duration-500 py-2",
                    isActive
                      ? "text-silat-gold"
                      : "text-silat-cream/60 hover:text-silat-cream"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0.5 left-0 right-0 h-[1.5px] bg-silat-gold/80"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="w-px h-5 bg-silat-copper/20 transition-colors duration-700" />

          <a
            href={CTA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "px-7 py-2.5 text-[0.7rem] font-medium tracking-[0.18em] uppercase rounded-none border transition-all duration-500 ease-out flex items-center relative overflow-hidden group shadow-md",
              navbarSolid 
                ? "border-silat-copper/30 bg-[#0c0a08] text-silat-gold hover:border-silat-gold"
                : "border-silat-cream/20 bg-silat-charcoal/30 backdrop-blur-md text-silat-cream hover:border-silat-cream/50"
            )}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-silat-gold/10 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-[1s] ease-out skew-x-12" />
            <span className="relative z-10 transition-colors duration-300">Pesan Buku</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "lg:hidden p-2 rounded-full transition-all duration-500 backdrop-blur-md border relative z-20",
            (navbarSolid || isOpen)
              ? "text-silat-gold border-silat-copper/20 hover:bg-silat-gold/5" 
              : "text-silat-cream border-silat-cream/20 hover:bg-silat-cream/10"
          )}
          onClick={toggleMenu}
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
        >
          {isOpen ? <X strokeWidth={1.5} className="w-5 h-5" /> : <Menu strokeWidth={1.5} className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-0 left-0 right-0 lg:hidden bg-[#0a0806]/98 backdrop-blur-3xl border-b border-silat-copper/20 shadow-2xl overflow-hidden pt-24"
          >
            <div className="flex flex-col px-8 pb-12 gap-2 h-auto max-h-[85vh] overflow-y-auto">
              <div className="space-y-1">
                {NAVIGATION.map((item, idx) => {
                  const isActive = activeSection === item.path;
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 + 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <a
                        href={item.path}
                        onClick={(e) => handleSmoothScroll(e, item.path)}
                        className={cn(
                          "block py-3.5 text-[0.8rem] tracking-[0.2em] font-medium uppercase border-b border-silat-copper/10 transition-colors duration-300",
                          isActive
                            ? "text-silat-gold"
                            : "text-silat-cream/60 hover:text-silat-cream"
                        )}
                      >
                        {item.label}
                      </a>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mt-12"
              >
                <a
                  href={CTA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="flex justify-center items-center py-4 bg-[#0d0a08] text-silat-gold text-[0.75rem] font-medium tracking-[0.18em] uppercase transition-colors hover:bg-[#14100c] shadow-[inset_0_0_20px_rgba(212,175,55,0.05)] border border-silat-copper/30"
                >
                  Pesan via WhatsApp
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
