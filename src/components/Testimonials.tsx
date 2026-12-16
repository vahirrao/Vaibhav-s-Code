import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  stars: number;
  metric: string;
  initials: string;
}

export function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const list: Testimonial[] = [
    {
      quote: "We are so glad to have business with GrowthPilot, they helped us save a lot by implementing digital tracking for our Trolies.",
      name: "Operations & Supply Chain",
      role: "Enterprise Partner",
      company: "Mahindra and Mahindra",
      stars: 5,
      metric: "Digital Trolley Tracking",
      initials: "MM"
    },
    {
      quote: "Our organic search indexing exploded. Before partnering with GrowthPilot AI, we ranked page 3 for local dental searches. In under 90 days, we hold 3 primary slots inside Pune maps.",
      name: "Dr. Vinay Joshi",
      role: "Lead Orthodontist",
      company: "Joshi Dental Care, Pune",
      stars: 5,
      metric: "Rank #1 Maps Spot Pune",
      initials: "VJ"
    },
    {
      quote: "The automated lead form qualification system saves our sales specialists up to 15 hours a week. We immediately see prospect marketing budgets and phone verifications. Highly recommended.",
      name: "Sonia Rao",
      role: "Marketing Director",
      company: "Vertex Coaching, Bangalore",
      stars: 5,
      metric: "420+ student registrations",
      initials: "SR"
    },
    {
      quote: "Absolute transparency. Their monthly dashboard gives instant view of real Google Ads spends. Rebuilding our Shopify e-commerce speed reduced direct checkout abandonment massively.",
      name: "Karan Johar",
      role: "Co-Founder",
      company: "SoleMatters Footwear, Mumbai",
      stars: 5,
      metric: "+320% Revenue growth",
      initials: "KJ"
    }
  ];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % list.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + list.length) % list.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-slate-950 border-t border-white/5 relative">
      <div className="absolute inset-0 bg-radial-gradient(circle_at_center,_var(--tw-gradient-stops)) from-brand-purple/10 via-slate-950 to-brand-dark pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        
        {/* Section title */}
        <div className="mb-12">
          <span className="text-brand-accent font-mono text-[10px] font-black uppercase tracking-[0.25em] bg-brand-accent/10 px-3.5 py-1.5 rounded-full border border-brand-accent/20 inline-block mb-4">
            CLIENT SATISFACTION MATCHES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[56px] font-black text-white uppercase tracking-tighter leading-[0.95] mb-4">
            Loved By <span className="bg-gradient-to-r from-brand-accent via-brand-purple to-brand-accent bg-clip-text text-transparent">Growing Brands</span>
          </h2>
        </div>

        {/* Carousel slide container wrapper */}
        <div className="relative glass-card rounded-3xl border border-white/10 p-6 sm:p-12 shadow-2xl min-h-[300px] flex flex-col justify-between glow-box-purple overflow-hidden">
          <Quote className="absolute right-6 bottom-6 w-20 h-20 text-white/5 pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Star Rating */}
              <div className="flex justify-center gap-1">
                {[...Array(list[activeIdx].stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Quote text block */}
              <p className="text-base sm:text-lg italic text-white/90 leading-relaxed font-sans max-w-2xl mx-auto">
                "{list[activeIdx].quote}"
              </p>

              {/* Author bio details */}
              <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-center gap-4">
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-purple/35 text-white flex items-center justify-center font-bold tracking-wider font-display shrink-0 border border-brand-purple/50">
                    {list[activeIdx].initials}
                  </div>
                  <div className="text-left">
                    <span className="block text-sm font-bold text-white leading-none mb-1">{list[activeIdx].name}</span>
                    <span className="text-xs text-white/55 font-mono leading-none">{list[activeIdx].role}, {list[activeIdx].company}</span>
                  </div>
                </div>

                <div className="hidden sm:block border-l border-white/10 h-6 shrink-0" />

                {/* KPI metrics marker */}
                <span className="bg-brand-accent/10 border border-brand-accent/25 text-brand-accent text-xs font-mono py-1 px-3.5 rounded-full font-bold">
                  ⚡ Recorded: {list[activeIdx].metric}
                </span>

              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav arrows buttons left / right */}
          <div className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-white/5 relative z-10">
            <button 
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 text-white/70 hover:text-white flex items-center justify-center transition cursor-pointer"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-1.5 font-mono text-[10px] text-white/40">
              {list.map((_, i) => (
                <span 
                  key={i} 
                  className={`w-2 h-2 rounded-full ${i === activeIdx ? "bg-brand-accent" : "bg-white/10"}`}
                />
              ))}
            </div>
            <button 
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 text-white/70 hover:text-white flex items-center justify-center transition cursor-pointer"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
