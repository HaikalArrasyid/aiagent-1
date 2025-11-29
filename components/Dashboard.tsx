import React, { useState } from 'react';
import { 
  LayoutDashboard, Sparkles, BookOpen, Calendar, 
  BarChart2, Settings, Megaphone, LogOut, CheckCircle2,
  ChevronRight, Plus, Search, Edit2, Trash2, X, MessageCircle
} from 'lucide-react';
import GlassCard from './GlassCard';
import { DashboardView, BrandProfile, ContentItem, KnowledgeItem, Campaign } from '../types';
import { analyzeBrandVoice, generateWeeklyContent, refineCaption, generateCampaign } from '../services/geminiService';

// --- Sub-components (Inline for XML efficiency, usually separate files) ---

const BrandSetupView = ({ brand, onUpdate }: { brand: BrandProfile, onUpdate: (b: BrandProfile) => void }) => {
  const [form, setForm] = useState({
    name: brand.name,
    category: brand.category,
    description: brand.description,
    samples: brand.samples || ''
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    const result = await analyzeBrandVoice(form.name, form.category, form.description, form.samples);
    onUpdate({ ...brand, ...form, voiceSummary: result.summary, keywords: result.keywords });
    setIsAnalyzing(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Brand Identity</h2>
        <div className="space-y-4">
          <input 
            className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white" 
            placeholder="Brand Name" 
            value={form.name} 
            onChange={e => setForm({...form, name: e.target.value})}
          />
          <div className="grid grid-cols-2 gap-4">
            <select 
              className="bg-white/5 border border-white/10 rounded-lg p-3 text-white"
              value={form.category}
              onChange={e => setForm({...form, category: e.target.value})}
            >
              <option value="SaaS">SaaS</option>
              <option value="Fashion">Fashion</option>
              <option value="F&B">Food & Beverage</option>
              <option value="Skincare">Skincare</option>
              <option value="Personal Brand">Personal Brand</option>
            </select>
          </div>
          <textarea 
            className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white h-24" 
            placeholder="Describe your brand in 2-3 sentences..."
            value={form.description}
            onChange={e => setForm({...form, description: e.target.value})}
          />
          <textarea 
            className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white h-24" 
            placeholder="Paste 2-3 example captions to learn tone..."
            value={form.samples}
            onChange={e => setForm({...form, samples: e.target.value})}
          />
          <button 
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2.5 rounded-lg font-medium transition w-full flex justify-center"
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze Brand Voice'}
          </button>
        </div>
      </div>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">AI Analysis</h2>
        <GlassCard className="p-6 min-h-[400px]">
          <h3 className="text-lg font-semibold mb-2 text-pink-300">Brand Voice Summary</h3>
          <p className="text-white/80 leading-relaxed mb-6">{brand.voiceSummary || 'No analysis yet. Fill the form and click Analyze.'}</p>
          
          <h3 className="text-lg font-semibold mb-2 text-violet-300">Core Keywords</h3>
          <div className="flex flex-wrap gap-2">
            {brand.keywords?.map((k, i) => (
              <span key={i} className="bg-white/10 px-3 py-1 rounded-full text-sm border border-white/5">{k}</span>
            )) || <span className="text-white/40 italic">Keywords will appear here</span>}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

const WeeklyGeneratorView = ({ brand, knowledge }: { brand: BrandProfile, knowledge: KnowledgeItem[] }) => {
  const [config, setConfig] = useState({ days: 5, platform: 'Instagram', objective: 'Awareness' });
  const [content, setContent] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [refinePrompt, setRefinePrompt] = useState('');

  const generate = async () => {
    setLoading(true);
    // Convert knowledge base to a simple string context
    const context = knowledge.map(k => `${k.type}: ${k.title} - ${k.content}`).join('\n');
    const res = await generateWeeklyContent(brand, config.days, config.platform, config.objective, context);
    setContent(res);
    setLoading(false);
  };

  const handleRefine = async (id: string) => {
    if(!refinePrompt) return;
    const item = content.find(c => c.id === id);
    if(item) {
       // Optimistic
       const original = item.caption;
       setEditingId(null);
       const newCaption = await refineCaption(original, refinePrompt, brand.tone);
       setContent(prev => prev.map(c => c.id === id ? {...c, caption: newCaption} : c));
       setRefinePrompt('');
    }
  };

  return (
    <div className="space-y-6">
      <GlassCard className="p-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-xs text-white/50 mb-1">Posts</label>
            <select 
              className="bg-white/5 border border-white/10 rounded-lg p-2 text-white w-24"
              value={config.days} onChange={e => setConfig({...config, days: Number(e.target.value)})}
            >
              <option value="3">3 Days</option>
              <option value="5">5 Days</option>
              <option value="7">7 Days</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-white/50 mb-1">Platform</label>
            <select 
              className="bg-white/5 border border-white/10 rounded-lg p-2 text-white w-32"
              value={config.platform} onChange={e => setConfig({...config, platform: e.target.value})}
            >
              <option>Instagram</option>
              <option>TikTok</option>
              <option>LinkedIn</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-white/50 mb-1">Objective</label>
            <select 
              className="bg-white/5 border border-white/10 rounded-lg p-2 text-white w-32"
              value={config.objective} onChange={e => setConfig({...config, objective: e.target.value})}
            >
              <option>Awareness</option>
              <option>Sales</option>
              <option>Education</option>
            </select>
          </div>
          <button 
            onClick={generate} 
            disabled={loading}
            className="bg-white text-purple-900 px-6 py-2 rounded-lg font-semibold hover:bg-white/90 transition ml-auto flex items-center gap-2"
          >
            {loading ? <Sparkles className="animate-spin" size={18} /> : <Sparkles size={18} />}
            Generate Pack
          </button>
        </div>
      </GlassCard>

      <div className="space-y-4">
        {content.map((item, idx) => (
          <GlassCard key={item.id} className="p-5 flex gap-6 hover:bg-white/5 transition group">
            <div className="w-16 h-16 bg-white/5 rounded-xl flex flex-col items-center justify-center text-center shrink-0 border border-white/5">
              <span className="text-xs text-white/40 uppercase">Day</span>
              <span className="text-xl font-bold">{idx + 1}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-pink-500/20 text-pink-300 text-xs px-2 py-0.5 rounded border border-pink-500/20">{item.type}</span>
                <h4 className="font-semibold truncate">{item.title}</h4>
              </div>
              <p className="text-sm text-white/70 line-clamp-2 mb-3">{item.caption}</p>
              
              {/* Visual Prompt Hint */}
              <div className="text-xs text-white/30 italic flex gap-2 items-center">
                 <Search size={12} /> Visual Idea: {item.visualPrompt.substring(0, 50)}...
              </div>

              {/* Actions */}
              <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => setEditingId(item.id)}
                  className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded text-white transition"
                >
                  Refine Caption
                </button>
              </div>
            </div>

            {/* Modal for refinement */}
            {editingId === item.id && (
              <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm z-20 flex items-center justify-center p-4 rounded-2xl">
                <div className="w-full max-w-lg space-y-4">
                  <h4 className="font-bold">Refine Content</h4>
                  <p className="text-sm text-white/60">Tell AI how to improve this caption.</p>
                  <input 
                    autoFocus
                    className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white"
                    placeholder="Make it shorter, add emojis, make it funnier..."
                    value={refinePrompt}
                    onChange={e => setRefinePrompt(e.target.value)}
                  />
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setEditingId(null)} className="px-4 py-2 text-sm hover:text-white text-white/60">Cancel</button>
                    <button onClick={() => handleRefine(item.id)} className="px-4 py-2 bg-pink-500 rounded-lg text-sm font-medium">Update</button>
                  </div>
                </div>
              </div>
            )}
          </GlassCard>
        ))}
        {content.length === 0 && !loading && (
          <div className="text-center py-20 text-white/30">
            <Sparkles className="mx-auto mb-4 opacity-50" size={48} />
            <p>Ready to generate content for {brand.name}</p>
          </div>
        )}
      </div>
    </div>
  );
};

const KnowledgeBaseView = ({ knowledge, setKnowledge }: { knowledge: KnowledgeItem[], setKnowledge: React.Dispatch<React.SetStateAction<KnowledgeItem[]>> }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [newItem, setNewItem] = useState({ title: '', type: 'Note' as any, content: '' });

  const add = () => {
    if(!newItem.title) return;
    setKnowledge([...knowledge, { ...newItem, id: Date.now().toString(), date: new Date().toISOString().split('T')[0] }]);
    setIsOpen(false);
    setNewItem({ title: '', type: 'Note', content: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Knowledge Base</h2>
        <button onClick={() => setIsOpen(true)} className="bg-white/10 hover:bg-white/20 border border-white/10 px-4 py-2 rounded-lg flex items-center gap-2 transition">
          <Plus size={18} /> Add New
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {knowledge.map(k => (
          <GlassCard key={k.id} className="p-5 hover:bg-white/5 cursor-pointer group">
            <div className="flex justify-between items-start mb-3">
              <span className={`text-xs px-2 py-1 rounded border ${k.type === 'FAQ' ? 'bg-blue-500/20 border-blue-500/20 text-blue-300' : 'bg-purple-500/20 border-purple-500/20 text-purple-300'}`}>
                {k.type}
              </span>
              <button onClick={() => setKnowledge(knowledge.filter(x => x.id !== k.id))} className="text-white/20 hover:text-red-400 opacity-0 group-hover:opacity-100 transition"><Trash2 size={14} /></button>
            </div>
            <h4 className="font-semibold mb-2">{k.title}</h4>
            <p className="text-sm text-white/60 line-clamp-3">{k.content}</p>
          </GlassCard>
        ))}
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <GlassCard className="w-full max-w-lg p-6 bg-slate-900">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold">Add Knowledge</h3>
              <button onClick={() => setIsOpen(false)}><X size={20} className="text-white/50" /></button>
            </div>
            <div className="space-y-4">
              <input 
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3"
                placeholder="Title (e.g., Return Policy)"
                value={newItem.title} onChange={e => setNewItem({...newItem, title: e.target.value})}
              />
              <select 
                 className="w-full bg-white/5 border border-white/10 rounded-lg p-3"
                 value={newItem.type} onChange={e => setNewItem({...newItem, type: e.target.value as any})}
              >
                <option value="Note">General Note</option>
                <option value="FAQ">FAQ</option>
                <option value="Product">Product Info</option>
              </select>
              <textarea 
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 h-32"
                placeholder="Content details..."
                value={newItem.content} onChange={e => setNewItem({...newItem, content: e.target.value})}
              />
              <button onClick={add} className="w-full bg-white text-slate-900 font-bold py-3 rounded-lg hover:bg-white/90">Add to Knowledge Base</button>
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
};

// --- Main Dashboard Shell ---

interface DashboardProps {
  onLogout: () => void;
}

const mockBrandInitial: BrandProfile = {
  id: '1',
  name: 'Lumina Tech',
  category: 'SaaS',
  tone: 'Professional & Innovative',
  targetAudience: 'Tech startups, Founders',
  description: 'AI-driven productivity tools for remote teams.',
  voiceSummary: 'Confident, forward-thinking, and minimal. Uses short sentences.',
  keywords: ['Efficient', 'Smart', 'Future', 'Clean']
};

const WHATSAPP_URL = "https://wa.me/6281234567890?text=Hello%20METIC%20Team,%20I%20need%20operational%20support.";

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [currentView, setCurrentView] = useState<DashboardView>(DashboardView.OVERVIEW);
  const [brand, setBrand] = useState<BrandProfile>(mockBrandInitial);
  const [knowledge, setKnowledge] = useState<KnowledgeItem[]>([
    { id: '1', title: 'Pricing 2024', type: 'Note', content: '$29/mo Starter, $99/mo Pro', date: '2023-12-01' },
    { id: '2', title: 'Refund Policy', type: 'FAQ', content: '30-day money back guarantee', date: '2023-11-15' }
  ]);

  const SidebarItem = ({ icon: Icon, label, view }: { icon: any, label: string, view: DashboardView }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`
        w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all mb-1
        ${currentView === view 
          ? 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-white border border-white/10' 
          : 'text-white/60 hover:text-white hover:bg-white/5'}
      `}
    >
      <Icon size={18} />
      <span className="font-medium text-sm">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-slate-900/50 backdrop-blur-3xl">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-slate-900/50 flex flex-col p-4 hidden md:flex">
        <div className="mb-8 px-4 flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-violet-600 rounded-lg flex items-center justify-center font-bold text-white">M</div>
          <span className="font-bold text-lg tracking-tight">METIC AI</span>
        </div>
        
        <div className="flex-1 overflow-y-auto space-y-6">
          <div>
            <p className="px-4 text-xs font-semibold text-white/30 uppercase tracking-wider mb-2">Agent</p>
            <SidebarItem icon={LayoutDashboard} label="Overview" view={DashboardView.OVERVIEW} />
            <SidebarItem icon={Edit2} label="Brand Voice" view={DashboardView.BRAND} />
            <SidebarItem icon={BookOpen} label="Knowledge Base" view={DashboardView.KNOWLEDGE} />
          </div>
          <div>
            <p className="px-4 text-xs font-semibold text-white/30 uppercase tracking-wider mb-2">Create</p>
            <SidebarItem icon={Sparkles} label="Weekly Generator" view={DashboardView.WEEKLY} />
            <SidebarItem icon={Megaphone} label="Campaigns" view={DashboardView.CAMPAIGN} />
            <SidebarItem icon={Calendar} label="Content Calendar" view={DashboardView.CALENDAR} />
          </div>
          <div>
             <p className="px-4 text-xs font-semibold text-white/30 uppercase tracking-wider mb-2">Insights</p>
             <SidebarItem icon={BarChart2} label="Analytics" view={DashboardView.ANALYTICS} />
             <SidebarItem icon={Settings} label="Settings" view={DashboardView.SETTINGS} />
          </div>
        </div>

        <div className="mt-auto">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 text-white/60 hover:text-green-400 hover:bg-white/5 rounded-xl transition-all mb-1">
            <MessageCircle size={18} />
            <span className="font-medium text-sm">Get in Touch</span>
          </a>
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 text-white/40 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all">
            <LogOut size={18} />
            <span className="font-medium text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
         {/* Mobile Header */}
         <header className="md:hidden h-16 border-b border-white/5 flex items-center justify-between px-6 bg-slate-900/80 sticky top-0 z-40 backdrop-blur-md">
            <span className="font-bold">METIC AI</span>
            <button onClick={onLogout}><LogOut size={18} /></button>
         </header>

         <div className="p-6 max-w-7xl mx-auto min-h-full pb-20">
           {currentView === DashboardView.OVERVIEW && (
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
               <div className="col-span-2 space-y-6">
                 <div className="flex justify-between items-center">
                   <h1 className="text-2xl font-bold">Good morning, Agent.</h1>
                   <span className="text-sm text-white/40">{new Date().toLocaleDateString()}</span>
                 </div>
                 
                 <GlassCard className="p-6 relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-32 bg-pink-500/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
                   <div className="flex items-start justify-between relative z-10">
                     <div className="flex gap-4">
                       <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center text-3xl font-bold shadow-lg shadow-purple-900/20">
                         {brand.name.substring(0,1)}
                       </div>
                       <div>
                         <h2 className="text-xl font-bold mb-1">{brand.name}</h2>
                         <p className="text-white/60 text-sm flex items-center gap-2">
                           <span className="w-2 h-2 rounded-full bg-green-400" /> System Active
                         </p>
                       </div>
                     </div>
                     <button onClick={() => setCurrentView(DashboardView.WEEKLY)} className="bg-white text-slate-900 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-white/90 transition">
                       New Generation
                     </button>
                   </div>
                   <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/5 pt-6">
                     <div>
                       <div className="text-xs text-white/40 uppercase mb-1">Brand Voice</div>
                       <div className="font-medium">{brand.tone}</div>
                     </div>
                     <div>
                       <div className="text-xs text-white/40 uppercase mb-1">Knowledge Items</div>
                       <div className="font-medium">{knowledge.length} items</div>
                     </div>
                     <div>
                       <div className="text-xs text-white/40 uppercase mb-1">Next Scheduled</div>
                       <div className="font-medium text-pink-300">Monday</div>
                     </div>
                   </div>
                 </GlassCard>

                 <h3 className="text-lg font-semibold">Quick Actions</h3>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { icon: Sparkles, label: 'Generate Weekly', view: DashboardView.WEEKLY, color: 'text-pink-400' },
                      { icon: Plus, label: 'Add Knowledge', view: DashboardView.KNOWLEDGE, color: 'text-blue-400' },
                      { icon: Megaphone, label: 'New Campaign', view: DashboardView.CAMPAIGN, color: 'text-violet-400' },
                      { icon: Settings, label: 'Settings', view: DashboardView.SETTINGS, color: 'text-white/60' },
                    ].map((action, i) => (
                      <button key={i} onClick={() => setCurrentView(action.view)} className="bg-white/5 hover:bg-white/10 border border-white/5 p-4 rounded-xl text-left transition group">
                        <action.icon className={`mb-3 ${action.color} group-hover:scale-110 transition-transform`} size={24} />
                        <span className="block text-sm font-medium text-white/80">{action.label}</span>
                      </button>
                    ))}
                 </div>
               </div>
               
               <div className="space-y-6">
                 <h3 className="text-lg font-semibold">System Activity</h3>
                 <div className="space-y-3">
                   {[1,2,3].map(i => (
                     <GlassCard key={i} className="p-4 flex gap-3 items-center">
                       <div className="w-2 h-2 rounded-full bg-blue-400" />
                       <div className="flex-1">
                         <p className="text-sm font-medium">Generated 5 posts</p>
                         <p className="text-xs text-white/40">2 hours ago</p>
                       </div>
                     </GlassCard>
                   ))}
                 </div>
               </div>
             </div>
           )}

           {currentView === DashboardView.BRAND && <BrandSetupView brand={brand} onUpdate={setBrand} />}
           {currentView === DashboardView.WEEKLY && <WeeklyGeneratorView brand={brand} knowledge={knowledge} />}
           {currentView === DashboardView.KNOWLEDGE && <KnowledgeBaseView knowledge={knowledge} setKnowledge={setKnowledge} />}
           
           {currentView === DashboardView.CAMPAIGN && (
             <div className="text-center py-20">
               <Megaphone className="mx-auto mb-4 text-white/20" size={48} />
               <h2 className="text-2xl font-bold mb-2">Campaign Builder</h2>
               <p className="text-white/50">Define a product launch or seasonal event, and AI will map out a narrative arc.</p>
               <button className="mt-6 bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-2 rounded-lg font-semibold text-white">Create New Campaign</button>
             </div>
           )}

           {(currentView === DashboardView.ANALYTICS || currentView === DashboardView.SETTINGS || currentView === DashboardView.CALENDAR) && (
              <div className="flex flex-col items-center justify-center h-[50vh] text-white/30">
                <div className="p-6 bg-white/5 rounded-full mb-4">
                  {currentView === DashboardView.ANALYTICS ? <BarChart2 size={32} /> : 
                   currentView === DashboardView.CALENDAR ? <Calendar size={32} /> : <Settings size={32} />}
                </div>
                <p>This module is under development.</p>
              </div>
           )}
         </div>
      </main>
    </div>
  );
};

export default Dashboard;