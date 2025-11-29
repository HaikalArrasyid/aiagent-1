import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, User, Bot, Phone } from 'lucide-react';
import GlassCard from './GlassCard';
import { chatWithAgent } from '../services/geminiService';

// Placeholder WhatsApp number
const WHATSAPP_URL = "https://wa.me/6281234567890?text=Hello%20METIC%20Team,%20I%20want%20to%20discuss%20further.";

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 'welcome', role: 'model', text: 'Hi! I am METIC. How can I help you automate your content today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Format history for API
    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const responseText = await chatWithAgent(history, userMsg.text);
    
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', text: responseText || "Sorry, I couldn't process that." }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <GlassCard className="mb-4 w-[350px] md:w-[400px] h-[500px] flex flex-col shadow-2xl border-white/20 animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-sm">METIC Assistant</h3>
                <span className="text-[10px] text-green-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/> Online
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
               <a 
                 href={WHATSAPP_URL} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="p-2 hover:bg-white/10 rounded-full text-green-400 transition"
                 title="Chat on WhatsApp"
               >
                 <Phone size={18} />
               </a>
               <button onClick={() => setIsOpen(false)} className="p-1 hover:text-white text-white/60 transition">
                 <X size={20} />
               </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`
                  max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed
                  ${msg.role === 'user' 
                    ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-br-none' 
                    : 'bg-white/10 backdrop-blur-md border border-white/5 text-white/90 rounded-bl-none'}
                `}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex justify-start">
                 <div className="bg-white/10 px-4 py-2 rounded-2xl rounded-bl-none flex gap-1 items-center">
                   <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
                   <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce delay-75" />
                   <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce delay-150" />
                 </div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input */}
          <div className="p-3 border-t border-white/10 bg-black/20">
             <form onSubmit={handleSend} className="relative">
               <input 
                 className="w-full bg-white/5 border border-white/10 rounded-full pl-4 pr-12 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-pink-500/50 transition"
                 placeholder="Ask METIC anything..."
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 autoFocus
               />
               <button 
                 type="submit" 
                 disabled={!input.trim() || isLoading}
                 className="absolute right-1.5 top-1.5 p-1.5 bg-pink-500 rounded-full text-white disabled:opacity-50 hover:bg-pink-600 transition"
               >
                 <Send size={16} />
               </button>
             </form>
             <div className="mt-2 text-center">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-[10px] text-white/40 hover:text-green-400 transition flex items-center justify-center gap-1">
                   <Phone size={10} /> Talk to Sales on WhatsApp
                </a>
             </div>
          </div>
        </GlassCard>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 shadow-lg shadow-purple-900/30 hover:scale-105 transition-all duration-300"
      >
        <div className="absolute inset-0 rounded-full bg-white/20 animate-ping opacity-20 group-hover:opacity-0" />
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        
        {!isOpen && (
           <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-slate-900 rounded-full"></span>
        )}
      </button>
    </div>
  );
};

export default ChatWidget;