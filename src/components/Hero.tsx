import React, { useState, useEffect } from "react";
import { ArrowRight, Play, CheckCircle, TrendingUp, Calendar, Zap, Sparkles, Users, Award, Shield } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Hero() {
  const [activeTab, setActiveTab] = useState<"traffic" | "leads" | "seo" | "revenue">("traffic");
  const [counters, setCounters] = useState({
    vistors: 14238,
    leads: 842,
    impressions: 1254302,
    revenue: 412500
  });

  // Continuous gentle state updates for animated dashboard logs
  useEffect(() => {
    const interval = setInterval(() => {
      setCounters(prev => ({
        vistors: prev.vistors + Math.floor(Math.random() * 3) + 1,
        leads: Math.random() > 0.82 ? prev.leads + 1 : prev.leads,
        impressions: prev.impressions + Math.floor(Math.random() * 12) + 2,
        revenue: Math.random() > 0.95 ? prev.revenue + 500 : prev.revenue
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const rotatingHeaders = [
    "Website Development",
    "AI Automation",
    "Lead Generation",
    "Marketing Growth",
    "Revenue Analytics"
  ];

  const [rotatorIdx, setRotatorIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotatorIdx(prev => (prev + 1) % rotatingHeaders.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative bg-brand-dark overflow-hidden pt-12 pb-20 sm:pb-28">
      {/* Dynamic ambient grid background styling */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-brand-dark to-brand-dark pointer-events-none" />
      
      {/* Decorative floating blurred spots */}
      <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-brand-purple/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 rounded-full bg-brand-accent/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Promotion Area */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block py-1.5 px-3.5 border border-brand-accent/30 rounded-full bg-brand-accent/10 text-brand-accent text-[10px] font-black uppercase tracking-[0.2em] w-fit mx-auto lg:mx-0 mb-6"
            >
              <span className="flex items-center gap-1.5 font-mono">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
                </span>
                🤖 AI-Powered Agency Pilot Active
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[72px] font-black tracking-tighter text-white uppercase leading-[0.9] mb-6"
            >
              GROW YOUR BUSINESS WITH <span className="bg-gradient-to-r from-brand-accent via-brand-purple to-brand-accent bg-clip-text text-transparent">AI MARKETING</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto lg:mx-0 font-sans leading-relaxed mb-8"
            >
              We build websites, mobile apps, and growth systems that help businesses dominate their market and multiply revenue through intelligent automation.
            </motion.p>

            {/* Rotator services feedback */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-10">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold">Expertise Areas:</span>
              <div className="h-7 items-center overflow-hidden inline-flex relative min-w-[200px] justify-center lg:justify-start">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatorIdx}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-[11px] font-black uppercase tracking-wider rounded-lg bg-brand-purple/20 border border-brand-purple/30 text-brand-accent py-0.5 px-3 whitespace-nowrap"
                  >
                    🚀 {rotatingHeaders[rotatorIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Hero CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => scrollToId("booking")}
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-950 font-black rounded-xl hover:scale-105 transition-transform cursor-pointer text-sm uppercase tracking-wider shadow-lg"
              >
                Get Started Now
              </button>
              
              <button
                onClick={() => scrollToId("portfolio")}
                className="w-full sm:w-auto px-8 py-4 border border-white/20 hover:bg-white/5 font-black text-white rounded-xl transition-all cursor-pointer text-sm uppercase tracking-wider"
              >
                View Case Studies
              </button>
            </motion.div>

            {/* Micro badges tags */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mt-10 text-slate-500 text-[10px] tracking-widest uppercase font-mono font-bold">
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-brand-accent" /> Pune & Mumbai Core</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-brand-accent" /> Bengaluru Presence</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-brand-accent" /> India Coverage</span>
            </div>
          </div>

          {/* Right Premium Animated Dashboard Showcase */}
          <div className="lg:col-span-5 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-card rounded-2xl border border-white/10 shadow-2xl p-4 sm:p-6 w-full glow-box-purple"
            >
              {/* Dashboard header panel */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
                    <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
                  </div>
                  <span className="text-white/60 font-mono text-[10px] uppercase ml-1 tracking-wider">
                    GROWTH ENGINE CONTROLLER // PILOT_V1
                  </span>
                </div>
                <span className="bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold animate-pulse">
                  SYSTEM_LIVE
                </span>
              </div>

              {/* Sub tabs inside dashboard mockup */}
              <div className="grid grid-cols-4 gap-1 mb-4 text-center">
                {(["traffic", "leads", "seo", "revenue"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-1.5 text-[11px] font-semibold rounded-lg font-mono tracking-tight cursor-pointer uppercase transition ${
                      activeTab === tab
                        ? "bg-brand-purple/30 border border-brand-purple/50 text-white shadow"
                        : "text-white/50 hover:text-white hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Dynamic stats view renders */}
              <div className="min-h-[160px] flex flex-col justify-between">
                {activeTab === "traffic" && (
                  <div>
                    <div className="flex justify-between items-baseline mb-2">
                      <div>
                        <p className="text-xs text-white/50">Active Monthly Visitors</p>
                        <h4 className="text-2xl font-bold font-mono text-white mt-0.5">
                          {counterFormatter(counters.vistors)}
                        </h4>
                      </div>
                      <span className="text-xs text-green-400 font-bold bg-green-400/10 px-1.5 py-0.5 rounded flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> +320%
                      </span>
                    </div>

                    {/* SVG traffic simulation chart */}
                    <div className="relative h-28 w-full mt-4">
                      <svg viewBox="0 0 100 35" className="w-full h-full text-brand-accent">
                        <defs>
                          <linearGradient id="traffic-grad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {/* Area */}
                        <path
                          d="M0,35 L0,28 Q15,18 25,24 Q38,32 50,22 Q65,10 78,14 T100,2 L100,35 Z"
                          fill="url(#traffic-grad)"
                        />
                        {/* Line */}
                        <path
                          d="M0,28 Q15,18 25,24 Q38,32 50,22 Q65,10 78,14 T100,2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="animate-pulse"
                        />
                      </svg>
                      <div className="absolute bottom-1 right-2 flex items-center gap-2 font-mono text-[9px] text-white/40">
                        <span>Lighthouse Score: 98/100</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "leads" && (
                  <div>
                    <div className="flex justify-between items-baseline mb-2">
                      <div>
                        <p className="text-xs text-white/50">SQL High-Priority Leads</p>
                        <h4 className="text-2xl font-semibold font-mono text-white mt-0.5">
                          {counters.leads} <span className="text-xs text-white/40">entries</span>
                        </h4>
                      </div>
                      <span className="text-xs text-brand-accent font-mono">Conversion: 14.8%</span>
                    </div>

                    <div className="space-y-3 mt-4">
                      <div>
                        <div className="flex justify-between text-[10px] text-white/60 mb-1 font-mono">
                          <span>Lead Capture Goal Progress</span>
                          <span>92%</span>
                        </div>
                        <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-brand-purple to-brand-accent h-full w-[92%]" />
                        </div>
                      </div>

                      {/* Small visual items table */}
                      <div className="bg-brand-dark/50 rounded-lg p-2 text-left font-mono text-[9px] text-white/70 space-y-1 divide-y divide-white/5">
                        <div className="flex justify-between pb-1">
                          <span className="text-green-400">● Lead Qualified</span>
                          <span>Mumbai Gym - ₹49,999</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-green-400">● Audit Generated</span>
                          <span>Pune Dental Clinic - Score 84</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "seo" && (
                  <div>
                    <p className="text-xs text-white/50 mb-1">Indexed Keyword Position Velocity</p>
                    <h4 className="text-2xl font-bold font-mono text-white flex items-center gap-2 mb-3">
                      #1 rankings <span className="text-brand-accent text-sm font-semibold">+18 keywords</span>
                    </h4>
                    
                    <div className="grid grid-cols-2 gap-2 text-left font-mono text-[9px] text-white/70">
                      <div className="bg-brand-dark/50 p-2 rounded border border-white/5 flex flex-col justify-between">
                        <span className="text-white/40 text-[8px]">DIGITAL AGENCY PUNE</span>
                        <div className="flex justify-between mt-1 items-baseline">
                          <span className="text-sm font-bold text-brand-accent">Rank #1</span>
                          <span className="text-green-400">▲ 4 spots</span>
                        </div>
                      </div>
                      <div className="bg-brand-dark/50 p-2 rounded border border-white/5 flex flex-col justify-between">
                        <span className="text-white/40 text-[8px]">AI AUTOCLIENT INDIA</span>
                        <div className="flex justify-between mt-1 items-baseline">
                          <span className="text-sm font-bold text-brand-accent">Rank #2</span>
                          <span className="text-green-400">▲ 9 spots</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "revenue" && (
                  <div>
                    <div className="flex justify-between items-baseline mb-2">
                      <div>
                        <p className="text-xs text-white/50">Client Ad Revenue Scale</p>
                        <h4 className="text-2xl font-bold font-mono text-green-400 mt-0.5">
                          ₹{counterFormatter(counters.revenue)}
                        </h4>
                      </div>
                      <span className="text-xs text-brand-accent font-mono bg-brand-accent/5 border border-brand-accent/10 px-2 py-0.5 rounded">
                        ROI: 5.4X
                      </span>
                    </div>

                    <div className="relative h-20 w-full mt-4 flex items-end">
                      <div className="w-full flex justify-between gap-1 items-end h-full">
                        {[40, 24, 55, 38, 70, 64, 88, 95].map((val, i) => (
                          <div 
                            key={i} 
                            style={{ height: `${val}%` }} 
                            className="bg-gradient-to-t from-brand-purple to-brand-accent w-full rounded-sm"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom active logging band inside dashboard */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-white/40 font-mono">
                <span>IMPRESSIONS: {counters.impressions.toLocaleString()}</span>
                <span>RETENTION: 95.4%</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

// Micro Helper to format big numbers cleanly
function counterFormatter(val: number) {
  if (val >= 1000000) {
    return (val / 1000000).toFixed(2) + "M";
  }
  if (val >= 1000) {
    return (val / 1000).toFixed(1) + "K";
  }
  return val.toString();
}
