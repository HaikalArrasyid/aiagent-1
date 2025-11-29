import React from 'react';
import { 
  Sparkles, Bot, Layers, ArrowRight, Layout, MessageCircle, Phone, 
  Check, Zap, BrainCircuit, CalendarClock, Share2 
} from 'lucide-react';
import GlassCard from './GlassCard';

interface LandingPageProps {
  onLogin: () => void;
  onSignup: () => void;
}

const WHATSAPP_URL = "https://wa.me/6281234567890?text=Hello%20METIC%20Team,%20I%20want%20to%20get%20in%20touch.";

const LandingPage: React.FC<LandingPageProps> = ({ onLogin, onSignup }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-slate-900/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-2xl tracking-tight">
            <span className="bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">METIC</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#" className="hover:text-white transition">Home</a>
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#how" className="hover:text-white transition">How it Works</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition flex items-center gap-1">
              <Phone size={14} /> Get in Touch
            </a>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={onLogin} className="text-sm font-medium hover:text-white text-white/70 transition">Sign In</button>
            <button onClick={onSignup} className="bg-white/10 hover:bg-white/20 border border-white/10 px-5 py-2 rounded-full text-sm font-medium backdrop-blur-sm transition">
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-pink-300 mb-6">
            <Sparkles size={14} />
            <span>AI Agent for Marketing Automation</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            AI Agent for Weekly <br /> Content Automation
          </h1>
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto">
            Let an AI Agent learn your brand voice, manage your knowledge base, and write your weekly social media content automatically.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={onSignup} className="group bg-white text-slate-900 px-8 py-3.5 rounded-full font-semibold text-base hover:bg-white/90 transition flex items-center gap-2">
              Start with your brand
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 rounded-full font-medium text-white/70 hover:bg-white/5 hover:text-white transition border border-transparent hover:border-white/10 flex items-center gap-2">
              <MessageCircle size={18} /> Get in Touch
            </a>
          </div>
        </div>

        {/* Mockup Card */}
        <div className="mt-20 max-w-5xl mx-auto relative group perspective-1000">
          <GlassCard className="p-2 bg-white/5 border-white/10 rounded-xl backdrop-blur-xl transform rotate-x-1 group-hover:rotate-x-0 transition-transform duration-700 ease-out">
            <div className="bg-slate-900/80 rounded-lg overflow-hidden border border-white/5 shadow-2xl">
              <div className="h-8 bg-white/5 border-b border-white/5 flex items-center gap-2 px-4">
                <div className="w-3 h-3 rounded-full bg-red-500/20" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                <div className="w-3 h-3 rounded-full bg-green-500/20" />
              </div>
              <div className="p-6 grid grid-cols-4 gap-6">
                 {/* Fake Sidebar */}
                 <div className="col-span-1 space-y-4 hidden md:block">
                    <div className="h-8 w-3/4 bg-white/10 rounded mb-6"></div>
                    {[1,2,3,4,5].map(i => <div key={i} className="h-6 w-full bg-white/5 rounded"></div>)}
                 </div>
                 {/* Fake Content */}
                 <div className="col-span-4 md:col-span-3 space-y-6">
                    <div className="flex justify-between">
                       <div className="h-10 w-1/3 bg-white/10 rounded"></div>
                       <div className="h-10 w-1/4 bg-pink-500/20 rounded"></div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                       <div className="h-32 bg-white/5 rounded-lg border border-white/5"></div>
                       <div className="h-32 bg-white/5 rounded-lg border border-white/5"></div>
                       <div className="h-32 bg-white/5 rounded-lg border border-white/5"></div>
                    </div>
                    <div className="space-y-3">
                       {[1,2,3].map(i => (
                          <div key={i} className="h-16 bg-white/5 rounded-lg flex items-center px-4 gap-4 border border-white/5">
                             <div className="w-8 h-8 rounded bg-white/10"></div>
                             <div className="h-4 w-1/2 bg-white/10 rounded"></div>
                          </div>
                       ))}
                    </div>
                 </div>
              </div>
            </div>
          </GlassCard>
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-pink-500/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
      </section>

      {/* Why This is Different */}
      <section id="features" className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
           <div className="text-center mb-16">
             <h2 className="text-3xl md:text-4xl font-bold mb-4">More than just a generator</h2>
             <p className="text-white/60 max-w-2xl mx-auto">Most AI tools just spit out text. METIC builds a knowledge base about your brand and proactively manages your schedule.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <GlassCard className="p-8 hoverEffect">
               <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center text-pink-400 mb-6">
                 <BrainCircuit size={24} />
               </div>
               <h3 className="text-xl font-bold mb-3">Brand Memory</h3>
               <p className="text-white/60 leading-relaxed">
                 It learns your tone, products, and policies. You don't need to re-prompt it every time.
               </p>
             </GlassCard>
             <GlassCard className="p-8 hoverEffect">
               <div className="w-12 h-12 bg-violet-500/20 rounded-xl flex items-center justify-center text-violet-400 mb-6">
                 <CalendarClock size={24} />
               </div>
               <h3 className="text-xl font-bold mb-3">Weekly Automation</h3>
               <p className="text-white/60 leading-relaxed">
                 One click generates a full week of content: Reels scripts, captions, and visual ideas.
               </p>
             </GlassCard>
             <GlassCard className="p-8 hoverEffect">
               <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 mb-6">
                 <Share2 size={24} />
               </div>
               <h3 className="text-xl font-bold mb-3">Campaign Aware</h3>
               <p className="text-white/60 leading-relaxed">
                 Launch products with a coherent narrative arc across multiple days, not just random posts.
               </p>
             </GlassCard>
           </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how" className="py-24 px-6 relative bg-white/5 border-y border-white/5">
         <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">How it works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
               {/* Connecting Line */}
               <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-pink-500/20 via-violet-500/20 to-blue-500/20"></div>

               <div className="relative text-center">
                  <div className="w-24 h-24 bg-slate-900 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 shadow-xl">
                     <span className="text-2xl font-bold bg-gradient-to-br from-white to-white/50 bg-clip-text text-transparent">1</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Setup Brand</h3>
                  <p className="text-white/60 text-sm">Input your website, category, and paste some example captions. AI analyzes your voice.</p>
               </div>
               <div className="relative text-center">
                  <div className="w-24 h-24 bg-slate-900 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 shadow-xl">
                     <span className="text-2xl font-bold bg-gradient-to-br from-white to-white/50 bg-clip-text text-transparent">2</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Add Knowledge</h3>
                  <p className="text-white/60 text-sm">Add FAQs, product lists, or notes. The agent stores this to ensure accuracy.</p>
               </div>
               <div className="relative text-center">
                  <div className="w-24 h-24 bg-slate-900 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 shadow-xl">
                     <span className="text-2xl font-bold bg-gradient-to-br from-white to-white/50 bg-clip-text text-transparent">3</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Auto-Generate</h3>
                  <p className="text-white/60 text-sm">Click "Generate Weekly Pack" and get 5-7 days of content in seconds.</p>
               </div>
            </div>
         </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-6">
         <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Simple Pricing</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
               <GlassCard className="p-8 flex flex-col">
                  <h3 className="text-lg font-medium text-white/70 mb-2">Starter</h3>
                  <div className="text-4xl font-bold mb-6">$0 <span className="text-lg font-normal text-white/40">/mo</span></div>
                  <ul className="space-y-4 mb-8 flex-1">
                     <li className="flex items-center gap-3 text-sm text-white/80"><Check size={16} className="text-green-400"/> 1 Brand Identity</li>
                     <li className="flex items-center gap-3 text-sm text-white/80"><Check size={16} className="text-green-400"/> 3 Weekly Posts</li>
                     <li className="flex items-center gap-3 text-sm text-white/80"><Check size={16} className="text-green-400"/> Basic Analysis</li>
                  </ul>
                  <button onClick={onSignup} className="w-full py-3 rounded-lg border border-white/20 hover:bg-white/5 transition font-medium">Get Started</button>
               </GlassCard>

               <GlassCard className="p-8 flex flex-col relative border-pink-500/50 shadow-pink-900/20">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-pink-500 to-violet-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Most Popular</div>
                  <h3 className="text-lg font-medium text-white/70 mb-2">Pro Agent</h3>
                  <div className="text-4xl font-bold mb-6">$29 <span className="text-lg font-normal text-white/40">/mo</span></div>
                  <ul className="space-y-4 mb-8 flex-1">
                     <li className="flex items-center gap-3 text-sm text-white/80"><Check size={16} className="text-pink-400"/> 3 Brand Identities</li>
                     <li className="flex items-center gap-3 text-sm text-white/80"><Check size={16} className="text-pink-400"/> Unlimited Posts</li>
                     <li className="flex items-center gap-3 text-sm text-white/80"><Check size={16} className="text-pink-400"/> Campaign Builder</li>
                     <li className="flex items-center gap-3 text-sm text-white/80"><Check size={16} className="text-pink-400"/> Knowledge Base</li>
                  </ul>
                  <button onClick={onSignup} className="w-full py-3 rounded-lg bg-white text-slate-900 hover:bg-white/90 transition font-bold">Start Free Trial</button>
               </GlassCard>

               <GlassCard className="p-8 flex flex-col">
                  <h3 className="text-lg font-medium text-white/70 mb-2">Agency</h3>
                  <div className="text-4xl font-bold mb-6">$99 <span className="text-lg font-normal text-white/40">/mo</span></div>
                  <ul className="space-y-4 mb-8 flex-1">
                     <li className="flex items-center gap-3 text-sm text-white/80"><Check size={16} className="text-green-400"/> 10 Brands</li>
                     <li className="flex items-center gap-3 text-sm text-white/80"><Check size={16} className="text-green-400"/> Team Collaboration</li>
                     <li className="flex items-center gap-3 text-sm text-white/80"><Check size={16} className="text-green-400"/> API Access</li>
                  </ul>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-full py-3 rounded-lg border border-white/20 hover:bg-white/5 transition font-medium flex items-center justify-center gap-2">
                     Contact Sales
                  </a>
               </GlassCard>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-slate-950 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
             <span className="w-8 h-8 bg-gradient-to-br from-pink-500 to-violet-600 rounded-lg flex items-center justify-center text-white">M</span>
             <span>METIC AI</span>
          </div>
          <div className="text-white/40 text-sm">
            © 2024 METIC AI. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm text-white/60">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;