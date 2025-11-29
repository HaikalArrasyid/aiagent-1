import React, { useState } from 'react';
import GlassCard from './GlassCard';
import { ViewState } from '../types';
import { ArrowRight } from 'lucide-react';

interface AuthPageProps {
  view: ViewState;
  onSwitch: () => void;
  onSuccess: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ view, onSwitch, onSuccess }) => {
  const isLogin = view === ViewState.LOGIN;
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 1500);
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <GlassCard className="w-full max-w-md p-8 md:p-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">{isLogin ? 'Welcome back' : 'Create account'}</h2>
          <p className="text-white/50 text-sm">
            {isLogin ? 'Enter your details to access your agent.' : 'Start automating your brand content today.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="block text-xs font-medium text-white/60 mb-1.5 uppercase tracking-wider">Name</label>
              <input 
                type="text" 
                required 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-pink-500/50 transition"
                placeholder="John Doe"
              />
            </div>
          )}
          
          <div>
            <label className="block text-xs font-medium text-white/60 mb-1.5 uppercase tracking-wider">Email</label>
            <input 
              type="email" 
              required 
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-pink-500/50 transition"
              placeholder="you@company.com"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-white/60 mb-1.5 uppercase tracking-wider">Password</label>
            <input 
              type="password" 
              required 
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-pink-500/50 transition"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gradient-to-r from-pink-500 to-violet-600 hover:opacity-90 text-white font-semibold py-3 rounded-lg transition-all flex items-center justify-center gap-2 mt-4"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                {isLogin ? 'Sign In' : 'Get Started'} <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-white/40">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button onClick={onSwitch} className="text-white hover:underline font-medium ml-1">
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </p>
        </div>
      </GlassCard>
    </div>
  );
};

export default AuthPage;