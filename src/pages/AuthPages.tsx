import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { Mail, Lock, ArrowRight, CornerDownLeft, Sparkles, User, Building, Phone } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login, setView } = useCRM();
  const [email, setEmail] = useState('admin@clientflow.com');
  const [password, setPassword] = useState('••••••••');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center px-6 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-gradient from-cyan-500/10 via-transparent to-transparent -z-10" />
      
      {/* Back link */}
      <button 
        onClick={() => setView('landing')} 
        className="absolute top-6 left-6 text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
      >
        <CornerDownLeft className="w-3.5 h-3.5" /> Back to website
      </button>

      <div className="w-full max-w-md mx-auto space-y-8 bg-slate-900/30 p-8 rounded-2xl border border-slate-900 shadow-2xl backdrop-blur-md">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-600 text-slate-950 font-bold font-display">
            CF
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-display text-white mt-4">Welcome back to ClientFlow</h2>
          <p className="text-xs text-slate-400">Enterprise CRM Sandbox Environment</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Workspace Email</label>
            <div className="relative">
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 pl-9 outline-none focus:border-cyan-500"
              />
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase block">Password</label>
              <button 
                type="button"
                onClick={() => setView('forgot-password')} 
                className="text-[10px] text-cyan-400 hover:underline cursor-pointer"
              >
                Forgot your key?
              </button>
            </div>
            <div className="relative">
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 pl-9 outline-none focus:border-cyan-500"
              />
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 shadow transition-all cursor-pointer"
          >
            <span>Decrypt & Enter Session</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="border-t border-slate-900 pt-4 text-center">
          <span className="text-xs text-slate-400">New to ClientFlow? </span>
          <button 
            onClick={() => setView('signup')} 
            className="text-xs text-cyan-400 hover:underline font-semibold cursor-pointer"
          >
            Create secure account
          </button>
        </div>
      </div>
    </div>
  );
};

export const SignupPage: React.FC = () => {
  const { login, setView } = useCRM();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center px-6 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-gradient from-cyan-500/10 via-transparent to-transparent -z-10" />
      
      <button 
        onClick={() => setView('landing')} 
        className="absolute top-6 left-6 text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
      >
        <CornerDownLeft className="w-3.5 h-3.5" /> Back to website
      </button>

      <div className="w-full max-w-lg mx-auto space-y-8 bg-slate-900/30 p-8 rounded-2xl border border-slate-900 shadow-2xl backdrop-blur-md">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-600 text-slate-950 font-bold font-display">
            CF
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-display text-white mt-4">Initialize Corporate Workspace</h2>
          <p className="text-xs text-slate-400">Unlock Scale diagnostics, interactive Kanban routing, and AI models.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Full Name</label>
              <div className="relative">
                <input 
                  required
                  placeholder="Oliver Queen"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 pl-9 outline-none focus:border-cyan-500"
                />
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Corporate Company</label>
              <div className="relative">
                <input 
                  required
                  placeholder="Queen Consolidated"
                  value={company}
                  onChange={e => setCompany(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 pl-9 outline-none focus:border-cyan-500"
                />
                <Building className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
              </div>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Workspace Email Address</label>
            <div className="relative">
              <input 
                required
                type="email"
                placeholder="oliver@queenconsolidated.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 pl-9 outline-none focus:border-cyan-500"
              />
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Secure Workspace keys</label>
            <div className="relative">
              <input 
                required
                type="password"
                placeholder="••••••••••••••"
                className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 pl-9 outline-none focus:border-cyan-500"
              />
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 bg-cyan-950/20 border border-cyan-800/35 rounded-xl text-[10px] text-cyan-300">
            <Sparkles className="w-5 h-5 text-cyan-400 flex-shrink-0" />
            <span>By seeding this workspace, you unlock 14 days of **Scale Pro** features (including AI modeling recalibrations, custom permissions, and multi-user configurations).</span>
          </div>

          <button 
            type="submit"
            className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 shadow transition-all cursor-pointer"
          >
            <span>Deploy ClientFlow Environment</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="border-t border-slate-900 pt-4 text-center">
          <span className="text-xs text-slate-400">Already initialized? </span>
          <button 
            onClick={() => setView('login')} 
            className="text-xs text-cyan-400 hover:underline font-semibold cursor-pointer"
          >
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
};

export const ForgotPasswordPage: React.FC = () => {
  const { setView } = useCRM();
  const [complete, setComplete] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center px-6 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-gradient from-cyan-500/10 via-transparent to-transparent -z-10" />

      <div className="w-full max-w-md mx-auto space-y-8 bg-slate-900/30 p-8 rounded-2xl border border-slate-900 shadow-2xl backdrop-blur-md">
        <div className="text-center space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold font-display text-white">Reset Workspace Key</h2>
          <p className="text-xs text-slate-400">Enter your email and we will send secure verification tokens.</p>
        </div>

        {complete ? (
          <div className="space-y-4 text-center">
            <div className="h-10 w-10 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">✓</div>
            <p className="text-xs text-slate-300">Decryption token sent to your email. Check your workspace filters.</p>
            <button onClick={() => setView('login')} className="text-xs text-cyan-400 hover:underline font-semibold">Back to login</button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setComplete(true); }} className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Corporate Email Address</label>
              <div className="relative">
                <input 
                  required
                  type="email"
                  placeholder="oliver@queenconsolidated.com"
                  className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 p-9 pl-9 outline-none focus:border-cyan-500"
                />
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
              </div>
            </div>

            <button type="submit" className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-lg text-xs transition-colors">
              Dispatch Verification Token
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
