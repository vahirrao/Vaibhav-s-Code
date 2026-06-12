import React, { useState } from "react";
import { Check, ArrowRight, Zap, Sparkles, AlertCircle, FileCheck, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function LeadForm() {
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [industry, setIndustry] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [marketingBudget, setMarketingBudget] = useState("₹25k - ₹50k");
  const [servicesRequired, setServicesRequired] = useState<string[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errStr, setErrStr] = useState<string | null>(null);

  const budgetOptions = [
    "Under ₹25,000",
    "₹25,000 - ₹50,000",
    "₹50,000 - ₹1,00,000",
    "₹1,00,000 - ₹2,50,000",
    "₹2,50,000+"
  ];

  const serviceOptions = [
    "Website Development",
    "Mobile App Development",
    "AI Solutions & Support",
    "Paid Search/SEO focus",
    "Performance Meta Ads",
    "Branding Guidelines",
    "CRM Database Setup"
  ];

  const handleToggleService = (srv: string) => {
    setServicesRequired(prev =>
      prev.includes(srv)
        ? prev.filter(x => x !== srv)
        : [...prev, srv]
    );
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !businessName || !phone || !email) {
      setErrStr("Please fill in all core fields: Name, Business Name, Phone, and Email.");
      return;
    }

    setLoading(true);
    setErrStr(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          businessName,
          phone,
          email,
          industry,
          websiteUrl,
          marketingBudget,
          servicesRequired
        })
      });

      if (!response.ok) {
        throw new Error("Unable to save lead parameters. Please retry.");
      }

      setSuccess(true);
      // Clean
      setName("");
      setBusinessName("");
      setPhone("");
      setEmail("");
      setIndustry("");
      setWebsiteUrl("");
      setServicesRequired([]);
    } catch (err: any) {
      setErrStr(err.message || "An unexpected error occurred during submission.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="lead-form" className="py-20 bg-brand-dark relative border-t border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/40 via-brand-dark to-brand-dark pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-brand-accent font-mono text-[10px] font-black uppercase tracking-[0.25em] bg-brand-accent/10 px-3.5 py-1.5 rounded-full border border-brand-accent/20 inline-block mb-4">
            QUALIFICATION INTAKE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[56px] font-black text-white uppercase tracking-tighter leading-[0.95] mb-4">
            Free AI <span className="bg-gradient-to-r from-brand-accent via-brand-purple to-brand-accent bg-clip-text text-transparent">Growth Plan</span>
          </h2>
          <p className="text-sm text-slate-400 font-sans">
            Our expert architects analyze your category goals and outline high-conversion tactics. Submit details to kickstart evaluation.
          </p>
        </div>

        <div className="glass-card rounded-2xl border border-white/10 p-6 sm:p-10 shadow-2xl relative overflow-hidden glow-box-purple">
          <AnimatePresence mode="wait">
            
            {!success ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleLeadSubmit} 
                className="space-y-6"
              >
                
                {/* 1. Core Profile Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black font-mono uppercase text-slate-500 mb-2 tracking-widest">
                      Full Name *
                    </label>
                    <input 
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Vaibhav Ahirrao"
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-brand-accent focus:bg-white/10 rounded-xl px-4 py-3.5 text-white text-sm outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold font-mono uppercase text-white/55 mb-2">
                      Business Name *
                    </label>
                    <input 
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. GrowthPilot Retail Ltd"
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-brand-accent focus:bg-white/10 rounded-xl px-4 py-3.5 text-white text-sm outline-none transition"
                    />
                  </div>
                </div>

                {/* 2. Contacts */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold font-mono uppercase text-white/55 mb-2">
                      Phone Number *
                    </label>
                    <input 
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-brand-accent focus:bg-white/10 rounded-xl px-4 py-3.5 text-white text-sm outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold font-mono uppercase text-white/55 mb-2">
                      Email Address *
                    </label>
                    <input 
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. name@company.com"
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-brand-accent focus:bg-white/10 rounded-xl px-4 py-3.5 text-white text-sm outline-none transition"
                    />
                  </div>
                </div>

                {/* 3. Localize Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold font-mono uppercase text-white/55 mb-2">
                      Industry / Category (Optional)
                    </label>
                    <input 
                      type="text"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      placeholder="e.g. E-Commerce, Hospitality"
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-brand-accent focus:bg-white/10 rounded-xl px-4 py-3.5 text-white text-sm outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold font-mono uppercase text-white/55 mb-2">
                      Active Website URL (Optional)
                    </label>
                    <input 
                      type="url"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      placeholder="e.g. https://mybrand.com"
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-brand-accent focus:bg-white/10 rounded-xl px-4 py-3.5 text-white text-sm outline-none transition"
                    />
                  </div>
                </div>

                {/* 4. Marketing Budget Dropdown list */}
                <div>
                  <label className="block text-xs font-semibold font-mono uppercase text-white/55 mb-2">
                    Approx. Monthly Marketing Budget
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {budgetOptions.map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setMarketingBudget(opt)}
                        className={`py-2 px-3 rounded-lg border font-mono text-[11px] text-center cursor-pointer transition ${
                          marketingBudget === opt
                            ? "bg-brand-accent text-brand-dark border-brand-accent font-bold"
                            : "bg-white/5 border-white/5 text-white/70 hover:border-white/10"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 5. Checkboxes services selection */}
                <div>
                  <label className="block text-xs font-semibold font-mono uppercase text-white/55 mb-3">
                    Select Your Required Services (Multi-select)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {serviceOptions.map((item) => {
                      const isSel = servicesRequired.includes(item);
                      return (
                        <button
                          type="button"
                          key={item}
                          onClick={() => handleToggleService(item)}
                          className={`text-left p-3 rounded-xl border font-sans select-none transition duration-150 cursor-pointer flex items-center gap-2.5 text-xs ${
                            isSel
                              ? "bg-brand-purple/20 border-brand-purple/50 text-white"
                              : "bg-white/5 border-white/5 text-white/75 hover:border-white/15"
                          }`}
                        >
                          <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${isSel ? "bg-brand-accent border-brand-accent text-brand-dark" : "border-white/20"}`}>
                            {isSel && <Check className="w-3.5 h-3.5 text-brand-dark font-bold" />}
                          </div>
                          <span>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {errStr && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-rose-400 text-xs flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 text-rose-400" />
                    <span>{errStr}</span>
                  </div>
                )}

                <div className="pt-4 border-t border-white/5 text-right flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-[10px] text-white/40 font-mono text-left max-w-sm leading-normal">
                    🔒 By processing plan setup, your leads profile registers securely in our background database logs.
                  </span>
                  
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-purple to-purple-600 hover:from-purple-600 hover:to-indigo-500 text-white font-bold text-sm shadow-lg cursor-pointer transition disabled:opacity-50"
                  >
                    {loading ? "Registering Lead..." : "Submit Growth Plan Inquiry"} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="text-center py-10"
              >
                <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/40 flex items-center justify-center text-green-400 mx-auto mb-6">
                  <FileCheck className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-extrabold text-white font-display mb-2">
                  Growth Request Successfully Lodged!
                </h3>
                <span className="text-[10px] uppercase font-mono tracking-widest text-brand-accent font-bold block mb-4">
                  DATABASE_COMMIT_OK // PILOT_SYNC
                </span>

                <p className="text-sm text-white/70 font-sans max-w-md mx-auto mb-8">
                  We have cataloged your industry metrics and marketing budget. An expert strategist will review domain indexes. We highly recommend blocking out a strategy slot below to secure your meeting!
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button
                    onClick={() => {
                      setSuccess(false);
                      // Clear forms
                    }}
                    className="px-6 py-3 rounded-xl border border-white/10 hover:border-white/20 text-white font-mono text-xs cursor-pointer transition"
                  >
                    ← Lodge New Request
                  </button>
                  
                  <button
                    onClick={() => {
                      const bookSec = document.getElementById("booking");
                      if (bookSec) bookSec.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-purple to-purple-600 hover:from-purple-600 hover:to-indigo-500 text-white font-bold text-xs cursor-pointer transition"
                  >
                    Proceed to Calendar Booking Slot →
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
