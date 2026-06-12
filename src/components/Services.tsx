import { useState } from "react";
import { 
  Laptop, Smartphone, Cpu, Megaphone, Search, Share2, Palette, Users2,
  Check, ArrowRight, Sparkles, AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ServiceItem {
  id: string;
  icon: any;
  title: string;
  category: "all" | "tech" | "ai" | "marketing" | "branding";
  shortDesc: string;
  bullets: string[];
  benefits: string[];
  priceEst: string;
}

export function Services() {
  const [filter, setFilter] = useState<"all" | "tech" | "ai" | "marketing" | "branding">("all");
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const services: ServiceItem[] = [
    {
      id: "web-dev",
      icon: Laptop,
      title: "Website Development",
      category: "tech",
      shortDesc: "High-performance websites and bespoke React layouts styled to maximize client credibility.",
      bullets: [
        "Business & Corporate Websites",
        "E-Commerce Stores (Shopify & Custom)",
        "Premium Landing Pages",
        "Creative Portfolio Webs",
        "Performance Website Redesigns"
      ],
      benefits: ["Lighthouse Performance Speed: 95+", "Mobile Responsive Layouts First", "Secure API Integrations"],
      priceEst: "₹24,999+"
    },
    {
      id: "mobile-dev",
      icon: Smartphone,
      title: "Mobile App Development",
      category: "tech",
      shortDesc: "Native and cross-platform mobile apps built to power your business workflow under custom store guidelines.",
      bullets: [
        "iOS Apps (Swift/Xcode)",
        "Android Apps (Kotlin)",
        "Cross-Platform Apps (Flutter/React Native)",
        "In-house Client Applications"
      ],
      benefits: ["App Store & Play Store Submissions", "Robust Offline-first Storage", "Dynamic Push Notifications Setup"],
      priceEst: "₹79,999+"
    },
    {
      id: "ai-solutions",
      icon: Cpu,
      title: "AI Solutions & Support",
      category: "ai",
      shortDesc: "Deploy smart AI agents and custom NLP layers to automate interactions and qualify traffic 24/7.",
      bullets: [
        "Smart AI Sales Chatbots",
        "AI Customer Support Integrations",
        "Intelligent Marketing Automations",
        "Automatic Lead Qualification Systems",
        "AI Business Support Assistants"
      ],
      benefits: ["24/7 Zero-delay Response Times", "WhatsApp & Web-widget Embeds", "Automated CRM Lead Routing Sync"],
      priceEst: "₹14,999+"
    },
    {
      id: "digital-marketing",
      icon: Megaphone,
      title: "Paid Digital Marketing",
      category: "marketing",
      shortDesc: "ROI-focused campaigns generating instant leads with direct Google, YouTube, and Meta ad systems.",
      bullets: [
        "Google & Search Paid Ads",
        "YouTube In-feed Ads campaigns",
        "Meta Ads (Facebook & Instagram)",
        "LinkedIn B2B Marketing",
        "Cross-platform pixel remarketing"
      ],
      benefits: ["Fully Transparent Daily Ad Spend", "Continuous Cost-per-Lead Optimization", "Weekly Dashboard Campaign Audit"],
      priceEst: "₹14,999/mo"
    },
    {
      id: "seo-services",
      icon: Search,
      title: "Organic SEO Services",
      category: "marketing",
      shortDesc: "Top-ranking search indexation targeting commercial local search phrases with strict page authority.",
      bullets: [
        "Hyperlocal Keyword Campaigns",
        "Technical & Speed SEO Fixes",
        "E-Commerce Catalog SEO Setup",
        "Content & Blog Optimization",
        "Google Business Profile Velocity"
      ],
      benefits: ["Page 1 Search Targets Pune/Mumbai", "Monthly Traffic Growth Logs", "Real Schema & Rich Snippets Integration"],
      priceEst: "₹9,999/mo"
    },
    {
      id: "social-media",
      icon: Share2,
      title: "Social Media Growth",
      category: "marketing",
      shortDesc: "Elevate your audience footprint and client engagement through daily reels strategy and community loops.",
      bullets: [
        "Daily Reels & Shorts Strategizing",
        "Organic Audience Footprint Expansion",
        "Aesthetic Graphic Post Templates",
        "Interactive Community Management"
      ],
      benefits: ["Consistent Brand Messaging Voice", "Higher Click-through Audits", "Viral Content Strategy Maps"],
      priceEst: "₹12,999/mo"
    },
    {
      id: "branding-services",
      icon: Palette,
      title: "Branding Services",
      category: "branding",
      shortDesc: "Pristine, luxury corporate logos, complete brand guidelines, and unique physical assets.",
      bullets: [
        "Custom SVG Layout Logos",
        "Aesthetic Corporate Typography Palettes",
        "Physical Box Packaging Design",
        "Print Ready Marketing Leaflets"
      ],
      benefits: ["High Resolution Handover Files", "Complete Style Manual Guideline", "Distinctive Market Footprint Design"],
      priceEst: "₹4,999+"
    },
    {
      id: "lead-gen",
      icon: Users2,
      title: "Lead Generation Funnels",
      category: "marketing",
      shortDesc: "Configure multi-step conversion funnels, robust email loops, and custom CRM automation.",
      bullets: [
        "Interactive Step Funnels",
        "High-conversion Landing Pages",
        "WhatsApp Broadcast Systems",
        "HubSpot / Zapier CRM Integrations"
      ],
      benefits: ["Lower Intake Drop-out Percentages", "Continuous Lead Nurturing sequences", "Direct Instant Form Slack Sync"],
      priceEst: "₹24,999+"
    }
  ];

  const filteredServices = filter === "all" 
    ? services 
    : services.filter(s => s.category === filter);

  return (
    <section id="services" className="py-20 sm:py-28 bg-brand-dark relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/40 via-brand-dark to-brand-dark pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-accent font-mono text-[10px] font-black uppercase tracking-[0.25em] bg-brand-accent/10 px-3.5 py-1.5 rounded-full border border-brand-accent/20 inline-block mb-4">
            OUR SPECIALIST SERVICES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[56px] font-black text-white uppercase tracking-tighter leading-[0.95] mb-4">
            Bespoke Growth <span className="bg-gradient-to-r from-brand-accent via-brand-purple to-brand-accent bg-clip-text text-transparent">Offerings</span>
          </h2>
          <p className="text-sm text-slate-400 font-sans">
            We operate at the intersection of stunning product build, continuous traffic indexation, and highly smart AI automations.
          </p>

          {/* Filter Categories Tab Bar */}
          <div className="flex flex-wrap justify-center gap-2 mt-10">
            {([
              { key: "all", name: "All Offerings" },
              { key: "tech", name: "Web & Mobile" },
              { key: "ai", name: "AI Automation" },
              { key: "marketing", name: "Ads & SEO" },
              { key: "branding", name: "Branding" }
            ] as const).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-4.5 py-2 text-[10px] font-black uppercase tracking-widest rounded-full transition cursor-pointer border ${
                  filter === tab.key
                    ? "bg-brand-accent text-brand-dark border-brand-accent shadow-lg shadow-brand-accent/20"
                    : "border-white/10 text-slate-400 bg-white/5 hover:border-white/25 hover:text-white"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((srv, index) => (
            <div 
              key={srv.id}
              className="glass-card hover:border-brand-purple/40 hover:-translate-y-1 transition-all duration-300 p-6 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-brand-purple/20 to-purple-850/15 border border-brand-purple/30 flex items-center justify-center text-brand-accent mb-6 shadow shadow-brand-purple/10">
                  <srv.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-black text-white uppercase tracking-tight mb-3">
                  {srv.title}
                </h3>
                <p className="text-xs text-white/60 leading-relaxed mb-6 font-sans">
                  {srv.shortDesc}
                </p>
                
                {/* Lists of subservice elements */}
                <ul className="space-y-2 mb-6">
                  {srv.bullets.slice(0, 3).map((bullet, bidx) => (
                    <li key={bidx} className="flex items-start gap-1.5 text-[11px] text-white/55">
                      <span className="text-brand-purple font-bold">▪</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                  {srv.bullets.length > 3 && (
                    <li className="text-[10px] text-brand-accent/80 font-mono">
                      + {srv.bullets.length - 3} more specialties
                    </li>
                  )}
                </ul>
              </div>

              {/* Price level and check CTA button */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between mt-auto">
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-white/40 font-mono">ESTIMATION</span>
                  <span className="text-xs font-bold font-mono text-white flex items-center gap-1">
                    {srv.priceEst} <span className="text-[10px] text-white/40">{srv.id.endsWith("-dev") || srv.id === "branding" || srv.id === "ai-solutions" || srv.id === "lead-gen" ? "Base" : ""}</span>
                  </span>
                </div>
                <button
                  onClick={() => {
                    setSelectedService(srv);
                    // Also focus and scroll slightly to allow read more
                  }}
                  className="flex items-center gap-1 text-[11px] font-bold text-brand-accent hover:text-white transition cursor-pointer"
                >
                  Details <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Deep-dive Interactive Modal details overlay */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop cover overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm cursor-pointer"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              className="relative w-full max-w-xl glass-card rounded-2xl border border-white/10 p-6 sm:p-8 shadow-2xl z-20 overflow-hidden glow-box-purple"
            >
              <div className="absolute top-0 right-0 p-4">
                <button 
                  onClick={() => setSelectedService(null)}
                  className="text-white/40 hover:text-white p-1 rounded-full cursor-pointer text-sm"
                >
                  ✕ Close
                </button>
              </div>

              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-purple/20 border border-brand-purple/30 flex items-center justify-center text-brand-accent">
                  {selectedService && <selectedService.icon className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white font-display">
                    {selectedService.title}
                  </h3>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-brand-accent">
                    {selectedService.category} SPECIALTY
                  </span>
                </div>
              </div>

              <p className="text-sm text-white/70 font-sans mb-6 leading-relaxed">
                {selectedService.shortDesc}
              </p>

              {/* Complete lists of subservices inside modal */}
              <div className="mb-6">
                <h4 className="text-xs uppercase font-mono tracking-widest text-white/50 mb-3 font-bold">
                  Core Specialties Covered:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedService.bullets.map((el, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-white/95 font-sans">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-accent"></div>
                      <span>{el}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits highlight card */}
              <div className="mb-8 bg-brand-purple/10 border border-brand-purple/20 p-4 rounded-xl">
                <h4 className="text-xs uppercase font-mono tracking-widest text-brand-accent font-bold mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> High-conversions & ROI Benefits
                </h4>
                <div className="space-y-1.5">
                  {selectedService.benefits.map((b, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-white/80">
                      <Check className="w-4 h-4 text-green-400 shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div>
                  <span className="block text-[10px] text-white/40 font-mono">ESTIMATED PRICE</span>
                  <span className="text-lg font-bold font-mono text-white text-brand-accent">{selectedService.priceEst}</span>
                </div>
                <button
                  onClick={() => {
                    setSelectedService(null);
                    // Scroll to booking and prefill interest if needed
                    const bookingSec = document.getElementById("booking");
                    if (bookingSec) bookingSec.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-purple to-purple-600 hover:from-purple-600 hover:to-indigo-500 text-white font-bold text-xs"
                >
                  Book Strategy Inquiry
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
