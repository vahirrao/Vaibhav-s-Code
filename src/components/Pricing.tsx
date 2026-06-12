import { useState } from "react";
import { Check, ArrowRight, HelpCircle, Sparkles, AlertCircle, ShoppingCart } from "lucide-react";
import { motion } from "motion/react";

interface AddOn {
  name: string;
  price: number;
  label: string;
  type: "one-time" | "monthly";
}

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);
  
  // Base package structures
  const packages = [
    {
      name: "Starter Package",
      price: "₹24,999",
      subTitle: "One-Time Build",
      description: "Ideal for small businesses or professional practices looking to cement a bulletproof, elegant local presence.",
      features: [
        "Professional Beautiful Website",
        "100% Mobile Responsive Design",
        "Secured Lead & Contact Forms",
        "Direct WhatsApp Quick-Chat",
        "Fundamental Tech SEO Indexing",
        "Google Business Profile Setup",
        "1 Month Bug-Free Handover Support"
      ],
      cta: "Get Started Now",
      popular: false,
      tier: "starter"
    },
    {
      name: "Growth Package",
      price: "₹49,999",
      subTitle: "+ ₹12,999/month Retainer",
      description: "Best for active local restaurants, clinics, or firms looking for qualified local leads automatically.",
      features: [
        "Everything in the Starter package",
        "Aggressive High-Velocity SEO",
        "Google Analytics 4 & Pixels",
        "Modern Dynamic Lead Capture Systems",
        "Google Search Ads Blueprint Setup",
        "Active Social Media Profile Styling",
        "Client qualifying AI chatbot module"
      ],
      cta: "Book Strategy Call",
      popular: true,
      tier: "growth"
    },
    {
      name: "Premium Package",
      price: "₹99,999",
      subTitle: "+ ₹29,999/month Retainer",
      description: "Best for ambitious scaling retail brands, gyms, and real estate groups looking to scale revenue throughput.",
      features: [
        "Bespoke High-performance Website",
        "Advanced AI Lead Qualifying Funnels",
        "Ongoing Dominant Local Page Rank SEO",
        "Comprehensive Google Ads Management",
        "Meta Platform Ads Campaign Sets",
        "Seamless Marketing Auto-workflows",
        "Zapier / Salesforce CRM Integration",
        "Ongoing Client Strategy Strategy Review"
      ],
      cta: "Scale My Business",
      popular: false,
      tier: "premium"
    },
    {
      name: "Enterprise Package",
      price: "Custom",
      subTitle: "Dynamic Pricing Plans",
      description: "Best for multi-location groups, high-end SaaS startups, and large manufacturing firms scaling globally.",
      features: [
        "Advanced Web & Mobile App Builds",
        "Complete Full-service Marketing Team",
        "Bespoke Internal AI Automations",
        "Multi-city Aggressive Search SEO",
        "Dedicated Campaign Operations Architect",
        "Live Business Performance Dashboard",
        "Custom Fine-tuned LLM Assistants"
      ],
      cta: "Contact Sales Team",
      popular: false,
      tier: "enterprise"
    }
  ];

  // System Ad-on lists for Calculator
  const addOns: AddOn[] = [
    { name: "Business Website Setup", price: 24999, label: "₹24,999+", type: "one-time" },
    { name: "E-Commerce Store Setup", price: 49999, label: "₹49,999+", type: "one-time" },
    { name: "Android App Development", price: 79999, label: "₹79,999+", type: "one-time" },
    { name: "iOS App Development", price: 149999, label: "₹1,49,999+", type: "one-time" },
    { name: "Custom Web AI Chatbot", price: 14999, label: "₹14,999+", type: "one-time" },
    { name: "Luxury Logo & Guideline Design", price: 4999, label: "₹4,999+", type: "one-time" },
    { name: "Ongoing Local SEO Focus", price: 9999, label: "₹9,999/mo", type: "monthly" },
    { name: "Google Paid Ads Management", price: 14999, label: "₹14,999/mo", type: "monthly" },
    { name: "Ongoing Social Media Posts", price: 12999, label: "₹12,999/mo", type: "monthly" },
    { name: "YouTube Content Marketing Strategy", price: 14999, label: "₹14,999/mo", type: "monthly" },
    { name: "WhatsApp Automation Campaigns", price: 9999, label: "₹9,999+", type: "one-time" },
    { name: "Advanced Workspace CRM Setup", price: 24999, label: "₹24,999+", type: "one-time" }
  ];

  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  const handleToggleAddOn = (name: string) => {
    setSelectedAddOns(prev => 
      prev.includes(name) 
        ? prev.filter(item => item !== name) 
        : [...prev, name]
    );
  };

  // Calculator totals
  const calcOneTime = selectedAddOns.reduce((acc, name) => {
    const item = addOns.find(o => o.name === name);
    return item && item.type === "one-time" ? acc + item.price : acc;
  }, 0);

  const calcMonthly = selectedAddOns.reduce((acc, name) => {
    const item = addOns.find(o => o.name === name);
    return item && item.type === "monthly" ? acc + item.price : acc;
  }, 0);

  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-20 sm:py-28 bg-brand-dark/95 relative border-t border-white/5">
      <div className="absolute inset-0 bg-radial-gradient(circle_at_top,_var(--tw-gradient-stops)) from-brand-purple/10 via-brand-dark to-slate-950 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Titles */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-accent font-mono text-[10px] font-black uppercase tracking-[0.25em] bg-brand-accent/10 px-3.5 py-1.5 rounded-full border border-brand-accent/20 inline-block mb-4">
            PRICING SCHEMAS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[56px] font-black text-white uppercase tracking-tighter leading-[0.95] mb-4">
            Growth Plans <span className="bg-gradient-to-r from-brand-accent via-brand-purple to-brand-accent bg-clip-text text-transparent">Configured For ROI</span>
          </h2>
          <p className="text-sm text-slate-400 font-sans">
            Transparent packages designed to scale businesses in Pune, Mumbai, Bengaluru, and Indian markets securely. No hidden costs.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {packages.map((pkg, i) => (
            <div 
              key={i}
              className={`rounded-2xl p-6 flex flex-col justify-between border transition duration-350 relative ${
                pkg.popular 
                  ? "bg-slate-900 border-brand-purple/60 shadow-xl shadow-brand-purple/10 scale-102 z-10 glow-box-purple" 
                  : "bg-brand-dark/40 border-white/5 hover:border-white/15 hover:bg-brand-dark"
              }`}
            >
              {pkg.popular && (
                <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-brand-purple to-pink-500 text-white font-mono text-[9px] py-1 px-3.5 rounded-full uppercase font-black tracking-widest shadow">
                  ★ MOST POPULAR
                </span>
              )}

              <div>
                <h3 className="text-base font-black text-white uppercase tracking-tight mb-1">{pkg.name}</h3>
                <p className="text-[10px] font-mono tracking-wider text-brand-accent uppercase mb-4">{pkg.subTitle}</p>
                
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-extrabold text-white font-mono">{pkg.price}</span>
                  {pkg.tier === "growth" && <span className="text-xs text-white/40">setup</span>}
                  {pkg.tier === "premium" && <span className="text-xs text-white/40">setup</span>}
                </div>

                <p className="text-xs text-white/55 leading-relaxed mb-6 font-sans min-h-[50px]">
                  {pkg.description}
                </p>

                <ul className="space-y-2.5 mb-8 text-left border-t border-white/5 pt-4">
                  {pkg.features.map((feat, fidx) => (
                    <li key={fidx} className="flex items-start gap-2 text-xs text-white/80 font-sans">
                      <Check className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={scrollToBooking}
                className={`w-full py-3 rounded-xl font-bold text-xs transition cursor-pointer text-center ${
                  pkg.popular
                    ? "bg-gradient-to-r from-brand-purple to-purple-600 text-white hover:from-purple-600 hover:to-indigo-500 shadow-md"
                    : "bg-white/5 border border-white/10 hover:bg-white/10 text-white"
                }`}
              >
                {pkg.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Dynamic Interactive Add-on Calculator Section */}
        <div className="glass-card rounded-2xl border border-white/10 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-16 -translate-y-16 w-64 h-64 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row gap-10 items-start justify-between">
            
            {/* Calculator Options list left */}
            <div className="w-full lg:w-7/12">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-brand-purple/20 text-brand-accent border border-brand-purple/30 text-[10px] uppercase font-bold py-0.5 px-2.5 rounded-full flex items-center gap-1.5 font-mono">
                  <Sparkles className="w-3.5 h-3.5" /> Interactive calculator
                </span>
                <span className="text-white/40 text-xs font-mono">PILOT_CALC_v1.0</span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display tracking-tight mb-3">
                Custom Add-On Services Calculator
              </h3>
              <p className="text-xs text-white/60 font-sans leading-relaxed mb-6">
                Need to mix and match individual products? Select target add-ons to preview real-time estimated setup costs and rolling month retainers instantly.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {addOns.map((add, idx) => {
                  const isChecked = selectedAddOns.includes(add.name);
                  return (
                    <button
                      key={idx}
                      onClick={() => handleToggleAddOn(add.name)}
                      className={`text-left p-3 rounded-xl border font-sans select-none transition duration-200 cursor-pointer flex items-center justify-between gap-3 ${
                        isChecked
                          ? "bg-brand-purple/15 border-brand-purple/50 text-white shadow"
                          : "bg-white/5 border-white/5 text-white/70 hover:border-white/10 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${isChecked ? "bg-brand-accent border-brand-accent text-brand-dark" : "border-white/30"}`}>
                          {isChecked && <Check className="w-3.5 h-3.5 text-brand-dark font-bold stroke-[3]" />}
                        </div>
                        <span className="text-xs font-medium block leading-tight">{add.name}</span>
                      </div>
                      <span className="text-[11px] font-mono text-white/40 group-hover:text-white/80 shrink-0 font-bold">
                        {add.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sum outputs right card panel */}
            <div className="w-full lg:w-4/12 bg-white/5 border border-white/5 p-6 rounded-2xl flex flex-col justify-between self-stretch">
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-white/40 mb-4 border-b border-white/5 pb-2">
                  ⚡ INSTANT PRICE SYNOPSIS:
                </h4>

                <div className="space-y-4">
                  <div>
                    <span className="block text-[10px] font-mono text-white/40 uppercase">Selected Add-Ons:</span>
                    <span className="text-sm font-semibold text-white font-mono mt-0.5 block">
                      {selectedAddOns.length} <span className="text-xs text-white/40 font-sans font-medium">products loaded</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-3">
                    <div>
                      <span className="block text-[10px] font-mono text-white/40 uppercase">Est. Setup (One-time)</span>
                      <span className="text-xl font-bold font-mono text-white mt-1 block">
                        ₹{calcOneTime.toLocaleString()}
                      </span>
                    </div>

                    <div>
                      <span className="block text-[10px] font-mono text-white/40 uppercase">Est. Retainer (/month)</span>
                      <span className="text-xl font-bold font-mono text-brand-accent mt-1 block">
                        ₹{calcMonthly.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {selectedAddOns.length > 0 && (
                  <div className="mt-4 p-3 rounded-lg bg-white/5 font-mono text-[9px] text-white/55 space-y-1 leading-normal max-h-[100px] overflow-y-auto">
                    {selectedAddOns.map(name => (
                      <div key={name} className="flex justify-between">
                        <span>• {name.substring(0, 20)}...</span>
                        <span className="text-brand-accent">{addOns.find(o => o.name === name)?.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-white/5">
                <button
                  onClick={scrollToBooking}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-purple to-purple-600 hover:from-purple-600 hover:to-indigo-500 text-white font-bold text-xs transition cursor-pointer"
                >
                  Book Consultation to Get Quote <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
