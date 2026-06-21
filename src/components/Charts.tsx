import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ArrowUpRight, TrendingUp, DollarSign, CheckCircle2 } from 'lucide-react';

// Monthly Performance Revenue Chart
export const RevenueChart: React.FC = () => {
  const [activeBar, setActiveBar] = useState<number | null>(null);
  
  const data = [
    { label: 'Jan', value: 34000, leads: 120 },
    { label: 'Feb', value: 45000, leads: 154 },
    { label: 'Mar', value: 40000, leads: 140 },
    { label: 'Apr', value: 68000, leads: 205 },
    { label: 'May', value: 85000, leads: 260 },
    { label: 'Jun', value: 110000, leads: 312 },
  ];

  const maxVal = 120000;
  const chartHeight = 160;
  
  return (
    <div className="relative p-5 rounded-2xl bg-slate-900/40 border border-slate-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Monthly Growth Overview</span>
          <h4 className="text-2xl font-bold font-display text-white mt-1">$382,000 Total</h4>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
          <TrendingUp className="w-3 H-3" />
          <span>+24.8% YoY</span>
        </div>
      </div>

      {/* SVG Path Area Chart */}
      <div className="relative h-48 w-full mt-6">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 500 160" preserveAspectRatio="none">
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          
          {/* Grid lines */}
          <line x1="0" y1="0" x2="500" y2="0" stroke="#1e293b" strokeDasharray="3,3" strokeWidth="1" />
          <line x1="0" y1="40" x2="500" y2="40" stroke="#1e293b" strokeDasharray="3,3" strokeWidth="1" />
          <line x1="0" y1="80" x2="500" y2="80" stroke="#1e293b" strokeDasharray="3,3" strokeWidth="1" />
          <line x1="0" y1="120" x2="500" y2="120" stroke="#1e293b" strokeDasharray="3,3" strokeWidth="1" />
          <line x1="0" y1="160" x2="500" y2="160" stroke="#334155" strokeWidth="1" />

          {/* Area & Line */}
          <path
            d="M 0,111 L 100,97 L 200,103 L 300,67 L 400,45 L 500,10 L 500,160 L 0,160 Z"
            fill="url(#chartGradient)"
          />
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            d="M 0,111 L 100,97 L 200,103 L 300,67 L 400,45 L 500,10"
            fill="none"
            stroke="#0ea5e9"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Points */}
          {[
            { x: 0, y: 111 },
            { x: 100, y: 97 },
            { x: 200, y: 103 },
            { x: 300, y: 67 },
            { x: 400, y: 45 },
            { x: 500, y: 10 }
          ].map((pt, i) => (
            <g key={i}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={activeBar === i ? 7 : 4}
                className="fill-cyan-400 stroke-slate-900 stroke-2 cursor-pointer transition-all duration-150"
                onMouseEnter={() => setActiveBar(i)}
                onMouseLeave={() => setActiveBar(null)}
              />
            </g>
          ))}
        </svg>

        {/* Labels overlay */}
        <div className="absolute inset-x-0 bottom-0 flex justify-between transform translate-y-6 text-[10px] font-mono text-slate-500">
          {data.map((d, i) => (
            <span key={i}>{d.label}</span>
          ))}
        </div>

        {/* Tooltip Hover Overlay */}
        <AnimatePresence>
          {activeBar !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 bg-slate-950 border border-slate-800 text-white text-xs px-3 py-1.5 rounded-lg shadow-xl pointer-events-none z-10 flex gap-4 min-w-36"
            >
              <div>
                <span className="text-slate-400 block text-[9px] uppercase tracking-wider">Revenue</span>
                <span className="font-bold text-cyan-400">${data[activeBar].value.toLocaleString()}</span>
              </div>
              <div className="border-l border-slate-800 pl-3">
                <span className="text-slate-400 block text-[9px] uppercase tracking-wider">MQLs</span>
                <span className="font-bold">{data[activeBar].leads} reps</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// Funnel Charts
export const LeadFunnelChart = () => {
  const steps = [
    { title: 'Inbound Ingested', count: 1845, percentage: '100%', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
    { title: 'Contacted Demographics', count: 1205, percentage: '65.3%', color: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30' },
    { title: 'Sales Qualified (SQLs)', count: 712, percentage: '38.5%', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
    { title: 'Negotiating Contracts', count: 284, percentage: '15.3%', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
    { title: 'Closed-Won Deals', count: 182, percentage: '9.8%', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' }
  ];

  return (
    <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800">
      <div className="mb-4">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Active Leads Operations</span>
        <h4 className="text-lg font-bold font-display text-white mt-0.5">SaaS Sales Funnel Velocity</h4>
      </div>

      <div className="space-y-3 mt-5">
        {steps.map((step, i) => {
          // calculate width reduction
          const w = 100 - i * 12;
          return (
            <div key={i} className="group flex items-center justify-between gap-4">
              <div className="w-1/3 text-xs text-slate-300 font-medium truncate">{step.title}</div>
              <div className="w-2/3 flex items-center gap-2">
                <div className="flex-1 h-9 bg-slate-800/40 rounded-lg overflow-hidden border border-slate-800 flex items-center px-3 relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${w}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    className={`absolute inset-y-0 left-0 border-r-2 ${step.color} h-full rounded-l-lg`}
                  />
                  <div className="relative flex items-center justify-between w-full text-xs font-mono font-medium z-10 text-white pl-1.5">
                    <span>{step.count.toLocaleString()} accounts</span>
                    <span className="opacity-90">{step.percentage}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Team Leaderboard performance widget
export const PerformersLeaderboard = () => {
  const leaders = [
    { name: 'Jane Foster', won: 42, volume: 840000, cycle: '21 days', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150', rank: 1 },
    { name: 'Alexander Pierce', won: 34, volume: 620000, cycle: '25 days', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150', rank: 2 },
    { name: 'Marcus Vance', won: 28, volume: 380000, cycle: '18 days', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150', rank: 3 },
  ];

  return (
    <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800">
      <div className="flex items-center justify-between mb-5">
        <div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Team Performance</span>
          <h4 className="text-lg font-bold font-display text-white mt-0.5">Top Deal Closers</h4>
        </div>
        <Award className="w-5 h-5 text-yellow-500 animate-bounce" />
      </div>

      <div className="space-y-4">
        {leaders.map((person, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-950/40 border border-slate-800/60 hover:border-slate-700/60 transition-all duration-150">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img src={person.avatar} alt={person.name} className="w-10 h-10 rounded-full border border-slate-800" />
                <span className={`absolute -top-1 -left-1 w-5 h-5 rounded-full flex items-center justify-scale text-[10px] font-bold border text-black font-mono shadow-md justify-center
                  ${person.rank === 1 ? 'bg-yellow-400 border-yellow-500' : person.rank === 2 ? 'bg-slate-300 border-slate-400' : 'bg-amber-600 border-amber-700 text-white'}`}>
                  {person.rank}
                </span>
              </div>
              <div>
                <h5 className="text-xs font-semibold text-white">{person.name}</h5>
                <p className="text-[10px] font-mono text-slate-400 mt-0.5">Cycle Speed: <span className="text-cyan-400">{person.cycle}</span></p>
              </div>
            </div>
            
            <div className="text-right">
              <span className="text-[11px] font-bold text-white block">${(person.volume / 1000).toFixed(0)}k volume</span>
              <span className="text-[9px] font-mono text-slate-500 uppercase">{person.won} closed deals</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Circular percentage widgets
export const CircularMetric: React.FC<{ percentage: number; label: string; details: string; color: string }> = ({ percentage, label, details, color }) => {
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/20 border border-slate-800/80">
      <div className="relative w-20 h-20 flex-shrink-0">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="40" cy="40" r={radius} fill="transparent" stroke="#1e293b" strokeWidth="4" />
          <motion.circle
            cx="40"
            cy="40"
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth="5.5"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-xs font-mono font-bold text-white">
          {percentage}%
        </span>
      </div>
      <div>
        <h6 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">{label}</h6>
        <p className="text-[10px] text-slate-400 mt-1 block leading-relaxed">{details}</p>
      </div>
    </div>
  );
};
