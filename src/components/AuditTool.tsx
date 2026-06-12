import React, { useState, useEffect } from "react";
import { 
  BarChart3, ShieldCheck, Cpu, ArrowRight, RefreshCw, 
  Search, Globe, Flame, CheckCircle2, AlertCircle, Play, Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AuditResponse } from "../types";

export function AuditTool() {
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [loadStep, setLoadStep] = useState(0);
  const [result, setResult] = useState<AuditResponse | null>(null);
  const [errorStr, setErrorStr] = useState<string | null>(null);

  const loadingSteps = [
    "Pinging domain headers for TTFB speed registers...",
    "Scanning local SEO citation footprint (Pune, Mumbai, Bangalore indexes)...",
    "Loading competitive keyword positioning indices...",
    "Consulting Gemini-3.5-Flash Growth model for custom automated roadmap..."
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      setLoadStep(0);
      interval = setInterval(() => {
        setLoadStep((prev) => {
          if (prev >= loadingSteps.length - 1) {
            return prev; // Stay on last step until complete
          }
          return prev + 1;
        });
      }, 2300);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !industry) {
      setErrorStr("Please provide both your Business Name and Industry.");
      return;
    }

    setLoading(true);
    setErrorStr(null);
    setResult(null);

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ businessName, industry, websiteUrl }),
      });

      if (!response.ok) {
        throw new Error("Unable to contact audit helper. Please try again.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setErrorStr(err.message || "An unexpected error occurred during analysis.");
    } finally {
      setLoading(false);
    }
  };

  const resetAudit = () => {
    setResult(null);
    setBusinessName("");
    setIndustry("");
    setWebsiteUrl("");
    setErrorStr(null);
  };

  return (
    <section id="audit-tool" className="py-20 sm:py-28 bg-slate-950 relative border-t border-white/5">
      <div className="absolute inset-0 bg-radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops)) from-brand-purple/15 via-slate-950 to-slate-950 opacity-90 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header Labels */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-accent font-mono text-[10px] font-black uppercase tracking-[0.25em] bg-brand-accent/10 px-3.5 py-1.5 rounded-full border border-brand-accent/20 inline-block mb-4">
            instant cognitive analysis
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[56px] font-black text-white uppercase tracking-tighter leading-[0.95] mb-4">
            Free AI Marketing <span className="bg-gradient-to-r from-brand-accent via-brand-purple to-brand-accent bg-clip-text text-transparent">Audit</span>
          </h2>
          <p className="text-sm text-slate-400 font-sans">
            Submit your core business parameters to let our custom server-side Gemini models construct structured scores and conversion opportunities immediately.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          
          <AnimatePresence mode="wait">
            
            {/* STAGE 1: Intake Parameter Form */}
            {!loading && !result && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="glass-card rounded-2xl border border-white/10 p-6 sm:p-10 shadow-2xl relative overflow-hidden"
              >
                {/* Visual badge top */}
                <div className="flex items-center gap-2 text-brand-accent mb-6 font-mono text-[10px] font-black uppercase tracking-widest">
                  <Flame className="w-4 h-4 text-brand-accent animate-pulse" />
                  <span>Free Analysis Pack worth ₹4,999 - Limited Time Remaining</span>
                </div>

                <form onSubmit={handleAuditSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label id="lbl-bizname" className="block text-[10px] font-black font-mono uppercase text-slate-500 mb-2 tracking-widest">
                        Business Name *
                      </label>
                      <input 
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g. Pune Orthodontic Clinic"
                        className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-brand-accent focus:bg-white/10 rounded-xl px-4 py-3.5 text-white text-sm outline-none transition"
                      />
                    </div>

                    <div>
                      <label id="lbl-industry" className="block text-[10px] font-black font-mono uppercase text-slate-500 mb-2 tracking-widest">
                        Industry / Niche / Category *
                      </label>
                      <input 
                        type="text"
                        required
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        placeholder="e.g. Healthcare, Dental, E-Commerce"
                        className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-brand-accent focus:bg-white/10 rounded-xl px-4 py-3.5 text-white text-sm outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label id="lbl-weburl" className="block text-[10px] font-black font-mono uppercase text-slate-500 mb-2 tracking-widest">
                      Website URL (Optional)
                    </label>
                    <input 
                      type="url"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      placeholder="e.g. https://mycliniconline.com"
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-brand-accent focus:bg-white/10 rounded-xl px-4 py-3.5 text-white text-sm outline-none transition"
                    />
                  </div>

                  {errorStr && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-2.5 text-rose-400 text-xs">
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>{errorStr}</span>
                    </div>
                  )}

                  <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-[11px] text-slate-500 font-mono flex items-center gap-1.5 leading-tight">
                      <Info className="w-3.5 h-3.5 text-slate-500" /> Our servers check site load times and competitive footprint values.
                    </span>

                    <button
                      type="submit"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-brand-accent text-slate-950 hover:text-slate-950 font-black rounded-xl duration-300 text-sm uppercase tracking-wider cursor-pointer shadow-lg"
                    >
                      Generate Free AI Audit
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* STAGE 2: Scanning & Loading State */}
            {loading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="glass-card rounded-2xl border border-white/10 p-10 shadow-2xl text-center min-h-[350px] flex flex-col justify-center items-center"
              >
                <div className="w-16 h-16 rounded-full bg-brand-purple/15 border border-brand-purple/35 flex items-center justify-center mb-6 animate-spin">
                  <RefreshCw className="w-7 h-7 text-brand-accent" />
                </div>

                <h3 className="text-xl font-bold tracking-tight text-white font-display mb-1">
                  Analyzing Your Digital Footprint
                </h3>
                <span className="text-[10px] uppercase font-mono tracking-widest text-brand-accent animate-pulse font-bold block mb-6">
                  PILOT PILING ENGINE ACTIVE
                </span>

                <div className="max-w-md bg-white/5 border border-white/5 rounded-xl p-4 font-mono text-xs text-white/70">
                  <AnimatePresence mode="wait">
                    <motion.p 
                      key={loadStep}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-brand-accent flex items-center justify-center gap-2"
                    >
                      ⚡ {loadingSteps[loadStep]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {/* STAGE 3: Audit Result Dashboard */}
            {result && !loading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-6"
              >
                <div className="glass-card rounded-2xl border border-white/10 p-6 sm:p-8 shadow-2xl glow-box-purple relative">
                  
                  {/* Results Header Panel */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-white/10 mb-6">
                    <div>
                      <span className="text-[11px] font-mono uppercase text-brand-accent font-bold">ANALYSIS HANDOVER LOG // {businessName.toUpperCase()}</span>
                      <h3 className="text-2xl font-extrabold text-white font-display mt-0.5">Your Digital Growth Audit Result</h3>
                    </div>
                    <button
                      onClick={resetAudit}
                      className="px-4 py-2 font-mono text-xs text-white/50 border border-white/10 hover:border-white/20 hover:text-white rounded-lg transition cursor-pointer"
                    >
                      ✕ Reset Parameters
                    </button>
                  </div>

                  {/* Score Circles Grid Mockup */}
                  <div className="grid grid-cols-3 gap-4 text-center mb-8">
                    
                    {/* Circle 1 */}
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col items-center">
                      <span className="block text-[10px] font-mono text-white/40 uppercase mb-2">Web Performance</span>
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
                        <svg className="absolute inset-0 w-full h-full -rotate-90">
                          <circle cx="50%" cy="50%" r="42%" className="stroke-white/10 fill-none" strokeWidth="6" />
                          <circle 
                            cx="50%" cy="50%" r="42%" 
                            className="stroke-brand-accent fill-none" 
                            strokeWidth="6" 
                            strokeDasharray="250"
                            strokeDashoffset={250 - (250 * result.websiteScore) / 100}
                          />
                        </svg>
                        <span className="font-mono text-lg sm:text-xl font-bold text-white relative z-10">{result.websiteScore}%</span>
                      </div>
                    </div>

                    {/* Circle 2 */}
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col items-center">
                      <span className="block text-[10px] font-mono text-white/40 uppercase mb-2">Search SEO Reach</span>
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
                        <svg className="absolute inset-0 w-full h-full -rotate-90">
                          <circle cx="50%" cy="50%" r="42%" className="stroke-white/10 fill-none" strokeWidth="6" />
                          <circle 
                            cx="50%" cy="50%" r="42%" 
                            className="stroke-brand-purple fill-none" 
                            strokeWidth="6" 
                            strokeDasharray="250"
                            strokeDashoffset={250 - (250 * result.seoScore) / 100}
                          />
                        </svg>
                        <span className="font-mono text-lg sm:text-xl font-bold text-white relative z-10">{result.seoScore}%</span>
                      </div>
                    </div>

                    {/* Circle 3 */}
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col items-center">
                      <span className="block text-[10px] font-mono text-white/40 uppercase mb-2">Conversion Funnel</span>
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
                        <svg className="absolute inset-0 w-full h-full -rotate-90">
                          <circle cx="50%" cy="50%" r="42%" className="stroke-white/10 fill-none" strokeWidth="6" />
                          <circle 
                            cx="50%" cy="50%" r="42%" 
                            className="stroke-emerald-400 fill-none" 
                            strokeWidth="6" 
                            strokeDasharray="250"
                            strokeDashoffset={250 - (250 * result.marketingScore) / 100}
                          />
                        </svg>
                        <span className="font-mono text-lg sm:text-xl font-bold text-white relative z-10">{result.marketingScore}%</span>
                      </div>
                    </div>

                  </div>

                  {/* Summary paragraph box */}
                  <div className="bg-brand-purple/10 border border-brand-purple/20 p-5 rounded-2xl mb-8">
                    <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-sans">
                      💡 **Audit Synopsis:** {result.summary}
                    </p>
                  </div>

                  {/* Bullet listings for Details */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-left">
                    
                    {/* Insights */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                        <Globe className="w-4 h-4 shrink-0" /> Competitor Pitfalls
                      </h4>
                      <ul className="space-y-2">
                        {result.competitorInsights.map((ci, i) => (
                          <li key={i} className="text-xs text-white/70 leading-relaxed font-sans flex items-start gap-1.5">
                            <span className="text-rose-400 font-bold shrink-0">▪</span>
                            <span>{ci}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Growth opportunities */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-accent flex items-center gap-1.5">
                        <BarChart3 className="w-4 h-4 shrink-0" /> Growth Tractions
                      </h4>
                      <ul className="space-y-2">
                        {result.growthOpportunities.map((go, i) => (
                          <li key={i} className="text-xs text-white/70 leading-relaxed font-sans flex items-start gap-1.5">
                            <span className="text-brand-accent font-bold shrink-0">▪</span>
                            <span>{go}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Smart recommendations */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                        <Cpu className="w-4 h-4 shrink-0" /> Automated AI Leverage
                      </h4>
                      <ul className="space-y-2">
                        {result.aiRecommendations.map((ar, i) => (
                          <li key={i} className="text-xs text-white/70 leading-relaxed font-sans flex items-start gap-1.5">
                            <span className="text-emerald-400 font-bold shrink-0">▪</span>
                            <span>{ar}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Summary action button */}
                  <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-[11px] text-white/40 font-mono leading-none">
                      📌 Roadmap reference model: GEMINI-3.5-FLASH // PILOT_V1
                    </span>

                    <button
                      onClick={() => {
                        const bsc = document.getElementById("booking");
                        if (bsc) bsc.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-purple to-purple-600 hover:from-purple-600 hover:to-indigo-500 text-white font-bold text-xs shadow cursor-pointer transition"
                    >
                      Book Free consultation to Implement Roadmap <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
