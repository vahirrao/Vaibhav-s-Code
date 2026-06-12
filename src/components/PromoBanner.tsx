import { useState, useEffect } from "react";
import { Sparkles, X, ArrowRight } from "lucide-react";

export function PromoBanner() {
  const [isVisible, setIsVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState("14:59");

  useEffect(() => {
    let minutes = 14;
    let seconds = 59;
    
    const interval = setInterval(() => {
      if (seconds > 0) {
        seconds--;
      } else {
        if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else {
          // Reset
          minutes = 14;
          seconds = 59;
        }
      }
      const mStr = minutes < 10 ? `0${minutes}` : `${minutes}`;
      const sStr = seconds < 10 ? `0${seconds}` : `${seconds}`;
      setTimeLeft(`${mStr}:${sStr}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <div id="promo-banner" className="bg-gradient-to-r from-brand-dark via-brand-purple to-slate-900 text-white py-2 px-4 relative z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs sm:text-sm font-medium gap-2">
        <div className="flex items-center gap-2 text-center md:text-left">
          <span className="bg-brand-accent text-brand-dark text-[10px] uppercase font-bold py-0.5 px-2 rounded-full flex items-center gap-1">
            <Sparkles className="w-3 h-3 animate-pulse" /> Offer
          </span>
          <span>
            🚀 Get a **Free AI Marketing Audit** Worth <span className="line-through">₹4,999</span> completely free.
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded text-brand-accent font-mono text-[11px] font-bold">
            ⏱️ Spot Expires in: {timeLeft}
          </div>
          <button 
            onClick={() => {
              const auditSec = document.getElementById("audit-tool");
              if (auditSec) auditSec.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-1 text-brand-accent hover:text-white transition duration-200 cursor-pointer text-xs group"
          >
            Claim Audit Now <ArrowRight className="w-3.5 h-3.5 transition group-hover:translate-x-1" />
          </button>
          
          <button 
            onClick={() => setIsVisible(false)}
            className="text-white/60 hover:text-white p-1 rounded-full cursor-pointer ml-2"
            aria-label="Close Promo"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
