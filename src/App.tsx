import { useState } from "react";
import { Header } from "./components/Header";
import { PromoBanner } from "./components/PromoBanner";
import { Hero } from "./components/Hero";
import { Trust } from "./components/Trust";
import { Services } from "./components/Services";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Industries } from "./components/Industries";
import { Portfolio } from "./components/Portfolio";
import { AuditTool } from "./components/AuditTool";
import { Testimonials } from "./components/Testimonials";
import { Pricing } from "./components/Pricing";
import { Blog } from "./components/Blog";
import { LeadForm } from "./components/LeadForm";
import { Booking } from "./components/Booking";
import { Contact } from "./components/Contact";
import { AiAssistant } from "./components/AiAssistant";
import { AdminConsole } from "./components/AdminConsole";

import { 
  Phone, Calendar, MessageCircle, Github, Twitter, Linkedin, 
  ArrowUp, Rocket, Shield, MapPin, Mail, ChevronUp 
} from "lucide-react";
import { AnimatePresence } from "motion/react";

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans antialiased relative selection:bg-brand-purple selection:text-white">
      
      {/* Promo banner at topmost level */}
      <PromoBanner />

      {/* Sticky glassmorphism header navigation */}
      <Header onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Hero presentation with traffic analytics */}
      <Hero />

      {/* Proof of trust indices and brand names scroller */}
      <Trust />

      {/* Categorized expandable growth services */}
      <Services />

      {/* Side-by-side comparison traditional vs GrowthPilot */}
      <WhyChooseUs />

      {/* Localized Pune, Mumbai & Bangalore focus served industries map */}
      <Industries />

      {/* Showcase project portfolios challenges and ROI logs */}
      <Portfolio />

      {/* Real-time server-side Gemini powered website audit analysis */}
      <AuditTool />

      {/* Multi-item sliding ratings validation block */}
      <Testimonials />

      {/* Bullet prices cards and mix-and-match interactive calculator */}
      <Pricing />

      {/* Static resource learning directory */}
      <Blog />

      {/* Step marketing lead intake forms posting to server models */}
      <LeadForm />

      {/* Indian booking timezone slots calendar */}
      <Booking />

      {/* Local office details and vector maps outlines */}
      <Contact />

      {/* Luxury Footer Layout Sitemap */}
      <footer className="bg-slate-950 text-white pt-16 pb-12 border-t border-white/5 relative z-10 selection:bg-brand-accent selection:text-brand-dark">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 to-slate-950 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 items-start pb-12 border-b border-white/5">
            
            {/* Branding detail */}
            <div className="lg:col-span-2 space-y-4">
              <div onClick={() => scrollToId("hero")} className="flex items-center gap-2 cursor-pointer group w-fit">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-purple to-brand-accent flex items-center justify-center text-white font-bold text-lg">
                  <Rocket className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <span className="text-lg font-bold tracking-tight text-white font-display">
                    GrowthPilot<span className="text-brand-accent">AI</span>
                  </span>
                  <span className="block text-[8px] text-white/50 tracking-widest uppercase font-mono leading-none">
                    Next-Gen Scale
                  </span>
                </div>
              </div>
              <p className="text-xs text-white/50 leading-relaxed font-sans max-w-sm">
                GrowthPilot AI is a premier, full-service digital growth agency operating throughout Pune, Mumbai, Bangalore, and Indian corridors, delivering blazing-fast React code, automated WhatsApp qualifying bots, and hyper-targeted paid marketing funnels.
              </p>
              <div className="flex gap-3 pt-2 text-white/40">
                <a href="#" className="hover:text-brand-accent transition" aria-label="Twitter link"><Twitter className="w-4.5 h-4.5" /></a>
                <a href="#" className="hover:text-brand-accent transition" aria-label="LinkedIn link"><Linkedin className="w-4.5 h-4.5" /></a>
                <a href="#" className="hover:text-brand-accent transition" aria-label="GitHub link"><Github className="w-4.5 h-4.5" /></a>
              </div>
            </div>

            {/* Sitemap Column 1 */}
            <div>
              <h4 className="text-xs uppercase tracking-wider font-mono font-bold text-white/80 mb-4">Focus Offerings</h4>
              <ul className="space-y-2.5 text-xs text-white/55 font-sans">
                <li><button onClick={() => scrollToId("services")} className="hover:text-white cursor-pointer transition">Website React Dev</button></li>
                <li><button onClick={() => scrollToId("services")} className="hover:text-white cursor-pointer transition">iOS & Android Apps</button></li>
                <li><button onClick={() => scrollToId("services")} className="hover:text-white cursor-pointer transition">AI Solutions & Support</button></li>
                <li><button onClick={() => scrollToId("services")} className="hover:text-white cursor-pointer transition">Hyperlocal Page SEO</button></li>
                <li><button onClick={() => scrollToId("services")} className="hover:text-white cursor-pointer transition">Performance Ads</button></li>
              </ul>
            </div>

            {/* Sitemap Column 2 */}
            <div>
              <h4 className="text-xs uppercase tracking-wider font-mono font-bold text-white/80 mb-4">Quick Sitemap</h4>
              <ul className="space-y-2.5 text-xs text-white/55 font-sans">
                <li><button onClick={() => scrollToId("services")} className="hover:text-white cursor-pointer transition">Expandable Services</button></li>
                <li><button onClick={() => scrollToId("why-choose-us")} className="hover:text-white cursor-pointer transition">Our Versatility</button></li>
                <li><button onClick={() => scrollToId("portfolio")} className="hover:text-white cursor-pointer transition">Case Studies Proof</button></li>
                <li><button onClick={() => scrollToId("pricing")} className="hover:text-white cursor-pointer transition">Flexible Bundles</button></li>
                <li><button onClick={() => scrollToId("blog")} className="hover:text-white cursor-pointer transition">Educational Blogs</button></li>
              </ul>
            </div>

            {/* Sitemap Column 3 */}
            <div>
              <h4 className="text-xs uppercase tracking-wider font-mono font-bold text-white/80 mb-4">Connect Hub</h4>
              <ul className="space-y-2.5 text-xs text-white/55 font-sans">
                <li><button onClick={() => scrollToId("booking")} className="hover:text-white cursor-pointer transition">Book Strategy Call</button></li>
                <li><button onClick={() => scrollToId("contact")} className="hover:text-white cursor-pointer transition">Office GPS Route</button></li>
                <li><button onClick={() => setIsAdminOpen(true)} className="hover:text-white cursor-pointer transition font-mono text-[10px] text-brand-accent">💻 Database Dashboard</button></li>
                <li className="text-[10px] text-white/40 block leading-tight pt-2">
                  📞 +91 9503255226
                </li>
                <li className="text-[10px] text-white/40 block leading-tight">
                  ✉️ ahirrao.vaibhav@gmail.com
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Copyright segment */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/40 font-mono gap-4">
            <p>© {new Date().getFullYear()} GrowthPilot AI Agency. Certified local scale parameters validated across India.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition">Privacy Guidelines</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition">Service Master Agreement</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Persistent floating buttons: WhatsApp, Call, Book Consultation (Anchored bottom-left to prevent chat Assistant overlay conflicts) */}
      <div id="persistent-floaters" className="fixed bottom-6 left-6 z-50 flex flex-col gap-2.5 select-none md:flex-row">
        
        {/* WhatsApp Chat floater */}
        <a
          href="https://wa.me/919503255226"
          target="_blank"
          rel="noopener noreferrer"
          className="w-11 h-11 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg transition duration-200 cursor-pointer"
          title="WhatsApp Quick chat with Growth Architect"
        >
          <MessageCircle className="w-5 h-5 fill-white text-green-500 stroke-[1.5]" />
        </a>

        {/* Support Phone Floater */}
        <a
          href="tel:+919503255226"
          className="w-11 h-11 bg-slate-900 border border-white/10 hover:bg-slate-800 text-white rounded-full flex items-center justify-center shadow-lg transition duration-200 cursor-pointer"
          title="Call Principal Office in Hinjewadi Phase 3"
        >
          <Phone className="w-4.5 h-4.5 text-brand-accent" />
        </a>

        {/* Appointment scheduler trigger floater */}
        <button
          onClick={() => scrollToId("booking")}
          className="px-4 py-2.5 bg-gradient-to-r from-brand-purple to-purple-700 text-white text-[11px] font-bold rounded-full shadow-lg transition duration-200 flex items-center gap-1.5 hover:shadow-brand-purple/20 cursor-pointer"
          title="Secure Strategy Session Slots"
        >
          <Calendar className="w-3.5 h-3.5" /> Book Consultation
        </button>
      </div>

      {/* Floating conversational chatbot assistant (Anchored bottom-right) */}
      <AiAssistant />

      {/* Gated Backoffice Admin lead log portal panel overlay */}
      <AnimatePresence>
        {isAdminOpen && (
          <AdminConsole onClose={() => setIsAdminOpen(false)} />
        )}
      </AnimatePresence>

    </div>
  );
}
