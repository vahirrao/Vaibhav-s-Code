import { useState, useEffect } from "react";
import { Menu, X, Rocket, Terminal, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  onOpenAdmin: () => void;
}

export function Header({ onOpenAdmin }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToId = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navLinks = [
    { name: "Home", id: "hero" },
    { name: "Services", id: "services" },
    { name: "Why Us", id: "why-choose-us" },
    { name: "Industries", id: "industries" },
    { name: "Portfolio", id: "portfolio" },
    { name: "Audit", id: "audit-tool" },
    { name: "Pricing", id: "pricing" },
    { name: "Blog", id: "blog" },
    { name: "Contact", id: "contact" }
  ];

  return (
    <header 
      id="main-header"
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled 
          ? "bg-brand-dark/90 backdrop-blur-md border-b border-white/10 py-3 shadow-lg" 
          : "bg-brand-dark py-5 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo and Title */}
        <div 
          onClick={() => scrollToId("hero")} 
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-9 h-9 bg-gradient-to-br from-brand-accent to-brand-purple rounded-lg flex items-center justify-center shadow-lg transition duration-300 group-hover:scale-105">
            <Rocket className="w-4.5 h-4.5 text-white animate-pulse" />
          </div>
          <div>
            <span className="text-xl font-black tracking-tighter uppercase text-white">
              GrowthPilot<span className="text-brand-accent">AI</span>
            </span>
            <span className="block text-[8px] text-brand-accent/70 tracking-[0.25em] uppercase font-mono font-bold leading-none mt-0.5">
              Next-Gen Growth
            </span>
          </div>
        </div>

        {/* Desktop Navigation Link Loop */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToId(link.id)}
              className="text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-brand-accent transition-colors duration-200 cursor-pointer relative py-1"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Navigation Action Buttons Group */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Hidden Gated Portal Portal for monitoring Leads */}
          <button
            onClick={onOpenAdmin}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 hover:border-brand-accent/50 text-white/50 hover:text-brand-accent transition duration-200 text-[10px] font-bold uppercase tracking-wider font-mono cursor-pointer"
            title="Open Live database entries console"
          >
            <Terminal className="w-3.5 h-3.5" /> Portal
          </button>

          <button
            onClick={() => scrollToId("booking")}
            className="px-6 py-2.5 bg-brand-accent hover:bg-brand-purple text-brand-dark hover:text-white font-black rounded-full transition-all duration-300 text-xs uppercase tracking-wider shadow-lg shadow-brand-accent/15 cursor-pointer"
          >
            Book Free Consultation
          </button>
        </div>

        {/* Mobile Hamburger toggle button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenAdmin}
            className="flex items-center justify-center w-8 h-8 rounded-lg border border-white/15 text-white/70 hover:text-brand-accent hover:border-brand-accent/50 cursor-pointer"
            aria-label="Portal Panel"
          >
            <Terminal className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white hover:text-brand-accent p-2 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-white/10 bg-brand-dark/95 backdrop-blur-md"
          >
            <div className="px-4 pt-4 pb-6 space-y-3 flex flex-col">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToId(link.id)}
                  className="text-xs font-black uppercase tracking-widest text-white/90 hover:text-brand-accent py-2.5 text-left border-b border-white/5 cursor-pointer"
                >
                  {link.name}
                </button>
              ))}

              <div className="pt-4 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenAdmin();
                  }}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-[10px] font-bold uppercase tracking-wider font-mono cursor-pointer"
                >
                  <Terminal className="w-4 h-4" /> Open Lead Portal
                </button>

                <button
                  onClick={() => scrollToId("booking")}
                  className="px-6 py-3 bg-brand-accent text-brand-dark hover:bg-brand-purple hover:text-white font-black rounded-full text-xs uppercase tracking-wider shadow-lg transition duration-300 cursor-pointer text-center"
                >
                  Book Free Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
