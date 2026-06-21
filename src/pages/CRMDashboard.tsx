import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { 
  RevenueChart, LeadFunnelChart, PerformersLeaderboard, CircularMetric 
} from '../components/Charts';
import { 
  Layers, CreditCard, Code, HelpCircle, Activity, TrendingUp, DollarSign, 
  Users, Calendar, CheckSquare, ArrowUpRight, Copy, Check, Terminal,
  Plus, Search, Download, Trash2, ShieldCheck, Mail, Sparkles, AlertCircle
} from 'lucide-react';
import { CHANGELOG_ITEMS } from '../constants';

// 4. CRM Dashboard Page
export const DashboardPage: React.FC = () => {
  const { leads, tasks, meetings, role, triggerAILeadScoring, isScoringInProgress, addNotification } = useCRM();

  // Metrics calculators
  const totalValue = leads.reduce((acc, curr) => acc + curr.value, 0);
  const avgScore = Math.round(leads.reduce((acc, curr) => acc + curr.score, 0) / leads.length);
  const pendingTasks = tasks.filter(t => !t.completed).length;
  
  // Recent activities summary aggregated from leads timeline
  const recentActivities = leads
    .flatMap(l => l.timeline.map(t => ({ ...t, company: l.company, leadId: l.id })))
    .sort((a,b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-display text-white">ClientFlow Business Intelligence</h1>
          <p className="text-xs text-slate-400">Enterprise operational workspace dashboard monitoring sales flows.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-slate-500 uppercase">Status Indicators:</span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-mono text-slate-300 font-semibold uppercase">Workspace synchronized</span>
        </div>
      </div>

      {/* Hero KPIs Grids */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1 */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-900/60">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold font-mono tracking-wider uppercase">Active Pipeline Value</span>
            <DollarSign className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="mt-2.5">
            <span className="text-xl sm:text-2xl font-mono font-bold text-white">${totalValue.toLocaleString()}</span>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center mt-1 gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +14.2% YoY
            </span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-900/60">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold font-mono tracking-wider uppercase">Weighted AI Score</span>
            <Sparkles className="w-4 h-4 text-yellow-500" />
          </div>
          <div className="mt-2.5">
            <span className="text-xl sm:text-2xl font-mono font-bold text-white">{avgScore}/100</span>
            <span className="text-[10px] text-cyan-400 font-mono block mt-1">High conversion propensity</span>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-900/60">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold font-mono tracking-wider uppercase">Sales Pipeline Seats</span>
            <Users className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-2.5">
            <span className="text-xl sm:text-2xl font-mono font-bold text-white">{leads.length} Contracts</span>
            <span className="text-[10px] text-slate-400 font-mono block mt-1">{leads.filter(l => l.status === 'Won').length} already secured</span>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-900/60">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold font-mono tracking-wider uppercase">Workspace Tasks</span>
            <CheckSquare className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="mt-2.5">
            <span className="text-xl sm:text-2xl font-mono font-bold text-white">{pendingTasks} Pending</span>
            <span className="text-[10px] text-red-400 font-mono block mt-1">{tasks.filter(t => t.priority === 'High' && !t.completed).length} Require Action</span>
          </div>
        </div>
      </div>

      {/* Revenue Charts & Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div>
          <LeadFunnelChart />
        </div>
      </div>

      {/* Activities, Meetings, Leaderboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Recent Activities */}
        <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800">
          <div className="mb-4">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">Operations Feed</span>
            <h4 className="text-sm font-bold text-white mt-1">Recent Activity Timeline</h4>
          </div>
          <div className="space-y-4">
            {recentActivities.map((act, i) => (
              <div key={i} className="flex gap-3 text-xs leading-relaxed">
                <span className="w-2.5 h-2.5 rounded-full mt-1.5 bg-cyan-500 h-2 flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-white">
                    <span>{act.title}</span>
                    <span className="text-[9px] font-mono text-slate-500">{act.date}</span>
                  </div>
                  <p className="text-slate-400 text-[10px] mt-0.5">{act.description}</p>
                  <span className="text-[9px] font-mono text-cyan-400 uppercase block mt-1">{act.company}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Meetings */}
        <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800">
          <div className="mb-4">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">Calendar Integrations</span>
            <h4 className="text-sm font-bold text-white mt-1">Structured Meetings Today</h4>
          </div>
          <div className="space-y-3">
            {meetings.slice(0, 3).map((meeting, i) => (
              <div key={i} className="p-3 rounded-lg bg-slate-950/40 border border-slate-800/80 hover:border-slate-700/80 transition-colors">
                <div className="flex items-center justify-between text-xs font-semibold text-white">
                  <span className="truncate max-w-[160px]">{meeting.title}</span>
                  <span className="text-[10px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded font-mono">{meeting.time}</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1 uppercase font-mono">{meeting.platform} — {meeting.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Deal Closers leaderboard */}
        <div>
          <PerformersLeaderboard />
        </div>
      </div>
    </div>
  );
};

// 11. Analytics Page
export const AnalyticsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold font-display text-white">Sales & Conversion Analytics</h1>
        <p className="text-xs text-slate-400 font-mono">Advanced workspace KPI trackers calculating forecast velocities.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <CircularMetric 
          percentage={94} 
          label="Corporate Health Rank" 
          details="Active workspace licenses engagement indicators metrics based on Slack alerts connected." 
          color="#0ea5e9"
        />
        <CircularMetric 
          percentage={73} 
          label="Rep Pipeline Velocity" 
          details="Average contract days acceleration calculated over the last 30 operational stages." 
          color="#10b981"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart />
        <LeadFunnelChart />
      </div>
    </div>
  );
};

// 12. Reports Page
export const ReportsPage: React.FC = () => {
  const { leads, addNotification } = useCRM();
  const [complete, setComplete] = useState(false);

  const triggerDownloadSimulation = () => {
    setComplete(true);
    addNotification('Report Export Triggered', 'Successfully exported corporate deals parameters spreadsheet to local download arrays.', 'revenue');
    setTimeout(() => {
      setComplete(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-display text-white">Executive Corporate Reporting</h1>
          <p className="text-xs text-slate-400">Generate secure CSV sheets or presentation-ready analytics folders.</p>
        </div>
        <button 
          onClick={triggerDownloadSimulation}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-cyan-300 text-xs font-semibold rounded-lg"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{complete ? 'Compiling export...' : 'Export Workspace CSV'}</span>
        </button>
      </div>

      <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="text-xs font-bold text-white uppercase font-mono">Available Reports</span>
          <span className="text-[10px] text-slate-500 font-mono">Last run: 2 hours ago</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-slate-950/40 border border-slate-800 flex justify-between items-center text-xs">
            <div>
              <span className="font-semibold text-white block">Pipeline Deals Ledger</span>
              <span className="text-[10px] text-slate-400">SLA weights and lead scoring list</span>
            </div>
            <button onClick={triggerDownloadSimulation} className="text-cyan-400 hover:underline">Get XLSX</button>
          </div>
          <div className="p-4 rounded-lg bg-slate-950/40 border border-slate-800 flex justify-between items-center text-xs">
            <div>
              <span className="font-semibold text-white block">Team Productivity KPI</span>
              <span className="text-[10px] text-slate-400">Cycle velocities and tasks</span>
            </div>
            <button onClick={triggerDownloadSimulation} className="text-cyan-400 hover:underline">Get PDF</button>
          </div>
          <div className="p-4 rounded-lg bg-slate-950/40 border border-slate-800 flex justify-between items-center text-xs">
            <div>
              <span className="font-semibold text-white block">Stripe Accounting Reconciliation</span>
              <span className="text-[10px] text-slate-400">Seat expansions transaction metrics</span>
            </div>
            <button onClick={triggerDownloadSimulation} className="text-cyan-400 hover:underline">Get CSV</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 15. Billing Page
export const BillingPage: React.FC = () => {
  const { addNotification } = useCRM();
  const [complete, setComplete] = useState(false);

  const simulateSeatExpansion = () => {
    setComplete(true);
    setTimeout(() => {
      setComplete(false);
      addNotification('Seat Expansion Configured', 'Successfully updated active Stripe billing subscription to support up to 50 additional representatives.', 'revenue');
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold font-display text-white">Subscription Workspace Billing</h1>
        <p className="text-xs text-slate-400">Manage payment parameters, licenses volumes, and compliance invoicing records.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Tier Details */}
        <div className="lg:col-span-2 p-5 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">Active plan</span>
            <div className="flex items-baseline gap-2">
              <h3 className="text-2xl font-bold text-white font-display">Scale Premium Enterprise</h3>
              <span className="text-[10px] uppercase font-mono text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded bg-emerald-950/20">Active status</span>
            </div>
            <p className="text-xs text-slate-400">Metered billing calculates usage values across leads storage arrays and connected API tokens.</p>
            
            {/* Usage progression */}
            <div className="space-y-2 pt-4">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Representative Seats Volume</span>
                <span>4 / 50 seats occupied</span>
              </div>
              <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 rounded-full w-[8%]" />
              </div>
            </div>
          </div>

          <button 
            onClick={simulateSeatExpansion}
            disabled={complete}
            className="w-full sm:w-sm mt-8 text-slate-950 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-xs font-semibold py-2 rounded-lg text-center shadow transition-all cursor-pointer"
          >
            {complete ? 'Upgrading Stripe configuration...' : 'Upgrade Core Plan Seats'}
          </button>
        </div>

        {/* Pricing Invoices list */}
        <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800 space-y-4">
          <span className="text-xs font-bold text-white uppercase font-mono block">Invoicing history</span>
          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded bg-slate-950/40 border border-slate-800/80 flex items-center justify-between">
              <div>
                <span className="font-semibold block text-white">INV-2026-004</span>
                <span className="text-[10px] text-slate-500">June 01, 2026</span>
              </div>
              <span className="font-bold text-white">$495.00</span>
            </div>
            <div className="p-2.5 rounded bg-slate-950/40 border border-slate-800/80 flex items-center justify-between">
              <div>
                <span className="font-semibold block text-white">INV-2026-003</span>
                <span className="text-[10px] text-slate-500">May 01, 2026</span>
              </div>
              <span className="font-bold text-white">$495.00</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 17. API Documentation & Developer Sandbox
export const APIDocsPage: React.FC = () => {
  const [apiKey, setApiKey] = useState('cf_live_831a28a...h482b');
  const [complete, setComplete] = useState(false);

  const generateNewToken = () => {
    setComplete(true);
    setTimeout(() => {
      const generated = `cf_live_${Math.random().toString(36).substring(2, 10)}${Math.random().toString(36).substring(2, 10)}`;
      setApiKey(generated);
      setComplete(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold font-display text-white">API Developer Workspace Sandbox</h1>
        <p className="text-xs text-slate-400">Trigger custom webhook events and connect external systems securely.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Token Generators */}
        <div className="lg:col-span-1 p-5 rounded-xl bg-slate-900/40 border border-slate-800 space-y-4">
          <span className="text-xs font-bold text-white uppercase font-mono">Workspace Keys</span>
          <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
            Authentication is completed via bearer authorization tokens. Treat all keys securely.
          </p>
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between">
            <span className="font-mono text-xs text-slate-300 select-all truncate">{apiKey}</span>
          </div>
          <button 
            onClick={generateNewToken}
            className="w-full py-2 bg-slate-900 border border-slate-800 text-xs font-semibold text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer text-center"
          >
            {complete ? 'Securing key deployment...' : 'Re-Generate API Token'}
          </button>
        </div>

        {/* REST highlights */}
        <div className="lg:col-span-2 p-5 rounded-xl bg-slate-900/40 border border-slate-800 space-y-4">
          <span className="text-xs font-bold text-white uppercase font-mono block">GET /v1/leads</span>
          <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-[10px] font-mono text-cyan-400 overflow-x-auto leading-relaxed">
{`{
  "object": "list",
  "data": [
    {
      "id": "LD-101",
      "name": "Sarah Connor",
      "company": "Cyberdyne Systems",
      "value": 85000,
      "score": 92,
      "status": "Proposal"
    }
  ],
  "has_more": false
}`}
          </pre>
        </div>
      </div>
    </div>
  );
};

// 25. User Profile Page
export const UserProfilePage: React.FC = () => {
  const { currentUser, role } = useCRM();
  const [complete, setComplete] = useState(false);

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold font-display text-white">Representative Profile Details</h1>
        <p className="text-xs text-slate-400">Edit workspace identity variables, role assignments, and notification profiles.</p>
      </div>

      <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800">
        <form onSubmit={(e) => { e.preventDefault(); setComplete(true); setTimeout(() => setComplete(false), 2000); }} className="space-y-4 text-xs font-sans">
          
          <div className="flex items-center gap-4 border-b border-slate-900 pb-4">
            <img src={currentUser.avatar} alt="Avatar" className="w-14 h-14 rounded-full border border-slate-800" />
            <div>
              <h4 className="text-sm font-bold text-white">{currentUser.name}</h4>
              <p className="text-[10px] font-mono text-cyan-400 uppercase mt-1">{role.replace('_', ' ')}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Display Name</label>
              <input required defaultValue={currentUser.name} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white" />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Corporate Email Address</label>
              <input required type="email" defaultValue={currentUser.email} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white" />
            </div>
          </div>

          <button type="submit" className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-lg text-xs transition-colors">
            {complete ? 'Saving preferences...' : 'Update Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

// 26. Settings Page
export const SettingsPage: React.FC = () => {
  const { theme, toggleTheme, role, setRole } = useCRM();
  const [offlineSync, setOfflineSync] = useState(true);

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold font-display text-white">System Settings Console</h1>
        <p className="text-xs text-slate-400">Configure theme, role limits, and offline local synchronization.</p>
      </div>

      <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800 space-y-6 text-xs font-sans">
        
        {/* Toggle Theme */}
        <div className="flex items-center justify-between border-b border-slate-900 pb-4">
          <div>
            <span className="font-semibold text-white block">Visual Theme Mode</span>
            <span className="text-[10px] text-slate-400">Toggle between Dark slate and Light contrast workspaces.</span>
          </div>
          <button 
            onClick={toggleTheme}
            className="px-3 py-1 bg-slate-850 hover:bg-slate-800 border border-slate-800 rounded-lg text-white"
          >
            {theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          </button>
        </div>

        {/* Toggle Offline */}
        <div className="flex items-center justify-between border-b border-slate-900 pb-4">
          <div>
            <span className="font-semibold text-white block">Offline PWA Persistence Sync</span>
            <span className="text-[10px] text-slate-400">Cache all deal pipeline records in localStorage parameters.</span>
          </div>
          <button 
            onClick={() => setOfflineSync(!offlineSync)}
            className={`px-3 py-1 border rounded-lg font-semibold ${offlineSync ? 'bg-emerald-900/20 text-emerald-400 border-emerald-500/20' : 'bg-slate-800/20 text-slate-400 border-slate-800'}`}
          >
            {offlineSync ? 'Sync Enabled' : 'Sync Paused'}
          </button>
        </div>

        {/* Change operational role */}
        <div>
          <span className="font-semibold text-white block">Change Active Role Sandbox</span>
          <span className="text-[10px] text-slate-400 block mb-3">Impersonate any corporate department role to check permissions changes.</span>
          <div className="flex flex-wrap gap-2">
            {['super_admin', 'admin', 'manager', 'sales_agent', 'viewer'].map(r => (
              <button
                key={r}
                onClick={() => setRole(r as any)}
                className={`px-3 py-1.5 rounded-lg border text-[10px] font-mono uppercase tracking-wider ${role === r ? 'bg-cyan-950/40 text-cyan-400 border-cyan-500/30 font-bold' : 'bg-slate-950/20 border-slate-800/80 text-slate-400 hover:text-white'}`}
              >
                {r.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 27. Changelog Page
export const ChangelogPage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold font-display text-white">Product Releases Changelog</h1>
        <p className="text-xs text-slate-400">Track structural optimizations, security enhancements, and feature updates.</p>
      </div>

      <div className="space-y-8">
        {CHANGELOG_ITEMS.map(item => (
          <div key={item.id} className="relative pl-6 border-l border-slate-800 space-y-2">
            <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-cyan-500 border border-slate-950" />
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-xs font-mono font-bold text-cyan-400">{item.version}</span>
              <span className="text-[10px] text-slate-500 font-mono">{item.date}</span>
            </div>
            <h3 className="font-bold text-white text-sm font-display">{item.title}</h3>
            <ul className="space-y-1.5 mt-2 text-xs text-slate-400 list-disc pl-4 leading-relaxed">
              {item.bullets.map((b, idx) => (
                <li key={idx}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

// 31. 404 Page (Dynamic Fallback View)
export const NotFoundPage: React.FC = () => {
  const { setView } = useCRM();

  return (
    <div className="min-h-[60vh] flex flex-col justify-center items-center text-center space-y-4">
      <AlertCircle className="w-12 h-12 text-slate-600 animate-bounce" />
      <h1 className="text-3xl font-bold font-display text-white">404 — Record Not Found</h1>
      <p className="text-xs text-slate-400 max-w-sm">The specific workspace pipeline or directory path requested is not loaded in current sessions.</p>
      <button 
        onClick={() => setView('dashboard')}
        className="px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-cyan-400 rounded-lg text-xs font-semibold cursor-pointer"
      >
        Return to App Console
      </button>
    </div>
  );
};
