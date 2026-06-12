import { 
  Building, Utensils, Coffee, Syringe, GraduationCap, 
  Factory, ShoppingBag, Store, Lightbulb, School, MapPin
} from "lucide-react";
import { motion } from "motion/react";

interface IndustryItem {
  name: string;
  icon: any;
  leadTactic: string;
  description: string;
}

export function Industries() {
  const industries: IndustryItem[] = [
    {
      name: "Restaurants",
      icon: Utensils,
      leadTactic: "AI Online Ordering & Instant WhatsApp Deals",
      description: "Amplify table bookings and delivery volumes by reducing booking friction by up to 40%."
    },
    {
      name: "Cafes",
      icon: Coffee,
      leadTactic: "Local Google Maps SEO & Instagram Reviews",
      description: "Convert weekend foot traffic with automated review solicitation on major local map listings."
    },
    {
      name: "Real Estate",
      icon: Building,
      leadTactic: "Laser Google Ads & Automated CRM Qualifying",
      description: "Target high-intent home buyers and instantly screen lead capabilities so agents convert easier."
    },
    {
      name: "Doctors & Clinics",
      icon: Syringe,
      leadTactic: "Hyperlocal SEO & Single-Tap Appointment Booking",
      description: "Gain community trust and eliminate patient intake friction with robust calendar sync."
    },
    {
      name: "Coaching Institutes",
      icon: School,
      leadTactic: "Step Funnels & Dynamic WhatsApp Lead Forms",
      description: "Deliver student intake metrics dynamically, automating parent consultation bookings."
    },
    {
      name: "Manufacturing Companies",
      icon: Factory,
      leadTactic: "Premium Corporate B2B Websites & Google Search",
      description: "Build ultimate international trust, ranking for massive procurement keywords."
    },
    {
      name: "Ecommerce Brands",
      icon: ShoppingBag,
      leadTactic: "Meta Ad Creative Optimization & Cart Recovery Bots",
      description: "Scale checkout rates on mobile devices, capturing lost checkouts with smart WhatsApp rules."
    },
    {
      name: "Retail Businesses",
      icon: Store,
      leadTactic: "Local SEO & Remarketing Campaign Bundles",
      description: "Guide neighborhood shopping intent directly to offline stores with Google LSAs."
    },
    {
      name: "Startups",
      icon: Lightbulb,
      leadTactic: "Rapid Web App Builds & Interactive Lead Loops",
      description: "Prove product-market-fit quickly with blazing-fast React codebases and smart SEO scaffolding."
    },
    {
      name: "Educational Institutes",
      icon: GraduationCap,
      leadTactic: "Google Business Pro & Multi-channel Campaigns",
      description: "Manage admissions velocity with integrated email follow-ups and beautiful campus websites."
    }
  ];

  const coreCities = ["Pune", "Mumbai", "Bengaluru", "Delhi NCR", "Hyderabad", "India"];

  return (
    <section id="industries" className="py-20 sm:py-28 bg-brand-dark relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-indigo-950/30 via-brand-dark to-slate-950 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="text-brand-accent font-mono text-[10px] font-black uppercase tracking-[0.25em] bg-brand-accent/10 px-3.5 py-1.5 rounded-full border border-brand-accent/20 inline-block mb-4">
            INDUSTRIES WE SCALE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[56px] font-black text-white uppercase tracking-tighter leading-[0.95] mb-4">
            Helping Businesses Grow with <span className="bg-gradient-to-r from-brand-accent via-brand-purple to-brand-accent bg-clip-text text-transparent font-black">AI Systems</span>
          </h2>
          <p className="text-sm text-slate-400 font-sans max-w-3xl mx-auto">
            Our custom automation models are fine-tuned for high performance across specific business models. Outcompete local companies with automated pipelines.
          </p>

          {/* Active Localized city badging */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8 text-white/50 text-[10px] font-black uppercase tracking-widest font-mono">
            <span>🚀 DYNAMIC CORRIDORS:</span>
            {coreCities.map((city, index) => (
              <span 
                key={city} 
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white/5 border border-white/10 rounded-full text-brand-accent text-[10px] font-black uppercase tracking-wider"
              >
                <MapPin className="w-3.5 h-3.5 text-brand-accent fill-brand-accent" /> {city}
              </span>
            ))}
          </div>
        </div>

        {/* 10 Served Industries Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {industries.map((ind, i) => (
            <div 
              key={i}
              className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 hover:border-brand-accent/30 group transition duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/80 group-hover:bg-brand-purple/20 group-hover:text-brand-accent transition duration-300 mb-4 border border-white/5">
                  <ind.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xs font-black text-white uppercase tracking-wider group-hover:text-brand-accent transition">
                  {ind.name}
                </h3>
                <p className="text-[11px] text-white/50 leading-relaxed font-sans mb-4">
                  {ind.description}
                </p>
              </div>

              {/* Specific target tactic */}
              <div className="pt-3 border-t border-white/5">
                <span className="block text-[8px] uppercase tracking-wider font-mono text-brand-accent/60 font-bold mb-0.5">
                  KEY ACCELERATOR
                </span>
                <span className="text-[10px] font-mono font-medium text-white/80 block leading-tight">
                  ⚡ {ind.leadTactic}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
