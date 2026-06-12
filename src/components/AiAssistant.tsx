import React, { useState, useEffect, useRef } from "react";
import { MessageSquareCode, X, Send, Bot, User, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ChatMessage } from "../types";

export function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init_msg",
      sender: "assistant",
      text: "👋 Hello! I am your GrowthPilot AI Co-Architect. I can estimate project setups, outline SEO search velocities, or review brand packages. What is your current business objective?",
      timestamp: new Date().toISOString()
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll messages list
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `chat_${Date.now()}`,
      sender: "user",
      text: userInput.trim(),
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setUserInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: messages, // Send history context
          userMessage: userMsg.text
        })
      });

      if (!response.ok) {
        throw new Error("Chat api failed.");
      }

      const data = await response.json();
      const assistantMsg: ChatMessage = {
        id: `chat_g_${Date.now()}`,
        sender: "assistant",
        text: data.text || "I was unable to compile a smart roadmap answer. Please book a physical Consultation!",
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch {
      // Offline fallback
      const assistantMsg: ChatMessage = {
        id: `chat_f_${Date.now()}`,
        sender: "assistant",
        text: "I am having temporary latency reaching our Gemini server nodes. However, our base plans range from ₹24,999+ (Starter Web) to leading monthly retainers. How can we expand your leads target?",
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, assistantMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="ai-assistant-wrapper" className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        
        {/* Expanded Chat Drawer */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="w-[90vw] sm:w-[380px] h-[500px] glass-card rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col justify-between mb-4 glow-box-purple"
          >
            {/* Header branding */}
            <div className="bg-gradient-to-r from-brand-purple to-slate-900 border-b border-white/10 p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-brand-accent/15 flex items-center justify-center text-brand-accent border border-brand-accent/25 animate-pulse">
                  <Bot className="w-4 h-4 text-brand-accent" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-white font-display">GrowthPilot Agent</h4>
                  <span className="text-[9px] font-mono uppercase text-brand-accent tracking-widest font-black block leading-none">GPT_PILOT_active</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/60 hover:text-white p-1 rounded-full cursor-pointer"
                aria-label="Close Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Conversation Log logs list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-brand-dark/95">
              {messages.map((m) => {
                const isAssistant = m.sender === "assistant";
                return (
                  <div 
                    key={m.id}
                    className={`flex items-start gap-2 max-w-[85%] ${isAssistant ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[10px] borer ${
                      isAssistant 
                        ? "bg-brand-purple/20 text-brand-accent border-brand-purple/20" 
                        : "bg-white/5 text-white border-white/5"
                    }`}>
                      {isAssistant ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                    </div>
                    <div className={`rounded-xl p-3 text-xs leading-relaxed font-sans ${
                      isAssistant
                        ? "bg-white/5 text-white/90 border border-white/5"
                        : "bg-brand-purple text-white"
                    }`}>
                      <p className="whitespace-pre-line">{m.text}</p>
                    </div>
                  </div>
                );
              })}
              
              {loading && (
                <div className="flex items-center gap-2 text-white/50 text-[10px] font-mono mr-auto max-w-[80%] bg-white/5 border border-white/5 p-2 rounded-xl">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-brand-accent" />
                  <span>Growth Architect is thinking...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Entry input panel field */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-white/5 bg-brand-dark/90 flex items-center gap-2">
              <input 
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Ask pricing, services, strategy tips..."
                className="flex-1 bg-white/5 border border-white/10 hover:border-white/15 focus:border-brand-accent rounded-xl px-3 py-2.5 text-white text-xs outline-none transition"
              />
              <button
                type="submit"
                disabled={loading || !userInput.trim()}
                className="w-10 h-10 rounded-xl bg-gradient-to-r from-brand-purple to-purple-600 hover:from-purple-600 hover:to-indigo-500 text-white flex items-center justify-center transition shrink-0 cursor-pointer disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating launcher launcher icon toggle */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-brand-purple to-purple-700 text-white shadow-xl flex items-center justify-center z-10 cursor-pointer hover:shadow-brand-purple/40 hover:scale-105 transition"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open AI growth assistant chat"
      >
        {isOpen ? <X className="w-6 h-6 animate-pulse" /> : <MessageSquareCode className="w-6.5 h-6.5 text-white" />}
      </motion.button>
    </div>
  );
}
