import { Users, Award, ShieldCheck, HeartHandshake } from "lucide-react";
import { motion } from "motion/react";

export function Trust() {
  const stats = [
    {
      value: "500+",
      label: "Projects Delivered",
      description: "Scale websites, systems, and custom brands loaded across target industries.",
      icon: Award,
    },
    {
      value: "100+",
      label: "Happy Clients",
      description: "Ambitious founders scaling throughout Mumbai, Pune, Bangalore, and globally.",
      icon: Users,
    },
    {
      value: "10M+",
      label: "Impression Growth",
      description: "Aggressive paid ads, search queries, and optimized organic indices.",
      icon: ShieldCheck,
    },
    {
      value: "95%",
      label: "Client Retention",
      description: "Commitment to absolute speed, data transparency, and long-term ROI.",
      icon: HeartHandshake,
    },
  ];

  const brandLogos = [
    { name: "ApexSaaS", style: "border-teal-500/20 text-teal-400" },
    { name: "Vertex Edu", style: "border-purple-500/20 text-purple-400" },
    { name: "Pune Dental", style: "border-sky-500/20 text-sky-400" },
    { name: "Quantum-AI", style: "border-indigo-500/20 text-indigo-400" },
    { name: "Nectar Cafe", style: "border-pink-500/20 text-pink-400" },
    { name: "CoreBuild", style: "border-emerald-500/20 text-emerald-400" },
    { name: "UrbanEstate", style: "border-amber-500/20 text-amber-500" },
  ];

  return (
    <section id="trust" className="py-16 bg-slate-950 border-y border-white/5 relative">
      <div className="absolute inset-0 bg-radial-gradient(circle_at_bottom,_var(--tw-gradient-stops)) from-brand-dark via-slate-950 to-slate-950 opacity-80 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Brand Logos Infinite Scroller Loop */}
        <div className="text-center mb-10">
          <p className="text-[10px] uppercase tracking-[0.25em] font-mono text-slate-500 mb-6 font-black">
            TRUSTED BY AMBITIOUS DIGITAL & ENTERPRISE VALUE TEAMS
          </p>
          <div className="overflow-hidden w-full relative">
            {/* Soft fade gradients */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />
            
            <div className="flex w-[200%] gap-4 sm:gap-8 justify-around animate-infinite-scroll py-2">
              {[...brandLogos, ...brandLogos].map((logo, index) => (
                <div 
                  key={index} 
                  className={`px-6 py-2.5 rounded-xl border bg-[#0F172A] text-xs font-black uppercase tracking-widest shrink-0 flex items-center gap-1.5 shadow ${logo.style}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
                  {logo.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic metrics grid layout */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pt-6">
          {stats.map((stat, i) => (
            <div 
              key={i}
              className="p-6 rounded-2xl bg-[#0F172A]/50 border border-white/5 hover:border-brand-purple/30 group transition duration-350 shadow-xl"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-brand-accent group-hover:bg-brand-purple/20 group-hover:text-white transition duration-300 mb-4">
                <stat.icon className="w-5 h-5" />
              </div>
              <h3 className="text-4xl sm:text-5xl font-black text-brand-accent font-mono tracking-tighter uppercase mb-0.5">
                {stat.value}
              </h3>
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1.5">
                {stat.label}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
