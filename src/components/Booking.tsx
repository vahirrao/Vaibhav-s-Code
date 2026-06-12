import React, { useState } from "react";
import { Plus, Check, Calendar as CalendarIcon, Clock, CheckCircle2, User, Mail, Phone, ArrowRight, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Booking() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedDate, setSelectedDate] = useState("2026-06-15");
  const [selectedSlot, setSelectedSlot] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [errStr, setErrStr] = useState<string | null>(null);

  const timeSlots = [
    "11:00 AM - Indian Standard Time",
    "12:30 PM - Indian Standard Time",
    "02:00 PM - Indian Standard Time",
    "03:30 PM - Indian Standard Time",
    "05:00 PM - Indian Standard Time",
    "06:30 PM - Indian Standard Time"
  ];

  // Simple day helpers
  const daySelectors = [
    { label: "Mon, Jun 15", iso: "2026-06-15" },
    { label: "Tue, Jun 16", iso: "2026-06-16" },
    { label: "Wed, Jun 17", iso: "2026-06-17" },
    { label: "Thu, Jun 18", iso: "2026-06-18" },
    { label: "Fri, Jun 19", iso: "2026-06-19" }
  ];

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !selectedSlot) {
      setErrStr("Please fill in all core fields: Name, Email, Phone, and choose an available Time Slot.");
      return;
    }

    setLoading(true);
    setErrStr(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          date: selectedDate,
          timeSlot: selectedSlot
        })
      });

      if (!response.ok) {
        throw new Error("Unable to save consultation block. Please try again.");
      }

      setDone(true);
      // Clean
      setName("");
      setEmail("");
      setPhone("");
      setSelectedSlot("");
    } catch (err: any) {
      setErrStr(err.message || "An unexpected error occurred during scheduling.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="booking" className="py-20 bg-slate-950 border-t border-white/5 relative">
      <div className="absolute inset-0 bg-radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops)) from-brand-purple/10 via-slate-950 to-brand-dark pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-brand-accent font-mono text-[10px] font-black uppercase tracking-[0.25em] bg-brand-accent/10 px-3.5 py-1.5 rounded-full border border-brand-accent/20 inline-block mb-4">
            interactive schedule
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[56px] font-black text-white uppercase tracking-tighter leading-[0.95] mb-4">
            Book Free <span className="bg-gradient-to-r from-brand-accent via-brand-purple to-brand-accent bg-clip-text text-transparent font-black">Strategy Call</span>
          </h2>
          <p className="text-sm text-slate-400 font-sans">
            Schedule a 30-minute private performance strategy review with our lead digital architects. We sync with your choice of Google Calendar or Calendly.
          </p>
        </div>

        <div className="glass-card rounded-2xl border border-white/10 p-6 sm:p-10 shadow-2xl relative glow-box-purple">
          <AnimatePresence mode="wait">
            
            {!done ? (
              <motion.form 
                key="booking-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleBookingSubmit}
                className="space-y-6"
              >
                {/* Visual date selector row */}
                <div>
                  <label className="block text-[10px] font-black font-mono uppercase text-slate-500 mb-2.5 tracking-widest flex items-center gap-1.5">
                    <CalendarIcon className="w-3.5 h-3.5 text-slate-500" /> 1. SELECT AVAILABLE DAY:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {daySelectors.map((day) => (
                      <button
                        type="button"
                        key={day.iso}
                        onClick={() => setSelectedDate(day.iso)}
                        className={`py-3.5 px-3.5 rounded-xl border text-center transition duration-200 cursor-pointer flex flex-col justify-center items-center ${
                          selectedDate === day.iso
                            ? "bg-brand-accent text-brand-dark border-brand-accent font-bold"
                            : "bg-white/5 border-white/5 text-white/70 hover:border-white/10"
                        }`}
                      >
                        <span className="text-xs font-bold block">{day.label.split(", ")[0]}</span>
                        <span className="text-[10px] opacity-80 mt-0.5 font-mono">{day.label.split(", ")[1]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Visual slot selector row */}
                <div>
                  <label className="block text-xs font-semibold font-mono uppercase text-white/55 mb-2.5 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> 2. Select Convenient Hour Slot:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {timeSlots.map((slot) => {
                      const isSelected = selectedSlot === slot;
                      return (
                        <button
                          type="button"
                          key={slot}
                          onClick={() => setSelectedSlot(slot)}
                          className={`text-left p-4 rounded-xl border transition duration-200 cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? "bg-brand-purple/20 border-brand-purple/50 text-white"
                              : "bg-white/5 border-white/5 text-white/70 hover:border-white/10 hover:text-white"
                          }`}
                        >
                          <span className="text-xs font-mono font-medium">{slot.split(" - ")[0]}</span>
                          <span className="text-[9px] uppercase font-mono text-white/40">{slot.split(" - ")[1]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Profile contact records */}
                <div className="space-y-4 pt-4 border-t border-white/5">
                  <label className="block text-xs font-semibold font-mono uppercase text-white/55 mb-2.5">
                    3. Input Your Intake Profile:
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                      <input 
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name *"
                        className="w-full bg-white/5 border border-white/10 focus:border-brand-accent focus:bg-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white text-sm outline-none transition animate-none"
                      />
                    </div>

                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                      <input 
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Work Email Address *"
                        className="w-full bg-white/5 border border-white/10 focus:border-brand-accent focus:bg-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white text-sm outline-none transition animate-none"
                      />
                    </div>

                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                      <input 
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="WhatsApp Contact *"
                        className="w-full bg-white/5 border border-white/10 focus:border-brand-accent focus:bg-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white text-sm outline-none transition animate-none"
                      />
                    </div>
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
                    💡 Our schedulers match your location timezone inside Mumbai, Pune, or Bangalore dynamically.
                  </span>
                  
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-purple to-purple-600 hover:from-purple-600 hover:to-indigo-500 text-white font-bold text-sm shadow cursor-pointer transition disabled:opacity-50"
                  >
                    {loading ? "Locking Slot..." : "Secure My Strategy Session"} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </motion.form>
            ) : (
              <motion.div
                key="booking-done"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/40 flex items-center justify-center text-green-400 mx-auto mb-6">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-extrabold text-white font-display mb-1">
                  Inbound Strategy Slot Locked!
                </h3>
                <span className="text-[10px] uppercase font-mono tracking-widest text-brand-accent font-bold block mb-4">
                  CALENDAR_COMMIT_OK // PILOT_SYNC
                </span>

                <p className="text-sm text-white/70 font-sans max-w-md mx-auto mb-6">
                  We have committed **{selectedDate}** at **{selectedSlot.split(" - ")[0]}** for your brand roadmap audit. Live session invitation keys have been routed to **{email}** and WhatsApp.
                </p>

                <button
                  type="button"
                  onClick={() => setDone(false)}
                  className="px-6 py-3 rounded-xl border border-white/10 hover:border-white/20 text-white font-mono text-xs cursor-pointer transition"
                >
                  ← Book Another Meeting Slot
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
