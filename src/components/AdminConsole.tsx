import { useState, useEffect } from "react";
import { Terminal, Database, Users, Calendar, BarChart3, RefreshCw, X, ShieldAlert, Check } from "lucide-react";
import { motion } from "motion/react";
import { Lead, BookingRequest } from "../types";

interface AdminConsoleProps {
  onClose: () => void;
}

export function AdminConsole({ onClose }: AdminConsoleProps) {
  const [activeTab, setActiveTab] = useState<"leads" | "bookings" | "audits">("leads");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [audits, setAudits] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === "leads") {
        const res = await fetch("/api/leads");
        if (res.ok) {
          const data = await res.json();
          setLeads(data);
        }
      } else if (activeTab === "bookings") {
        const res = await fetch("/api/bookings");
        if (res.ok) {
          const data = await res.json();
          setBookings(data);
        }
      } else if (activeTab === "audits") {
        const res = await fetch("/api/audits");
        if (res.ok) {
          const data = await res.json();
          setAudits(data);
        }
      }
    } catch (error) {
      console.error("Error loading console keys:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop cover overlay */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-brand-dark/90 backdrop-blur-sm cursor-pointer" 
      />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-5xl h-[80vh] glass-card rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col justify-between z-10 glow-box-purple"
      >
        
        {/* Header Panel */}
        <div className="bg-slate-900 border-b border-white/10 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-purple/25 flex items-center justify-center text-brand-accent">
              <Terminal className="w-5.5 h-5.5 text-brand-accent animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-display">Agency Admin Portal Console</h4>
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block leading-none mt-1">
                Active Local Database: data/leads.json, data/bookings.json, data/audits.json
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/40 hover:text-white p-1 rounded-full cursor-pointer text-xs"
          >
            ✕ Close Panel
          </button>
        </div>

        {/* Tab Selection Row */}
        <div className="bg-slate-950 px-5 py-3 border-b border-white/5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            {(["leads", "bookings", "audits"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold font-mono uppercase tracking-wider transition cursor-pointer select-none ${
                  activeTab === tab
                    ? "bg-brand-purple/20 border border-brand-purple/40 text-brand-accent"
                    : "text-white/40 hover:text-white/80"
                }`}
              >
                {tab === "leads" && "📋 Intake Leads"}
                {tab === "bookings" && "📅 Calendar Bookings"}
                {tab === "audits" && "🔍 AI Audits Log"}
              </button>
            ))}
          </div>

          <button
            onClick={fetchData}
            disabled={loading}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-xs font-mono cursor-pointer transition border border-white/5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-brand-accent" : ""}`} /> Sync Log
          </button>
        </div>

        {/* Data Display Panel Area */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-brand-dark/95">
          {loading && (
            <div className="h-full flex flex-col justify-center items-center text-white/40 animate-pulse font-mono text-xs">
              <RefreshCw className="w-6 h-6 animate-spin text-brand-accent mb-2" />
              <span>Querying database records from container...</span>
            </div>
          )}

          {!loading && (
            <div className="space-y-4">
              
              {/* NULL records check */}
              {activeTab === "leads" && leads.length === 0 && (
                <div className="py-20 text-center font-mono text-xs text-white/35">
                  <Database className="w-8 h-8 text-white/20 mx-auto mb-3" />
                  Currently 0 intake leads lodged. Fill out the "Free Growth Plan" form on the site to inspect commit pipelines!
                </div>
              )}

              {activeTab === "bookings" && bookings.length === 0 && (
                <div className="py-20 text-center font-mono text-xs text-white/35">
                  <Calendar className="w-8 h-8 text-white/20 mx-auto mb-3" />
                  Currently 0 strategy Consultation bookings lodged. Schedule a slot on the Booking calendar widget!
                </div>
              )}

              {activeTab === "audits" && audits.length === 0 && (
                <div className="py-20 text-center font-mono text-xs text-white/35">
                  <BarChart3 className="w-8 h-8 text-white/20 mx-auto mb-3" />
                  Currently 0 automatic AI Audits logged. Generate a report via the "Free AI Marketing Audit" tool above!
                </div>
              )}

              {/* RENDER LEADS TABLE */}
              {activeTab === "leads" && leads.length > 0 && (
                <div className="grid grid-cols-1 gap-4">
                  {leads.map((lead) => (
                    <div 
                      key={lead.id}
                      className="p-4 rounded-xl border border-white/5 bg-slate-900/60 flex flex-col sm:flex-row justify-between gap-4 text-xs font-sans"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-2 font-mono text-[10px]">
                          <span className="text-brand-accent font-bold">● NEW DIRECT LEAD</span>
                          <span className="text-white/30">| ID: {lead.id}</span>
                          <span className="text-white/30">| {new Date(lead.createdAt).toLocaleString()}</span>
                        </div>
                        <h4 className="text-sm font-extrabold text-white font-display">{lead.name}</h4>
                        <p className="text-white/60 mb-2">{lead.businessName} • {lead.industry}</p>
                        
                        <div className="flex flex-wrap gap-1.5 mt-2.5">
                          {lead.servicesRequired.map((srv, sidx) => (
                            <span key={sidx} className="bg-brand-purple/15 text-brand-accent px-2 py-0.5 rounded text-[10px] font-mono leading-none">
                              {srv}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t sm:border-t-0 sm:border-l border-white/5 pt-3 sm:pt-0 sm:pl-6 text-left shrink-0 font-mono text-[11px] flex flex-col justify-center space-y-1 text-white/70">
                        <p>📞 Phone: {lead.phone}</p>
                        <p>✉️ Email: {lead.email}</p>
                        {lead.websiteUrl && <p>🌐 Site: {lead.websiteUrl}</p>}
                        <p className="text-yellow-400 font-bold">💰 Budget: {lead.marketingBudget}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* RENDER BOOKINGS TABLE */}
              {activeTab === "bookings" && bookings.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {bookings.map((book) => (
                    <div 
                      key={book.id}
                      className="p-4 rounded-xl border border-white/5 bg-slate-900/60 font-sans text-xs flex flex-col justify-between h-fit"
                    >
                      <div>
                        <div className="flex justify-between font-mono text-[10px] text-white/30 mb-2">
                          <span>📅 BOOKING_COMMIT_OK</span>
                          <span>{new Date(book.createdAt).toLocaleTimeString()}</span>
                        </div>
                        <h4 className="text-sm font-bold text-white font-display mb-1">{book.name}</h4>
                        <p className="text-brand-accent font-semibold font-mono mb-3 uppercase tracking-wider text-[10px]">
                          ⚡ {book.service}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/5 font-mono text-[11px] space-y-1 text-white/70">
                        <p className="text-green-400 font-bold font-display text-xs mb-1">
                          🗓️ Slot: {book.date} @ {book.timeSlot.split(" - ")[0]}
                        </p>
                        <p>✉️ Email: {book.email}</p>
                        <p>📞 Contact: {book.phone}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* RENDER AUDITS TABLE */}
              {activeTab === "audits" && audits.length > 0 && (
                <div className="grid grid-cols-1 gap-4">
                  {audits.map((aud) => (
                    <div 
                      key={aud.id}
                      className="p-4 rounded-xl border border-white/5 bg-slate-900/60 font-sans text-xs flex flex-col sm:flex-row justify-between gap-4"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 font-mono text-[10px] text-white/35">
                          <span>🔍 COGNITIVE AUDIT INDEXED</span>
                          <span>| {new Date(aud.createdAt).toLocaleString()}</span>
                        </div>
                        <h4 className="text-sm font-bold text-white font-display">{aud.businessName}</h4>
                        <p className="text-brand-accent font-semibold text-[11px] font-mono mt-0.5">{aud.industry} ({aud.websiteUrl})</p>
                        
                        <p className="text-white/70 mt-2.5 font-sans leading-relaxed text-[11px] italic">
                          "{aud.result?.summary}"
                        </p>
                      </div>

                      <div className="border-t sm:border-t-0 sm:border-l border-white/5 pt-3 sm:pt-0 sm:pl-6 shrink-0 font-mono text-[10px] flex flex-col justify-center space-y-1.5 min-w-[200px] text-white/70">
                        <div className="flex justify-between">
                          <span>• Web Score:</span>
                          <span className="text-brand-accent font-bold font-mono">{aud.result?.websiteScore}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>• SEO Score:</span>
                          <span className="text-brand-purple font-bold font-mono">{aud.result?.seoScore}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>• Retainer/Funnel Score:</span>
                          <span className="text-emerald-400 font-bold font-mono">{aud.result?.marketingScore}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}
        </div>

        {/* Footer info panel status */}
        <div className="bg-slate-900 px-5 py-4 border-t border-white/10 flex items-center justify-between text-[10px] text-white/35 font-mono">
          <span>PORTAL ACTIVE: INWARD GATES_V2 // SECURITY_PASSED</span>
          <span>SYSTEM TIME: 2026-06-11 UTC</span>
        </div>

      </motion.div>
    </div>
  );
}
