import { useState } from "react";
import { TrendingUp, Users, Smartphone, ShoppingBag, ArrowRight, Quote, Medal, Activity } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ProjectItem {
  id: string;
  title: string;
  industry: string;
  impact: string;
  metricLabel: string;
  challenge: string;
  solution: string;
  results: string[];
  clientQuote: string;
  clientRole: string;
  clientName: string;
  icon: any;
  colorScheme: string;
}

export function Portfolio() {
  const [activeProject, setActiveProject] = useState<string>("ecom");

  const projects: ProjectItem[] = [
    {
      id: "ecom",
      title: "Ecommerce Growth Campaign",
      industry: "Jewelry Brands & Retail",
      impact: "+320% Revenue",
      metricLabel: "Quarterly scaling velocity",
      challenge: "The brand struggled with heavy cart abandonment rates on mobile devices (over 82%) and expensive, unoptimized customer acquisitions on Meta.",
      solution: "GrowthPilot rebuilt the catalog speed optimizing images to 1.1s loads. We integrated dynamic WhatsApp abandoned cart triggers and launched specialized lookalike remarketing sets.",
      results: [
        "Abandoned cart recovery improved from 2% to 22.4%",
        "Customer Acquisition Cost (CAC) dropped by 38%",
        "Over ₹14 Lakh in organic recoveries in 95 days"
      ],
      clientQuote: "The conversion rate optimization completely changed our margins. The WhatsApp recovery flows operate like a background developer on call.",
      clientName: "Meera Sen",
      clientRole: "Founder, Meera Jewels",
      icon: ShoppingBag,
      colorScheme: "from-brand-purple to-pink-500 text-brand-accent border-brand-purple/35"
    },
    {
      id: "realestate",
      title: "Real Estate Lead Generator",
      industry: "Luxury Projects (Pune & Mumbai)",
      impact: "400+ Leads",
      metricLabel: "High-Priority Qualified Buyers",
      challenge: "Vast ad spends were wasted on broad phrases driving fake contacts and non-qualified inquiries, exhausting the internal sales team.",
      solution: "We deployed hyper-targeted Google Local Service Ads, custom single-view bento intake funnels, and real-time OTP verification qualifying buyer budgets beforehand.",
      results: [
        "425 budget-verified high intent buyer bookings",
        "Cost-per-Lead optimized by 45%",
        "Direct sales closures worth ₹12.5 Cr in Maharashtra"
      ],
      clientQuote: "We stopped filtering fake phone registers completely. The OTP budget qualification system pre-qualifies our prospective calls beautifully.",
      clientName: "Rohan Deshmukh",
      clientRole: "Director, Deshmukh Legacy Projects",
      icon: TrendingUp,
      colorScheme: "from-teal-400 to-emerald-500 text-emerald-400 border-emerald-500/25"
    },
    {
      id: "restaurant",
      title: "Restaurant Website Optimization",
      industry: "Premium Cafe & Cloud Kitchens",
      impact: "+250% Orders",
      metricLabel: "Direct online commissions saved",
      challenge: "Losing up to 28% of customer margins to food discovery platforms. The cafe lacked direct ordering, customer databases, and local map SEO authority.",
      solution: "We built a customized, gorgeous single-screen ordering app with immediate visual checkout. Built reviews velocity triggers on Google Maps profiles to claim local spots.",
      results: [
        "Eliminated platform commissions, improving margins by 21%",
        "Google Business Profile inquiries increased by 310%",
        "Over 8,000 active customer contacts stored for re-marketing"
      ],
      clientQuote: "Our repeat deliveries skyrocketed. Customers love the speed of the one-tap ordering link on our Instagram profile description.",
      clientName: "Chef Amit Kadam",
      clientRole: "Owner, Saffron Bistro",
      icon: Activity,
      colorScheme: "from-brand-purple to-indigo-505 text-sky-400 border-sky-400/25"
    },
    {
      id: "fitness",
      title: "Fitness Mobile Application",
      industry: "Coached Health & Tech",
      impact: "50,000+ Downloads",
      metricLabel: "App Store & Play Store Installations",
      challenge: "High client churn in gym coaching. No unified portal existed for coaches to scale workout programs, nutrition tracking, and monthly memberships.",
      solution: "We created a clean, fast-loading hybrid mobile app using Flutter with local state persistence, interactive stripe-billing pipelines, and personalized push notifications.",
      results: [
        "54k installs with 4.8 star average across stores",
        "Membership renewal retention rate scaled to 88%",
        "Push notification opening rates averaging 34%"
      ],
      clientQuote: "Coaches can easily oversee 4x more trainees. The native app has become our core asset to secure recurring subscription revenues.",
      clientName: "Vikram Mehta",
      clientRole: "Co-Founder, FitPulse Tech",
      icon: Smartphone,
      colorScheme: "from-orange-400 to-rose-500 text-rose-400 border-rose-500/25"
    }
  ];

  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-brand-dark/95 border-t border-white/5 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/25 via-brand-dark to-slate-950 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-accent font-mono text-[10px] font-black uppercase tracking-[0.25em] bg-brand-accent/10 px-3.5 py-1.5 rounded-full border border-brand-accent/20 inline-block mb-4">
            case studies & impact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[56px] font-black text-white uppercase tracking-tighter leading-[0.95] mb-4">
            Our Proven <span className="bg-gradient-to-r from-brand-accent via-brand-purple to-brand-accent bg-clip-text text-transparent">Growth Proof</span>
          </h2>
          <p className="text-sm text-slate-400 font-sans">
            Review detailed reports of how we corrected performance bottlenecks, deployed active lead qualification, and created outstanding digital assets.
          </p>
        </div>

        {/* Project Selector Tab Navigation Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-4 space-y-3">
            <span className="block text-[10px] uppercase tracking-[0.2em] font-mono text-slate-500 font-black mb-3">
              ACTIVE CASE STUDIES:
            </span>
            {projects.map((proj) => {
              const IconComp = proj.icon;
              return (
                <button
                  key={proj.id}
                  onClick={() => setActiveProject(proj.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition duration-300 flex items-center gap-4 cursor-pointer relative group ${
                    activeProject === proj.id
                      ? "bg-brand-purple/20 border-brand-purple/50 shadow-lg text-white"
                      : "bg-white/5 border-white/5 text-white/75 hover:bg-white/10 hover:border-white/10"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${activeProject === proj.id ? "text-brand-accent" : "text-white/40"}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold font-display leading-tight">{proj.title}</h4>
                    <span className="text-[11px] font-mono text-white/40">{proj.industry}</span>
                  </div>
                  <div className="ml-auto text-right">
                    <span className="text-brand-accent font-mono text-xs font-bold block">{proj.impact}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed Project Information Viewer Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {projects.map((proj) => {
                if (proj.id !== activeProject) return null;
                const IconComp = proj.icon;
                return (
                  <motion.div
                    key={proj.id}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    transition={{ duration: 0.4 }}
                    className="glass-card rounded-2xl border border-white/10 p-6 sm:p-8 shadow-2xl relative glow-box-purple"
                  >
                    
                    {/* Panel Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-white/10 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-brand-purple/25 flex items-center justify-center text-brand-accent border border-brand-purple/30">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-bold text-slate-500">{proj.industry}</span>
                          <h3 className="text-lg font-black text-white uppercase tracking-tight mt-0.5">{proj.title}</h3>
                        </div>
                      </div>
                      <div className="bg-gradient-to-r from-brand-purple to-brand-accent p-0.5 rounded-lg">
                        <div className="bg-[#0F172A] px-4 py-2 rounded-[6px] text-center">
                          <span className="block text-[8px] font-mono uppercase text-brand-accent font-black tracking-widest">IMPACT TRACKING</span>
                          <span className="text-xl font-black text-white font-mono">{proj.impact}</span>
                        </div>
                      </div>
                    </div>

                    {/* Challenge & Solution side columns */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="text-[10px] uppercase font-mono tracking-[0.2em] text-rose-400 font-black mb-2 flex items-center gap-1.5">
                          ⚠️ CHALLENGE
                        </h4>
                        <p className="text-xs text-slate-300 font-sans leading-relaxed">
                          {proj.challenge}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-[10px] uppercase font-mono tracking-[0.2em] text-emerald-400 font-black mb-2 flex items-center gap-1.5">
                          ⚡ THE SYSTEM
                        </h4>
                        <p className="text-xs text-slate-300 font-sans leading-relaxed">
                          {proj.solution}
                        </p>
                      </div>
                    </div>

                    {/* Bullet performance milestones */}
                    <div className="mb-6 pt-5 border-t border-white/5">
                      <h4 className="text-[10px] uppercase font-mono tracking-[0.2em] text-brand-accent font-black mb-3">
                        📊 RECORDED MILESTONES
                      </h4>
                      <ul className="space-y-2">
                        {proj.results.map((res, ridx) => (
                          <li key={ridx} className="flex items-start gap-2.5 text-xs text-white/90">
                            <span className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 text-[10px] shrink-0 font-bold font-mono">
                              ✓
                            </span>
                            <span className="font-sans">{res}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Testimonial Quote element */}
                    <div className="bg-white/5 rounded-xl p-4 sm:p-5 relative border border-white/5">
                      <Quote className="absolute right-4 bottom-4 w-12 h-12 text-white/5 pointer-events-none" />
                      <p className="text-xs italic text-white/80 leading-relaxed font-sans mb-3 pl-3 border-l-2 border-brand-purple">
                        "{proj.clientQuote}"
                      </p>
                      <div className="flex items-center gap-2 pl-3">
                        <div className="w-7 h-7 rounded-full bg-brand-purple/30 text-white/70 flex items-center justify-center text-[11px] font-bold font-display uppercase">
                          {proj.clientName.charAt(0)}
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-white leading-none">{proj.clientName}</span>
                          <span className="text-[10px] text-white/40 font-mono">{proj.clientRole}</span>
                        </div>
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
