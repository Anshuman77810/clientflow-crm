import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCRM } from '../context/CRMContext';
import { Sparkles, X, Send, Bot, User, BrainCircuit, Lightbulb, Zap, TrendingUp, HelpCircle } from 'lucide-react';

export const AIAssistant: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { aiChatLog, sendAIMessage, isAISending, leads, tasks } = useCRM();
  const [draft, setDraft] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    sendAIMessage(draft);
    setDraft('');
  };

  const p_suggestions = [
    'Who is the highest scored lead?',
    'Forecast our Q2 sales pipeline value',
    'What tasks are priority today?'
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" 
            onClick={onClose} 
          />

          {/* Assistant Sheet */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-slate-950 border-l border-slate-800 flex flex-col z-50 text-slate-200 outline-none shadow-2xl h-full"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-bold font-display text-white text-sm flex items-center gap-1.5">
                    ClientFlow AI Assistant
                    <span className="text-[9px] bg-cyan-600/20 text-cyan-300 font-mono px-1.5 py-0.5 rounded">Active</span>
                  </h3>
                  <p className="text-[10px] text-slate-400">Predictive Sales Analyst Engine</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-1 px-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-all text-xs"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Context Stats */}
            <div className="p-3 bg-slate-900/30 border-b border-slate-800/60 grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-950/40 border border-slate-800/80">
                <span className="text-slate-500 text-[9px] block uppercase font-mono">Workspace Intel</span>
                <span className="font-bold text-white block mt-0.5">{leads.length} active leads</span>
                <span className="text-[9px] text-slate-400 font-mono">Scores avg: {(leads.reduce((a,c) => a + c.score, 0) / leads.length).toFixed(0)}/100</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950/40 border border-slate-800/80">
                <span className="text-slate-500 text-[9px] block uppercase font-mono">SLA Commitments</span>
                <span className="font-bold text-white block mt-0.5">{tasks.filter(t => !t.completed).length} pending jobs</span>
                <span className="text-[9px] text-emerald-400 font-mono flex items-center gap-1">
                  <Zap className="w-2.5 h-2.5" /> High priority: {tasks.filter(t => t.priority === 'High').length}
                </span>
              </div>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {aiChatLog.map((msg, i) => (
                <div key={i} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'ai' && (
                    <div className="w-7 h-7 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0 text-cyan-400">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}
                  
                  <div className={`max-w-[80%] rounded-xl p-3 text-xs leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-cyan-600 text-white rounded-br-none font-medium' 
                      : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                  }`}>
                    <p className="whitespace-pre-line">{msg.text}</p>
                    <span className="block text-[9px] text-right opacity-60 mt-1 font-mono">{msg.timestamp || 'Just now'}</span>
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-7 h-7 rounded-full bg-cyan-900/30 border border-cyan-800/60 flex items-center justify-center flex-shrink-0 text-cyan-300">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}
              
              {isAISending && (
                <div className="flex gap-3 justify-start">
                  <div className="w-7 h-7 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0 text-cyan-400">
                    <Sparkles className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="max-w-[80%] rounded-xl p-3 bg-slate-900 border border-slate-800 text-slate-400 text-xs italic flex items-center gap-2">
                    <span>Synthesizing smart answer...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions shortcuts */}
            <div className="px-4 py-2 border-t border-slate-900 bg-slate-950 flex flex-wrap gap-1.5">
              {p_suggestions.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => sendAIMessage(s)}
                  className="text-[10px] bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white px-2.5 py-1 rounded-full border border-slate-800 transition-all text-left flex items-center gap-1 cursor-pointer"
                >
                  <Lightbulb className="w-2.5 h-2.5 text-yellow-500" />
                  {s}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 border-t border-slate-800 bg-slate-900 flex gap-2">
              <input
                type="text"
                value={draft}
                onChange={e => setDraft(e.target.value)}
                placeholder="Ask ClientFlow AI..."
                className="flex-1 bg-slate-950 border border-slate-800 focus:border-cyan-500 px-3 py-2 text-xs rounded-lg text-white placeholder-slate-500 outline-none focus:ring-1 focus:ring-cyan-500 font-sans"
              />
              <button
                type="submit"
                disabled={!draft.trim() || isAISending}
                className="p-2 px-3 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1 shadow-md hover:shadow-cyan-900/25 transition-all outline-none"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
