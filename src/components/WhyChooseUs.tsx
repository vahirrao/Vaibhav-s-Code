import { Check, X, ShieldCheck, Zap, AlertTriangle, Coins, BarChart3, Users } from "lucide-react";
import { motion } from "motion/react";

export function WhyChooseUs() {
  const comparisonItems = [
    {
      metric: "Delivery Speed",
      traditional: "4 to 8 Weeks",
      pilot: "7 to 14 Days",
      pilotHighlight: "Using optimized code scaffolding & smart layouts.",
      pilotSuperior: true
    },
    {
      metric: "Decision Engine",
      traditional: "Manual guesswork / static templates",
      pilot: "Data-driven AI predictive assessments",
      pilotHighlight: "Pre-analyzing conversion bottlenecks with custom models.",
      pilotSuperior: true
    },
    {
      metric: "Marketing Funnel",
      traditional: "Siloed static forms / manual intake",
      pilot: "24/7 qualifying AI sales assistants",
      pilotHighlight: "Capturing and qualifying leads on web / WhatsApp instantly.",
      pilotSuperior: true
    },
    {
      metric: "SEO strategy",
      traditional: "Generic, slow broad phrases",
      pilot: "Aggressive hyperlocal dominance clusters",
      pilotHighlight: "Outranking competitors fast in Pune, Mumbai & Bangalore.",
      pilotSuperior: true
    },
    {
      metric: "Reporting Transparency",
      traditional: "Vague monthly reports / manual slides",
      pilot: "Live client workspace performance logs",
      pilotHighlight: "Giving direct visibility into actual spends and conversion pipelines.",
      pilotSuperior: true
    },
    {
      metric: "Return on Ads Spend",
      traditional: "Average 1.5x - 2x",
      pilot: "Consistent 4x - 6.5x conversions scale",
      pilotHighlight: "Laser-focused automated keyword selection.",
      pilotSuperior: true
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-slate-950 border-t border-white/5 relative">
      <div className="absolute inset-0 bg-radial-gradient(circle_at_top,_var(--tw-gradient-stops)) from-indigo-950/20 via-slate-950 to-brand-dark pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-accent font-mono text-[10px] font-black uppercase tracking-[0.25em] bg-brand-accent/10 px-3.5 py-1.5 rounded-full border border-brand-accent/20 inline-block mb-4">
            traditional vs growthpilot
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[56px] font-black text-white uppercase tracking-tighter leading-[0.95] mb-4">
            Why Choose <span className="bg-gradient-to-r from-brand-accent via-brand-purple to-brand-accent bg-clip-text text-transparent">GrowthPilot AI</span>?
          </h2>
          <p className="text-sm text-slate-400 font-sans">
            How we compare to outdated, expensive legacy marketing agencies. It is time to deploy automated frameworks.
          </p>
        </div>

        {/* Traditional vs GrowthPilot Comparison Table */}
        <div className="glass-card rounded-2xl border border-white/10 overflow-hidden shadow-xl mb-12">
          
          {/* Header Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 bg-white/5 border-b border-white/10 text-center font-mono text-[10px] font-black uppercase tracking-widest py-4 px-4 sm:px-6 gap-2">
            <div className="md:col-span-3 text-left text-slate-400">Core Metrics</div>
            <div className="md:col-span-4 text-rose-400 flex items-center justify-center gap-1">
              <AlertTriangle className="w-4 h-4 shrink-0" /> Traditional Agencies
            </div>
            <div className="md:col-span-5 text-brand-accent flex items-center justify-center gap-1">
              <Zap className="w-4 h-4 text-brand-accent fill-brand-accent animate-bounce" /> GrowthPilot AI Difference
            </div>
          </div>

          {/* Table Items Loop */}
          <div className="divide-y divide-white/5">
            {comparisonItems.map((item, index) => (
              <div 
                key={index}
                className="grid grid-cols-1 md:grid-cols-12 py-5 px-4 sm:px-6 items-center gap-3 text-center md:text-left hover:bg-white/5 transition"
              >
                {/* Metric Name */}
                <div className="md:col-span-3 text-xs sm:text-sm font-black text-white uppercase tracking-tight">
                  {item.metric}
                </div>
                
                {/* Traditional Agency */}
                <div className="md:col-span-4 text-xs sm:text-sm text-slate-400 flex items-center justify-center md:justify-start gap-2 bg-rose-500/5 md:bg-transparent py-2 px-3 rounded md:p-0">
                  <X className="w-4.5 h-4.5 text-rose-500 shrink-0" />
                  <span>{item.traditional}</span>
                </div>

                {/* GrowthPilot AI */}
                <div className="md:col-span-5 text-xs sm:text-sm text-white bg-brand-purple/10 md:bg-transparent py-2.5 px-4 rounded md:p-0 border border-brand-purple/20 md:border-transparent">
                  <div className="flex items-center justify-center md:justify-start gap-2 font-black uppercase tracking-wide">
                    <Check className="w-5 h-5 text-green-400 shrink-0" />
                    <span className="text-brand-accent">{item.pilot}</span>
                  </div>
                  <span className="block text-[11px] text-slate-400 font-sans mt-1 leading-relaxed pl-7">
                    {item.pilotHighlight}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Small bento highlighting core traits */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-brand-dark/40 border border-white/5 hover:border-brand-purple/20 transition">
            <div className="w-10 h-10 rounded-xl bg-brand-purple/15 flex items-center justify-center text-brand-accent mb-4">
              <Coins className="w-5 h-5 text-brand-accent" />
            </div>
            <h4 className="text-sm font-bold text-white font-display mb-2">Flexible Price Options</h4>
            <p className="text-xs text-white/60 leading-relaxed font-sans">
              Choose one-time build configurations or standard rolling monthly scale campaigns tailored to your specific margins.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-brand-dark/40 border border-white/5 hover:border-brand-purple/20 transition">
            <div className="w-10 h-10 rounded-xl bg-brand-purple/15 flex items-center justify-center text-brand-accent mb-4">
              <BarChart3 className="w-5 h-5 text-brand-accent" />
            </div>
            <h4 className="text-sm font-bold text-white font-display mb-2">Automated Funnels</h4>
            <p className="text-xs text-white/60 leading-relaxed font-sans">
              Stop waiting on developers. Our custom templates are preloaded with active WhatsApp pixels, instant analytics, and SEO schema.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-brand-dark/40 border border-white/5 hover:border-brand-purple/20 transition">
            <div className="w-10 h-10 rounded-xl bg-brand-purple/15 flex items-center justify-center text-brand-accent mb-4">
              <Users className="w-5 h-5 text-brand-accent" />
            </div>
            <h4 className="text-sm font-bold text-white font-display mb-2">Dedicated Experts</h4>
            <p className="text-xs text-white/60 leading-relaxed font-sans">
              Your business receives access to dedicated campaign engineers continuously tweaking active triggers to outcompete.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
