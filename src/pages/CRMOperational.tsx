import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { Lead, Customer, Task, Meeting, TeamMember, Integration } from '../types';
import { 
  Briefcase, Plus, Search, Trash2, ShieldCheck, Mail, Sparkles, AlertCircle,
  Phone, User, ChevronRight, CheckSquare, Calendar, PhoneCall, Layers, 
  MapPin, Settings, Info, CreditCard, Star, Clock, AlertTriangle, Play, Check, ChevronDown
} from 'lucide-react';

// 5. Leads Management Page
export const LeadsPage: React.FC = () => {
  const { leads, addLead, triggerAILeadScoring, isScoringInProgress, teamMembers } = useCRM();
  const [search, setSearch] = useState('');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(leads[0] || null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  
  // Add Lead form states
  const [formName, setFormName] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formValue, setFormValue] = useState(50000);
  const [formStatus, setFormStatus] = useState<Lead['status']>('New');
  const [formAssigned, setFormAssigned] = useState('Jane Foster');
  const [formSource, setFormSource] = useState('Inbound Demo Request');
  const [formNotes, setFormNotes] = useState('');

  const filtered = leads.filter(l => 
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.company.toLowerCase().includes(search.toLowerCase()) ||
    l.status.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLead({
      name: formName,
      company: formCompany,
      email: formEmail,
      phone: '+1 (555) 012-3456',
      value: Number(formValue),
      status: formStatus,
      score: 50, // default mid score
      assignedTo: formAssigned,
      source: formSource,
      notes: formNotes
    });
    // Reset Form
    setIsAddOpen(false);
    setFormName('');
    setFormCompany('');
    setFormEmail('');
    setFormNotes('');
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-400 bg-emerald-950/20 border-emerald-500/25';
    if (score >= 70) return 'text-cyan-400 bg-cyan-950/20 border-cyan-500/25';
    if (score >= 50) return 'text-yellow-400 bg-yellow-950/20 border-yellow-500/25';
    return 'text-slate-400 bg-slate-900 border-slate-800';
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-display text-white">Leads Database Workspace</h1>
          <p className="text-xs text-slate-400">Review qualify, reassignment, and trigger predictive AI lead calculations.</p>
        </div>
        <button 
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-bold rounded-lg shadow cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Capture New Prospect</span>
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Table List (Col span 2) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center relative">
            <input 
              type="text" 
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Filter by name, company, pipeline status..."
              className="w-full bg-slate-900/40 border border-slate-800/80 text-white text-xs px-3.5 py-2 pl-9 rounded-xl outline-none"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-3" />
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-900/60 bg-slate-950/40">
            <table className="w-full text-xs text-left text-slate-300">
              <thead className="text-[10px] uppercase font-mono text-slate-500 bg-slate-900/20 border-b border-slate-900">
                <tr>
                  <th className="p-3">Customer & Company</th>
                  <th className="p-3">Contract Value</th>
                  <th className="p-3">AI Smart Score</th>
                  <th className="p-3">Pipeline Stage</th>
                  <th className="p-3">Assignee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900">
                {filtered.map(l => (
                  <tr 
                    key={l.id} 
                    onClick={() => setSelectedLead(l)}
                    className={`cursor-pointer transition-colors ${selectedLead?.id === l.id ? 'bg-cyan-950/20 text-cyan-300' : 'hover:bg-slate-900/20'}`}
                  >
                    <td className="p-3">
                      <span className="font-semibold text-white block">{l.name}</span>
                      <span className="text-[10px] text-slate-500">{l.company}</span>
                    </td>
                    <td className="p-3 font-mono font-bold">${l.value.toLocaleString()}</td>
                    <td className="p-3">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${getScoreColor(l.score)}`}>
                        {l.score}/100
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="text-[10px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded font-semibold">{l.status}</span>
                    </td>
                    <td className="p-3 text-slate-400">{l.assignedTo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Lead Details Sidebar Drawer */}
        <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800 space-y-6">
          {selectedLead ? (
            <>
              {/* Profile Card */}
              <div className="border-b border-slate-800 pb-4">
                <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest font-bold">ACTIVE LEAD SPECIFICATION</span>
                <h3 className="text-base font-bold text-white mt-1.5">{selectedLead.name}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{selectedLead.company} • {selectedLead.source}</p>
                
                {/* AI Recalculate Scoring buttons */}
                <div className="flex items-center justify-between bg-slate-950/40 border border-slate-850 p-2.5 rounded-lg mt-4">
                  <div>
                    <span className="text-[8px] font-mono text-slate-500 uppercase">Interactive AI Score</span>
                    <span className="block font-mono font-bold text-white text-base mt-0.5">{selectedLead.score} Probability</span>
                  </div>
                  <button
                    onClick={() => triggerAILeadScoring(selectedLead.id)}
                    disabled={isScoringInProgress}
                    className="p-1 px-2.5 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-slate-950 text-[10px] font-bold rounded-md flex items-center gap-1 cursor-pointer transition-all"
                  >
                    <Sparkles className="w-3 h-3 text-slate-950 fill-slate-950" />
                    <span>{isScoringInProgress ? 'Scoring...' : 'AI Recalculate'}</span>
                  </button>
                </div>
              </div>

              {/* Notes systems */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase font-mono block">Workspace Notes</span>
                <div className="max-h-24 overflow-y-auto space-y-1.5 text-xs text-slate-300">
                  {selectedLead.notes.length === 0 ? (
                    <span className="text-slate-500 text-[11px] italic">No active notes entered.</span>
                  ) : (
                    selectedLead.notes.map((n, idx) => (
                      <p key={idx} className="p-2 rounded bg-slate-950/30 border border-slate-800/80 leading-relaxed text-[11px]">{n}</p>
                    ))
                  )}
                </div>
              </div>

              {/* Activity Timeline */}
              <div className="space-y-3">
                <span className="text-[10px] font-bold text-slate-500 uppercase font-mono block">Activity logs</span>
                <div className="space-y-3 max-h-44 overflow-y-auto">
                  {selectedLead.timeline.map((item, idx) => (
                    <div key={idx} className="relative pl-4 border-l border-slate-800 text-[11px]">
                      <span className="absolute -left-[3.5px] top-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="font-semibold">{item.title}</span>
                        <span className="text-[9px] text-slate-500">{item.date}</span>
                      </div>
                      <p className="text-slate-500 mt-0.5">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="p-8 text-center text-slate-500 text-xs italic">Select a prospect from the directory to review analytics configurations.</div>
          )}
        </div>
      </div>

      {/* Add Lead Form Dialog Popover */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl w-full max-w-md space-y-6">
            <h3 className="font-bold text-white text-base font-display">Capture Incoming Prospect</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-mono text-[9px] uppercase tracking-wider block mb-1">Target Name</label>
                  <input required placeholder="E.g. Diana Prince" value={formName} onChange={e=>setFormName(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white" />
                </div>
                <div>
                  <label className="text-slate-400 font-mono text-[9px] uppercase tracking-wider block mb-1">Company</label>
                  <input required placeholder="Themyscira Ent" value={formCompany} onChange={e=>setFormCompany(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white" />
                </div>
              </div>

              <div>
                <label className="text-slate-400 font-mono text-[9px] uppercase tracking-wider block mb-1">Work Email</label>
                <input required type="email" placeholder="diana@amazon.com" value={formEmail} onChange={e=>setFormEmail(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-mono text-[9px] uppercase tracking-wider block mb-1">Contract value</label>
                  <input required type="number" value={formValue} onChange={e=>setFormValue(Number(e.target.value))} className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white" />
                </div>
                <div>
                  <label className="text-slate-400 font-mono text-[9px] uppercase tracking-wider block mb-1">Status</label>
                  <select value={formStatus} onChange={e=>setFormStatus(e.target.value as any)} className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white">
                    {['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiating', 'Won'].map(st => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-400 font-mono text-[9px] uppercase tracking-wider block mb-1">Prospect Notes</label>
                <textarea rows={2} value={formNotes} onChange={e=>setFormNotes(e.target.value)} placeholder="Enter details..." className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white" />
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button type="button" onClick={()=>setIsAddOpen(false)} className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 rounded text-slate-300">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 rounded text-slate-950 font-bold">Inject Lead</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// 7. Sales Pipeline (Deals Kanban Board)
export const PipelinePage: React.FC = () => {
  const { leads, updateLeadStatus } = useCRM();

  // Distinct Pipeline Stages
  const stages: Lead['status'][] = ['Qualified', 'Proposal', 'Negotiating', 'Won'];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold font-display text-white">Interactive Deals Kanban Board</h1>
        <p className="text-xs text-slate-400">Shift pipeline stages to calculate dynamic forecasting velocities.</p>
      </div>

      {/* Kanban Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto min-h-[500px]">
        {stages.map(stage => {
          const stageLeads = leads.filter(l => l.status === stage);
          const stageSum = stageLeads.reduce((acc, curr) => acc + curr.value, 0);

          return (
            <div key={stage} className="p-3 rounded-xl bg-slate-900/30 border border-slate-900/60 flex flex-col h-full space-y-3 min-w-[220px]">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                <div>
                  <h4 className="text-xs font-bold text-white font-mono uppercase">{stage}</h4>
                  <span className="text-[10px] text-slate-500 block font-mono">Forecast: <span className="text-cyan-400 font-semibold">${stageSum.toLocaleString()}</span></span>
                </div>
                <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded">
                  {stageLeads.length}
                </span>
              </div>

              {/* Cards Log */}
              <div className="flex-1 space-y-3 max-h-[480px] overflow-y-auto">
                {stageLeads.length === 0 ? (
                  <div className="p-4 text-center rounded border border-dashed border-slate-800 text-[10px] text-slate-600 italic">No deals in this stage.</div>
                ) : (
                  stageLeads.map(l => (
                    <div key={l.id} className="p-3 rounded-lg bg-slate-950 border border-slate-850 text-xs space-y-2 group shadow-sm hover:border-slate-700 transition-colors">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="font-semibold text-white block">{l.name}</span>
                          <span className="text-[10px] text-slate-500">{l.company}</span>
                        </div>
                        <span className="text-[10px] font-mono font-bold text-cyan-400">${(l.value / 1000).toFixed(0)}k</span>
                      </div>

                      {/* Transpose button trigger */}
                      <div className="flex items-center justify-between pt-1 border-t border-slate-900/60">
                        <span className="text-[9px] font-mono text-slate-500 uppercase">Actions:</span>
                        <div className="flex gap-1.5">
                          {stage !== 'Qualified' && (
                            <button 
                              onClick={() => {
                                const prevIdx = stages.indexOf(stage) - 1;
                                updateLeadStatus(l.id, stages[prevIdx]);
                              }}
                              className="text-[9px] text-slate-500 hover:text-white px-1 py-0.5 bg-slate-900 border border-slate-850 hover:bg-slate-850 rounded"
                            >
                              ◀ Back
                            </button>
                          )}
                          {stage !== 'Won' && (
                            <button 
                              onClick={() => {
                                const nextIdx = stages.indexOf(stage) + 1;
                                updateLeadStatus(l.id, stages[nextIdx]);
                              }}
                              className="text-[9px] text-cyan-400 hover:text-white px-2 py-0.5 bg-cyan-950/20 border border-cyan-500/10 rounded"
                            >
                              Next Stage ▶
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 6. Customers Page
export const CustomersPage: React.FC = () => {
  const { customers, addCustomer } = useCRM();
  const [filter, setFilter] = useState<'All' | 'High Value' | 'Onboarding' | 'Churned'>('All');
  const [search, setSearch] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);

  // States for new Customer Form
  const [cName, setCName] = useState('');
  const [cCompany, setCCompany] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cPlan, setCPlan] = useState<'Growth' | 'Enterprise' | 'Scale'>('Growth');
  const [cRev, setCRev] = useState(24000);

  const getPlanColor = (p: string) => {
    if (p === 'Enterprise') return 'text-yellow-400 bg-yellow-950/20 border-yellow-500/25';
    if (p === 'Scale') return 'text-cyan-400 bg-cyan-950/20 border-cyan-500/25';
    return 'text-slate-400 bg-slate-900 border-slate-800';
  };

  const filtered = customers.filter(c => {
    const textMatch = c.name.toLowerCase().includes(search.toLowerCase()) || c.company.toLowerCase().includes(search.toLowerCase());
    if (filter === 'All') return textMatch;
    if (filter === 'High Value') return textMatch && c.revenue >= 48000;
    if (filter === 'Onboarding') return textMatch && c.status === 'Onboarding';
    if (filter === 'Churned') return textMatch && c.status === 'Churned';
    return textMatch;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCustomer({
      name: cName,
      company: cCompany,
      email: cEmail,
      plan: cPlan,
      revenue: Number(cRev),
      status: 'Onboarding',
      healthScore: 80, // default good score
      segments: ['Growth Sector', 'Onboarding Account'],
      lastActive: new Date().toISOString().split('T')[0]
    });
    setIsAddOpen(false);
    setCName('');
    setCCompany('');
    setCEmail('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-display text-white">Customers Directory</h1>
          <p className="text-xs text-slate-400">Review health scoring indexes, segmented clusters, and purchasing records.</p>
        </div>
        <button 
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-bold rounded-lg shadow cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Onboard New Account</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        
        <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl">
          {['All', 'High Value', 'Onboarding', 'Churned'].map(opt => (
            <button
              key={opt}
              onClick={() => setFilter(opt as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${filter === opt ? 'bg-cyan-600 text-slate-950' : 'text-slate-400 hover:text-white'}`}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="flex items-center relative max-w-xs w-full">
          <input 
            type="text" 
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search company or directory..."
            className="w-full bg-slate-900/40 border border-slate-800/80 text-white text-xs px-3.5 py-1.5 pl-9 rounded-xl outline-none"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3" />
        </div>
      </div>

      {/* Directory Grids */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(c => (
          <div key={c.id} className="p-5 rounded-xl bg-slate-900/30 border border-slate-800/80 space-y-4">
            
            <div className="flex justify-between items-start border-b border-slate-900 pb-3">
              <div>
                <h3 className="font-bold text-white text-sm">{c.name}</h3>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">{c.company} • {c.email}</p>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${getPlanColor(c.plan)}`}>
                {c.plan} Tier
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <span className="text-[9px] text-slate-500 font-mono uppercase block">Total LTV</span>
                <span className="font-mono font-bold text-white block mt-0.5">${c.revenue.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-[9px] text-slate-500 font-mono uppercase block">Health Indicator</span>
                <span className={`font-mono font-bold block mt-0.5 ${c.healthScore >= 80 ? 'text-emerald-400' : 'text-red-400'}`}>{c.healthScore}/100</span>
              </div>
              <div>
                <span className="text-[9px] text-slate-500 font-mono uppercase block">Session Last</span>
                <span className="font-mono text-slate-300 block mt-0.5">{c.lastActive}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-900/60 text-[10px] text-slate-400 leading-relaxed font-sans">
              <span className="font-bold text-slate-300">Transaction Registry:</span> {c.purchaseHistory[0]?.item || 'Registration Renewals'} (${(c.revenue * 0.1).toFixed(0)} addons)
            </div>
          </div>
        ))}
      </div>

      {/* Modal addition Customer */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl w-full max-w-md space-y-6">
            <h3 className="font-bold text-white text-base font-display">Deploy Loyalty Account</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-400 font-mono text-[9px] uppercase tracking-wider block mb-1">Company Contact Name</label>
                <input required placeholder="E.g. Diana Prince" value={cName} onChange={e=>setCName(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white" />
              </div>
              <div>
                <label className="text-slate-400 font-mono text-[9px] uppercase tracking-wider block mb-1">Company Domain</label>
                <input required placeholder="Themyscira Corp" value={cCompany} onChange={e=>setCCompany(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white" />
              </div>
              <div>
                <label className="text-slate-400 font-mono text-[9px] uppercase tracking-wider block mb-1">Email</label>
                <input required type="email" placeholder="diana@comp.com" value={cEmail} onChange={e=>setCEmail(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-mono text-[9px] uppercase tracking-wider block mb-1">Plan contract</label>
                  <select value={cPlan} onChange={e=>setCPlan(e.target.value as any)} className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white">
                    {['Growth', 'Scale', 'Enterprise'].map(pl => (
                      <option key={pl} value={pl}>{pl}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 font-mono text-[9px] uppercase tracking-wider block mb-1">Revenue amount</label>
                  <input required type="number" value={cRev} onChange={e=>setCRev(Number(e.target.value))} className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white" />
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button type="button" onClick={()=>setIsAddOpen(false)} className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 rounded text-slate-300">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 rounded text-slate-950 font-bold">Onboard Account</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// 8. Task Management Page
export const TasksPage: React.FC = () => {
  const { tasks, addTask, toggleTaskCompleted, teamMembers } = useCRM();
  const [draftTitle, setDraftTitle] = useState('');
  const [draftPriority, setDraftPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [draftAssignment, setDraftAssignment] = useState('Jane Foster');
  const [draftCategory, setDraftCategory] = useState<'Sales' | 'Follow-up' | 'Review' | 'Marketing' | 'Support'>('Sales');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim()) return;
    addTask({
      title: draftTitle,
      priority: draftPriority,
      dueDate: new Date().toISOString().split('T')[0],
      assignedTo: draftAssignment,
      category: draftCategory
    });
    setDraftTitle('');
  };

  const getPriorityColor = (p: string) => {
    if (p === 'High') return 'text-red-400 bg-red-950/20';
    if (p === 'Medium') return 'text-yellow-400 bg-yellow-950/20';
    return 'text-slate-500 bg-slate-900';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold font-display text-white">Daily Tasks Planner</h1>
        <p className="text-xs text-slate-400 font-mono">Synchronize individual sales follow-ups and reviews assignments metrics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Planner inputs (Col span 1) */}
        <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800 space-y-4 h-fit">
          <span className="text-xs font-bold text-white font-mono uppercase block">Queue New Assignment</span>
          <form onSubmit={handleCreate} className="space-y-4 text-xs font-sans">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Task Definition</label>
              <input required value={draftTitle} onChange={e=>setDraftTitle(e.target.value)} placeholder="Draft custom contract SLA..." className="w-full bg-slate-950 border border-slate-850 p-2 text-white rounded outline-none" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Priority</label>
                <select value={draftPriority} onChange={e=>setDraftPriority(e.target.value as any)} className="w-full bg-slate-950 border border-slate-850 p-2 text-white rounded">
                  {['Low', 'Medium', 'High'].map(pr => <option key={pr} value={pr}>{pr}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Department</label>
                <select value={draftCategory} onChange={e=>setDraftCategory(e.target.value as any)} className="w-full bg-slate-950 border border-slate-850 p-2 text-white rounded">
                  {['Sales', 'Follow-up', 'Review', 'Marketing', 'Support'].map(ct => <option key={ct} value={ct}>{ct}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Assignee</label>
              <select value={draftAssignment} onChange={e=>setDraftAssignment(e.target.value)} className="w-full bg-slate-950 border border-slate-850 p-2 text-white rounded">
                {teamMembers.map(tm => <option key={tm.name} value={tm.name}>{tm.name}</option>)}
              </select>
            </div>

            <button type="submit" className="w-full py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-lg text-xs">Assign Task</button>
          </form>
        </div>

        {/* Action List (Col span 2) */}
        <div className="lg:col-span-2 p-5 rounded-xl bg-slate-900/40 border border-slate-800 space-y-4">
          <span className="text-xs font-bold text-white font-mono uppercase block">{tasks.filter(t=>!t.completed).length} active todo operations</span>
          
          <div className="space-y-2">
            {tasks.map(task => (
              <div 
                key={task.id} 
                className={`p-3 rounded-lg bg-slate-950 border transition-all flex items-center justify-between gap-3 text-xs ${task.completed ? 'border-slate-900 opacity-60' : 'border-slate-850 hover:border-slate-750'}`}
              >
                <div className="flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    checked={task.completed} 
                    onChange={() => toggleTaskCompleted(task.id)}
                    className="w-4 h-4 text-cyan-500 bg-slate-900 border-slate-800 rounded focus:ring-cyan-500"
                  />
                  <div>
                    <span className={`font-semibold block text-slate-200 ${task.completed ? 'line-through text-slate-500' : ''}`}>{task.title}</span>
                    <span className="text-[9px] text-slate-500 uppercase font-mono">{task.assignedTo} • Due {task.dueDate}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                  <span className="text-[9px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded font-mono">
                    {task.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 9. Calendar & 10. Meetings Scheduler
export const SalesCalendarPage: React.FC = () => {
  const { meetings, scheduleMeeting, teamMembers } = useCRM();
  
  // Custom Scheduler Form States
  const [draftTitle, setDraftTitle] = useState('');
  const [draftDate, setDraftDate] = useState('2026-06-19');
  const [draftTime, setDraftTime] = useState('11:00 AM');
  const [draftHost, setDraftHost] = useState('Jane Foster');
  const [draftClient, setDraftClient] = useState('');
  const [draftPlatform, setDraftPlatform] = useState<'Google Meet' | 'Zoom' | 'Slack Call' | 'In Person'>('Google Meet');

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim() || !draftClient.trim()) return;
    scheduleMeeting({
      title: draftTitle,
      date: draftDate,
      time: draftTime,
      duration: '45 mins',
      attendees: [draftHost, draftClient],
      platform: draftPlatform,
      notes: 'Reviewing automated integration solutions.'
    });
    setDraftTitle('');
    setDraftClient('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold font-display text-white">Advanced Sales Calendar</h1>
        <p className="text-xs text-slate-400 font-mono">Coordinate client onboarding webinars alignment meetings schedules.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Scheduler Form */}
        <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800 space-y-4">
          <span className="text-xs font-bold text-white font-mono uppercase block">Sync New Session</span>
          
          <form onSubmit={handleBooking} className="space-y-4 text-xs font-sans">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Session Title</label>
              <input required value={draftTitle} onChange={e=>setDraftTitle(e.target.value)} placeholder="Wayne Ent Security Review" className="w-full bg-slate-950 border border-slate-850 p-2 text-white rounded outline-none" />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Target Account Client Contact</label>
              <input required value={draftClient} onChange={e=>setDraftClient(e.target.value)} placeholder="Oliver Queen" className="w-full bg-slate-950 border border-slate-850 p-2 text-white rounded outline-none" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Date</label>
                <input required type="date" value={draftDate} onChange={e=>setDraftDate(e.target.value)} className="w-full bg-slate-950 border border-slate-850 p-2 text-white rounded outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Time</label>
                <input required placeholder="10:00 AM" value={draftTime} onChange={e=>setDraftTime(e.target.value)} className="w-full bg-slate-950 border border-slate-850 p-2 text-white rounded outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Conferencing Platform</label>
                <select value={draftPlatform} onChange={e=>setDraftPlatform(e.target.value as any)} className="w-full bg-slate-950 border border-slate-850 p-2 text-white rounded">
                  {['Google Meet', 'Zoom', 'Slack Call', 'In Person'].map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Host Organizer</label>
                <select value={draftHost} onChange={e=>setDraftHost(e.target.value)} className="w-full bg-slate-955 border border-slate-850 p-2 text-white rounded">
                  {teamMembers.map(tm => <option key={tm.name} value={tm.name}>{tm.name}</option>)}
                </select>
              </div>
            </div>

            <button type="submit" className="w-full py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-lg text-xs shadow-md">Deploy Meeting Link</button>
          </form>
        </div>

        {/* Day Grid Details */}
        <div className="lg:col-span-2 p-5 rounded-xl bg-slate-900/40 border border-slate-800 space-y-4">
          <span className="text-xs font-bold text-white uppercase font-mono block">Planned Sessions Diary ({meetings.length})</span>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {meetings.map(meeting => (
              <div key={meeting.id} className="p-4 rounded-xl bg-slate-950 border border-slate-850/80 hover:border-slate-700/80 transition-all text-xs space-y-3 relative group">
                <span className="absolute top-4 right-4 text-[9px] font-mono text-cyan-400 border border-cyan-500/10 px-2 py-0.5 rounded bg-cyan-950/20">{meeting.platform}</span>
                <div>
                  <h4 className="font-bold text-white leading-relaxed truncate max-w-[150px]">{meeting.title}</h4>
                  <span className="text-[10px] text-slate-500 uppercase font-mono mt-0.5 block">{meeting.date} at {meeting.time}</span>
                </div>
                <div className="border-t border-slate-900/60 pt-2.5">
                  <span className="text-[9px] font-mono text-slate-400 block uppercase font-bold">Attendees:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {meeting.attendees.map(att => (
                      <span key={att} className="text-[9px] bg-slate-900 px-2 py-0.5 rounded text-slate-300 font-mono">{att}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 13. Team Management Page
export const TeamPage: React.FC = () => {
  const { teamMembers, role } = useCRM();

  const permissionMatrix = {
    super_admin: ['Full Root Workspace Control', 'SLA Inbound Integrations and APIs editing', 'Enterprise Billing & Stripe configuration overrides', 'System Security Roles & IAM management'],
    admin: ['Full Read/Write Access on Pipelines', 'Standard Settings and Themes preferences edit', 'Team members list & activity directory management', 'Advanced Reports exports and views'],
    manager: ['Full Leads directory creation & updates', 'Kanban Board Deals stage updates', 'Operational reports views', 'Team member availability statuses'],
    sales_agent: ['Direct assigned leads view & notes edit', 'Tasks checklists completion', 'Calendar sessions and meetings scheduler', 'General operational dashboards'],
    viewer: ['Read-only workspace directories view', 'Interactive pipelines view-only access', 'Assigned workspace calendar view', 'Advanced report view-only summaries']
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold font-display text-white">Team & Security Access</h1>
        <p className="text-xs text-slate-400 font-mono">Provision team roles, check decentralized folder access permissions, and edit directories.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Team List (Col span 2) */}
        <div className="lg:col-span-2 p-5 rounded-xl bg-slate-900/40 border border-slate-800 space-y-4">
          <span className="text-xs font-bold text-white font-mono uppercase block">Active Directory ({teamMembers.length} seats occupied)</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {teamMembers.map(tm => (
              <div key={tm.id} className="p-4 rounded-xl bg-slate-950 border border-slate-850/85 flex items-center justify-between text-xs hover:border-slate-700/80 transition-colors">
                <div className="flex items-center gap-3">
                  <img src={tm.avatar} alt="Avatar" className="w-10 h-10 rounded-full border border-slate-800" />
                  <div>
                    <h4 className="font-bold text-white">{tm.name}</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">{tm.role}</p>
                    <span className="text-[9px] bg-slate-900 text-slate-400 font-mono px-1.5 py-0.5 rounded inline-block mt-1 font-semibold uppercase">{tm.department}</span>
                  </div>
                </div>

                <div className="text-right flex flex-col justify-between h-full space-y-4">
                  <span className={`inline-block w-2 h-2 rounded-full ${tm.status === 'Online' ? 'bg-emerald-500' : tm.status === 'In Meeting' ? 'bg-cyan-500' : 'bg-slate-700'}`} />
                  <span className="text-[8px] font-mono text-slate-500">{tm.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Role Permissions Card */}
        <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
          <div className="border-b border-slate-900 pb-3 flex items-center justify-between">
            <div>
              <span className="text-[8px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">Security Compliance</span>
              <h4 className="text-xs font-bold text-white mt-1 uppercase font-mono">{role} Permissions List</h4>
            </div>
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>

          <ul className="space-y-2 text-xs text-slate-300">
            {permissionMatrix[role]?.map((perm: string) => (
              <li key={perm} className="flex items-start gap-2 h-auto">
                <span className="text-cyan-400 font-bold block select-none mt-0.5">•</span>
                <span>{perm}</span>
              </li>
            )) || <li className="text-slate-500">No matrix mapped.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
};

// 14. Notifications Page
export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useCRM();

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-display text-white">SLA Alerts Center</h1>
          <p className="text-xs text-slate-400 font-mono">Review system alerts logs, lead score warnings, and invoice payments notifications.</p>
        </div>
        <button 
          onClick={markAllNotificationsRead}
          className="text-xs text-cyan-400 hover:normal-case font-bold uppercase tracking-wider font-mono hover:underline cursor-pointer"
        >
          Acknowledge All Alerts
        </button>
      </div>

      <div className="space-y-2">
        {notifications.map(n => (
          <div 
            key={n.id} 
            onClick={() => markNotificationRead(n.id)}
            className={`p-4 rounded-xl border transition-all flex items-start gap-4 cursor-pointer text-xs ${!n.read ? 'bg-cyan-950/20 border-l-cyan-500 border-l-2' : 'bg-slate-900/40 border-slate-900'}`}
          >
            <div className={`p-2 rounded-lg ${!n.read ? 'bg-cyan-500/10 text-cyan-300' : 'bg-slate-950 text-slate-500'}`}>
              {n.type === 'lead' ? <Sparkles className="w-4 h-4" /> : n.type === 'meeting' ? <Calendar className="w-4 h-4" /> : <Layers className="w-4 h-4" />}
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-baseline">
                <h4 className="font-bold text-white">{n.title}</h4>
                <span className="text-[10px] text-slate-500 font-mono">{n.timestamp}</span>
              </div>
              <p className="text-slate-400 mt-1 leading-relaxed">{n.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 16. Integrations Hub
export const IntegrationsPage: React.FC = () => {
  const { integrations, toggleIntegration } = useCRM();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold font-display text-white">Integrations Hub</h1>
        <p className="text-xs text-slate-400 font-mono">Connect corporate tools, mail accounts, and Stripe invoices automations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {integrations.map(app => (
          <div key={app.id} className="p-5 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between space-y-4">
            
            <div className="flex items-start justify-between border-b border-slate-900 pb-3">
              <div>
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <span className="inline-block px-1.5 py-0.5 rounded bg-slate-950 text-[10px] text-cyan-400 font-mono uppercase border border-slate-800">{app.category}</span>
                </h3>
                <h4 className="font-bold text-slate-200 mt-2 text-xs">{app.name}</h4>
              </div>
              
              <button 
                onClick={() => toggleIntegration(app.id)}
                className={`text-[10px] font-bold font-mono uppercase px-3 py-1 rounded-lg border cursor-pointer transition-all ${
                  app.connected 
                    ? 'text-emerald-400 bg-emerald-950/20 border-emerald-500/30' 
                    : 'text-slate-400 hover:text-white bg-slate-950 border-slate-800'
                }`}
              >
                {app.connected ? 'Connected' : 'Sync Tool'}
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">{app.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
