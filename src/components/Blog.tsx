import { useState } from "react";
import { Clock, BookOpen, ArrowRight, Bookmark, Tag, User2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BlogPost {
  title: string;
  category: "AI Marketing" | "SEO" | "Google Ads" | "Social Media Marketing" | "Lead Generation" | "Website Optimization" | "Business Growth";
  readTime: string;
  publishDate: string;
  snippet: string;
  body: string;
}

export function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [filterCat, setFilterCat] = useState<string>("All");

  const posts: BlogPost[] = [
    {
      title: "How to Integrate AI Chatbots to Qualify Local Inbound Traffic",
      category: "AI Marketing",
      readTime: "6 Min Read",
      publishDate: "June 08, 2026",
      snippet: "Discover how deploying automated LLM routing hooks on WhatsApp and landing pages improves conversion velocities across hospitals and local clinics.",
      body: "Modern local clinics, restaurants, and schools lose up to 35% of high intent buyers during out-of-work hours (10:00 PM to 8:00 AM). Propping up standard static contact sheets forces customers to look elsewhere. In this guide, we break down how to hook lightweight LLM prompts to WhatsApp APIs, verifying budgets automatically, parsing user concerns, and scheduling priority Consultations during late nights."
    },
    {
      title: "Mastering Map Citations: Ranking First Page in Mumbai and Pune",
      category: "SEO",
      readTime: "8 Min Read",
      publishDate: "May 25, 2026",
      snippet: "Step-by-step local search procedures explaining how review velocity and structured address schema claiming outrank broad competitors on maps.",
      body: "Map searches command over 68% of commercial buyer clicks in metros like Pune, Mumbai, and Bangalore. Simply having a Google Business Profile is no longer sufficient. You must maintain local review velocity, implement precise postal schema on your web's footer, target geo-centric landing clusters, and respond to maps queries in under 5 minutes to stay pinned at the top."
    },
    {
      title: "Avoid These 5 Expensive Google Campaign Pitfalls in 2026",
      category: "Google Ads",
      readTime: "5 Min Read",
      publishDate: "April 12, 2026",
      snippet: "Are your ad budgets running on default keywords? Read why choosing localized exact phrases prevents waste and escalates client conversions.",
      body: "Marketing teams often enable default 'Broad Match' configurations inside Google Ads, allowing Google to display advertisements for non-buying search phrases. Outlining exact match keyword clusters, crafting localized negative lists weekly, optimizing mobile landing page loading velocities to sub-1.5s, and attaching real conversion pixels represent critical steps to scale campaigns to 5x ROI."
    },
    {
      title: "Why Website Performance Speed represents 80% of Ad Conversion Success",
      category: "Website Optimization",
      readTime: "7 Min Read",
      publishDate: "March 18, 2026",
      snippet: "Every millisecond slowdown costs conversions. Read how static React code compiles to target 95+ Lighthouse scores to block mobile checkout abandons.",
      body: "Modern mobile browsers possess low tolerance for layout fumbles. If your page takes over 3 seconds to render interactive content, over 40% of ad click traffic returns back. Static site generators, local micro-caching, compressing media assets to modern WebP equivalents, and stripping unneeded tracking pixels allow modern agencies to build blazing-fast landing funnels scaling client checkouts."
    }
  ];

  const categories = ["All", "AI Marketing", "SEO", "Google Ads", "Social Media Marketing", "Lead Generation", "Website Optimization", "Business Growth"];

  const filteredPosts = filterCat === "All"
    ? posts
    : posts.filter(p => p.category === filterCat);

  return (
    <section id="blog" className="py-20 sm:py-28 bg-brand-dark/95 border-t border-white/5 relative">
      <div className="absolute inset-0 bg-radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops)) from-indigo-950/20 via-brand-dark to-slate-950 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-accent font-mono text-[10px] font-black uppercase tracking-[0.25em] bg-brand-accent/10 px-3.5 py-1.5 rounded-full border border-brand-accent/20 inline-block mb-4">
            RESOURCES & INSIGHTS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[56px] font-black text-white uppercase tracking-tighter leading-[0.95] mb-4">
            SEO Ready <span className="bg-gradient-to-r from-brand-accent via-brand-purple to-brand-accent bg-clip-text text-transparent font-black">Agency Guides</span>
          </h2>
          <p className="text-sm text-slate-400 font-sans">
            Level-up your knowledge. We write advanced tactical procedures covering modern search, paid channels, and programmatic automations weekly.
          </p>

          {/* Categories Tab Pill slider */}
          <div className="flex flex-wrap justify-center gap-1.5 mt-8 max-w-2xl mx-auto">
            {categories.slice(0, 5).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCat(cat)}
                className={`px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition cursor-pointer border ${
                  filterCat === cat
                    ? "bg-brand-purple/20 border-brand-purple/50 text-white shadow"
                    : "text-slate-400 hover:text-white hover:bg-white/5 border-transparent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog items grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPosts.map((post, idx) => (
            <div 
              key={idx}
              className="glass-card rounded-2xl border border-white/10 hover:border-white/20 hover:-translate-y-1 transition duration-300 flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-white/40 mb-4 pb-3 border-b border-white/5">
                  <span className="text-brand-accent uppercase font-black flex items-center gap-1">
                    <Tag className="w-3 h-3 text-brand-accent" /> {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {post.readTime}
                  </span>
                </div>

                <h3 
                  onClick={() => setSelectedPost(post)}
                  className="text-sm sm:text-base font-black text-white uppercase tracking-tight mb-3 line-clamp-2 hover:text-brand-accent transition cursor-pointer"
                >
                  {post.title}
                </h3>
                
                <p className="text-xs text-white/55 font-sans leading-relaxed mb-6 line-clamp-3">
                  {post.snippet}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                <span className="text-[10px] font-mono text-white/35">{post.publishDate}</span>
                <button
                  onClick={() => setSelectedPost(post)}
                  className="flex items-center gap-1 text-[11px] font-bold text-brand-accent hover:text-white transition cursor-pointer"
                >
                  Read Guide <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Embedded modal guide view drawer */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm cursor-pointer"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative w-full max-w-xl glass-card rounded-2xl border border-white/10 p-6 sm:p-8 shadow-2xl z-20 max-h-[90vh] overflow-y-auto glow-box-purple"
            >
              <div className="absolute top-0 right-0 p-4">
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="text-white/40 hover:text-white p-1 rounded-full text-xs cursor-pointer"
                >
                  ✕ Close Guide
                </button>
              </div>

              <div className="flex items-center gap-3 text-[11px] font-mono text-white/40 mb-4">
                <span className="text-brand-accent uppercase font-bold">{selectedPost.category}</span>
                <span>•</span>
                <span>{selectedPost.readTime}</span>
                <span>•</span>
                <span>{selectedPost.publishDate}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display leading-snug mb-6">
                {selectedPost.title}
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-white/85 font-sans leading-relaxed border-t border-white/5 pt-4 pl-1">
                {selectedPost.body.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="bg-white/5 rounded-xl p-4 border border-white/5 mt-8 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-white/70">
                  <User2 className="w-4 h-4 text-brand-accent" />
                  <span>GrowthPilot Editorial Team</span>
                </div>
                <button
                  onClick={() => {
                    setSelectedPost(null);
                    const bookSec = document.getElementById("booking");
                    if (bookSec) bookSec.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-xs font-bold text-brand-purple hover:text-white transition cursor-pointer"
                >
                  Book Free In-house Session
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
