import React, { useState } from 'react';
import { useCRM, ViewType } from '../context/CRMContext';
import { 
  ArrowRight, ShieldCheck, Zap, Mail, ChevronRight, HelpCircle, 
  Search, Users, Star, ArrowUpRight, Check, MapPin, Briefcase, 
  Video, Calendar, MessageSquare, Code, DollarSign, Lock, Sparkles, Building
} from 'lucide-react';
import { BLOG_POSTS, FAQ_ITEMS, TESTIMONIALS, CAREER_ROLES } from '../constants';

// Shareable SaaS Top Navbar for public marketing site
export const SaaSHeader: React.FC = () => {
  const { setView, isLoggedIn } = useCRM();
  
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/85 border-b border-slate-900/60 backdrop-blur-md px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('landing')}>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 text-white font-bold font-display shadow-md">
          CF
        </div>
        <span className="font-bold font-display text-white text-base tracking-tight">ClientFlow CRM</span>
      </div>

      <div className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
        <button onClick={() => setView('landing')} className="hover:text-white transition-colors cursor-pointer">Platform</button>
        <button onClick={() => setView('features')} className="hover:text-white transition-colors cursor-pointer">Features</button>
        <button onClick={() => setView('pricing')} className="hover:text-white transition-colors cursor-pointer">Pricing</button>
        <button onClick={() => setView('blog')} className="hover:text-white transition-colors cursor-pointer">Resources</button>
        <button onClick={() => setView('careers')} className="hover:text-white transition-colors cursor-pointer">Careers</button>
        <button onClick={() => setView('help-center')} className="hover:text-white transition-colors cursor-pointer">Docs</button>
        <button onClick={() => setView('contact')} className="hover:text-white transition-colors cursor-pointer">Contact</button>
      </div>

      <div className="flex items-center gap-3">
        {isLoggedIn ? (
          <button 
            onClick={() => setView('dashboard')} 
            className="text-xs bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg font-medium border border-slate-800 transition-all cursor-pointer"
          >
            Enter App Console
          </button>
        ) : (
          <>
            <button onClick={() => setView('login')} className="text-xs text-slate-300 hover:text-white px-3 py-2 cursor-pointer">Login</button>
            <button onClick={() => setView('signup')} className="text-xs bg-cyan-600 hover:bg-cyan-500 text-slate-100 px-4 py-2 rounded-lg font-bold shadow-md shadow-cyan-500/20 transition-all cursor-pointer">Sign up</button>
          </>
        )}
      </div>
    </nav>
  );
};

export const SaaSFooter: React.FC = () => {
  const { setView } = useCRM();
  return (
    <footer className="bg-slate-950 border-t border-slate-900 px-6 py-12 text-slate-400">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500 text-white font-bold font-display">CF</div>
            <span className="font-bold text-white font-display text-base tracking-tight">ClientFlow CRM</span>
          </div>
          <p className="text-xs leading-relaxed max-w-sm">
            Empowering modern high-performance sales divisions with unified data orchestration, pipeline transparency, and predictive analytics scoring.
          </p>
          <div className="text-[10px] text-slate-500">
            © 2026 ClientFlow Inc. Enterprise Global Solutions. All rights reserved.
          </div>
        </div>

        <div>
          <h5 className="text-xs font-bold text-white mb-4 uppercase tracking-wider font-mono">Product Suite</h5>
          <ul className="space-y-2 text-xs">
            <li><button onClick={() => setView('features')} className="hover:text-white transition-colors">Pipeline Management</button></li>
            <li><button onClick={() => setView('features')} className="hover:text-white transition-colors">AI Lead Scoring</button></li>
            <li><button onClick={() => setView('pricing')} className="hover:text-white transition-colors">Enterprise SLA Agreements</button></li>
            <li><button onClick={() => setView('integrations')} className="hover:text-white transition-colors">Connected Integrations</button></li>
          </ul>
        </div>

        <div>
          <h5 className="text-xs font-bold text-white mb-4 uppercase tracking-wider font-mono">Resources</h5>
          <ul className="space-y-2 text-xs">
            <li><button onClick={() => setView('blog')} className="hover:text-white transition-colors">Strategic Insights</button></li>
            <li><button onClick={() => setView('help-center')} className="hover:text-white transition-colors">Docs Sandbox</button></li>
            <li><button onClick={() => setView('changelog')} className="hover:text-white transition-colors">Platform Changelogs</button></li>
            <li><button onClick={() => setView('contact')} className="hover:text-white transition-colors">Support Center</button></li>
          </ul>
        </div>

        <div>
          <h5 className="text-xs font-bold text-white mb-4 uppercase tracking-wider font-mono">Compliance</h5>
          <ul className="space-y-2 text-xs">
            <li><button onClick={() => setView('privacy')} className="hover:text-white transition-colors">Privacy Principles</button></li>
            <li><button onClick={() => setView('terms')} className="hover:text-white transition-colors">Terms of Operations</button></li>
            <li><button onClick={() => setView('careers')} className="hover:text-white transition-colors">Careers</button></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

// 1. Landing Page
export const LandingPage: React.FC = () => {
  const { setView } = useCRM();
  const [newsEmail, setNewsEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div className="bg-slate-950 text-slate-200">
      <SaaSHeader />
      
      {/* Hero Section */}
      <section className="relative px-6 pt-16 pb-20 max-w-7xl mx-auto text-center space-y-8 overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-cyan-500/10 via-transparent to-transparent -z-10 h-100" />
        
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/40 border border-cyan-500/25 text-cyan-400 text-xs font-semibold rounded-full">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>V4.2.0 Active: Advanced Predictive Pipeline Insights</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold font-display tracking-tight text-white max-w-4xl mx-auto leading-tight">
          The Enterprise Sales Hub for <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">Unstoppable Teams</span>
        </h1>

        <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          Unify your leads databases, forecast revenues with precision, configure team permissions, and boost pipeline velocity. Built for ambitious enterprises.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button 
            onClick={() => setView('signup')} 
            className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-xl shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all hover:scale-102 cursor-pointer text-sm"
          >
            <span>Start Free Trial</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setView('dashboard')} 
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl border border-slate-800 transition-all cursor-pointer text-sm"
          >
            Explore Interactive Demo
          </button>
        </div>

        {/* Demo Video/Console placeholder */}
        <div className="mt-14 p-2 rounded-2xl bg-slate-900/60 border border-slate-800 max-w-5xl mx-auto shadow-2xl relative group">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 opacity-30 blur-md transition-all group-hover:opacity-50" />
          <div className="relative rounded-xl overflow-hidden bg-slate-950 p-6 flex flex-col justify-center min-h-[300px] border border-slate-800">
            <span className="text-[10px] text-slate-500 font-mono absolute top-4 left-4">CLIENTFLOW INTERP_CONSOLE</span>
            <div className="space-y-4 max-w-md mx-auto text-center z-10">
              <span className="h-10 w-10 mx-auto rounded-full bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400">
                <Video className="w-5 h-5 animate-pulse" />
              </span>
              <h3 className="font-display font-semibold text-white text-base">Watch 2-Minute Execution Discovery</h3>
              <p className="text-xs text-slate-400">See how ClientFlow dynamically Scores incoming leads, organizes active Kanban deals pipelines, and triggers Stripe invoicing.</p>
              <button onClick={() => setView('dashboard')} className="mt-2 text-xs bg-slate-900 border border-slate-800 hover:bg-slate-800 text-cyan-300 font-semibold px-4 py-2 rounded-lg">Enter Sandbox Console</button>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Companies */}
      <section className="py-12 border-y border-slate-900/60 bg-slate-950/40 text-center max-w-7xl mx-auto px-6">
        <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest block mb-6">SUPPORTING HIGH GROWTH WORLDWIDE BRANDS</span>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center text-slate-400 text-xs font-semibold uppercase tracking-wider font-display max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-1.5"><Building className="w-4 h-4 text-cyan-500" /> STARK INDUSTRIAL</div>
          <div className="flex items-center justify-center gap-1.5"><Building className="w-4 h-4 text-cyan-500" /> CYBERDYNE SYSTEMS</div>
          <div className="flex items-center justify-center gap-1.5"><Building className="w-4 h-4 text-cyan-500" /> BAXTER LABS SPACE</div>
          <div className="flex items-center justify-center gap-1.5"><Building className="w-4 h-4 text-cyan-500" /> QUEEN CONSOLIDATED</div>
        </div>
      </section>

      {/* Core Highlights */}
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">WHY CLIENTFLOW</span>
          <h2 className="text-3xl font-bold font-display text-white">Advanced CRM Solutions Ecosystem</h2>
          <p className="text-slate-400 text-xs">Eliminate legacy manual data pipeline workflows and secure executive metrics sync.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
            <span className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 inline-block"><Zap className="w-6 h-6" /></span>
            <h3 className="font-semibold text-white font-display text-base">Interactive Kanban Pipelines</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Direct deal simulation dashboards allowing reps to progression proposals under active forecasted parameters.</p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
            <span className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 inline-block"><ShieldCheck className="w-6 h-6" /></span>
            <h3 className="font-semibold text-white font-display text-base">Decentralized Multi-Role</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Limit operations views across Administrator, Sales, Marketing, and Success positions to guarantee access compliance.</p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
            <span className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 inline-block"><Sparkles className="w-6 h-6" /></span>
            <h3 className="font-semibold text-white font-display text-base">Predictive CRM Analytics</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Dynamic machine learning models calculations computing leads suitable scores from 1 to 100.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-12 border-t border-slate-900">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">SUCCESS STORIES</span>
          <h2 className="text-2xl font-bold font-display text-white mt-1">Acclaimed by Enterprise Giants</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex flex-col justify-between space-y-6">
              <p className="text-xs italic text-slate-300 leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <img src={t.image} alt={t.author} className="w-10 h-10 rounded-full border border-slate-800" />
                <div>
                  <h4 className="text-xs font-bold text-white">{t.author}</h4>
                  <p className="text-[10px] text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-900 text-center space-y-12">
        <div className="max-w-xl mx-auto space-y-3">
          <h2 className="text-2xl font-bold font-display text-white">Unified Workspace, Unlocked Velocity</h2>
          <p className="text-xs text-slate-400">All features, zero installation bottlenecks. Test ClientFlow for free today.</p>
          <button onClick={() => setView('pricing')} className="mt-3 text-xs text-cyan-400 font-semibold hover:underline flex items-center gap-1 justify-center mx-auto">
            <span>View detailed plans pricing comparisons</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-slate-950 border-t border-slate-900 px-6">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h3 className="font-display font-semibold text-white text-lg">Inbound Sales Automation updates</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">Subscribe to our monthly newsletter covering pipeline acceleration strategies, AI scoring logic, and compliance.</p>
          
          {subscribed ? (
            <div className="text-xs text-emerald-400 font-medium">Thank you for subscribing! Keep checking your workspace inbox.</div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); if (newsEmail) setSubscribed(true); }} className="flex max-w-md mx-auto gap-2">
              <input 
                type="email" 
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                placeholder="Enter workspace email..."
                required
                className="flex-1 bg-slate-900 border border-slate-800 text-xs text-white rounded-lg px-3 py-2 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
              />
              <button type="submit" className="bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs">Subscribe</button>
            </form>
          )}
        </div>
      </section>

      <SaaSFooter />
    </div>
  );
};

// 2. Features Page
export const FeaturesPage: React.FC = () => {
  return (
    <div className="bg-slate-950 text-slate-200">
      <SaaSHeader />
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">PRODUCT FEATURES</span>
          <h1 className="text-3xl sm:text-5xl font-bold font-display text-white">Engineered for Massive Conversion</h1>
          <p className="text-slate-400 text-xs sm:text-sm">Explore ClientFlow’s robust operational dashboards optimized for quick team alignment.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-[10px] bg-cyan-900/30 border border-cyan-800/60 p-1.5 px-3 rounded-full text-cyan-300 font-mono font-bold uppercase">Automated Pipeline</span>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-white">Visual Stage Drag-and-Drop board</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Track and customize sales stages with real-time value forecasts. Instantly transition leads from Contacted to Proposal and Negotiating categories while our background computations align ROI targets.
            </p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-500" /> Automated task creation on stage upgrades</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-500" /> Revenue probability multipliers calculation</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-500" /> Dedicated assignees alert integrations</li>
            </ul>
          </div>
          <div className="p-6 bg-slate-900/40 border border-slate-800/80 rounded-2xl min-h-[220px] flex items-center justify-center text-center">
            <span className="text-xs font-mono text-slate-500 uppercase">[Interactive Board Pipeline UI in CRM App Console]</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
          <div className="p-6 bg-slate-900/40 border border-slate-800/80 rounded-2xl min-h-[220px] flex items-center justify-center text-center md:order-2">
            <span className="text-xs font-mono text-slate-500 uppercase">[AI Scoring Engine Panel in CRM App Console]</span>
          </div>
          <div className="space-y-6 md:order-1">
            <span className="text-[10px] bg-cyan-900/30 border border-cyan-800/60 p-1.5 px-3 rounded-full text-cyan-300 font-mono font-bold uppercase">Intelligent Scoring</span>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-white">Predictive Lead scoring algorithm</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Never waste hours chasing cold addresses. Our machine learning modeling evaluates client corporate Suitability, active email touch points, and past communications.
            </p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-500" /> Score ranks updated automatically with email actions</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-500" /> High score trigger direct Slack push notes</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-500" /> Interactive AI Recalculate parameters</li>
            </ul>
          </div>
        </div>
      </section>
      <SaaSFooter />
    </div>
  );
};

// 3. Pricing Page
export const PricingPage: React.FC = () => {
  const { setView } = useCRM();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  const plans = [
    {
      name: 'Growth',
      price: billingCycle === 'monthly' ? 59 : 49,
      duration: 'user/month',
      desc: 'Ideal for rapidly expanding consulting agencies or tech startups.',
      features: [
        'Up to 1,000 leads database storage',
        'Standard Sales Deals Kanban Board',
        'Interactive custom Tasks Planner',
        'Basic reporting telemetry outputs',
        'Email customer service (24h response)'
      ],
      popular: false
    },
    {
      name: 'Scale Pro',
      price: billingCycle === 'monthly' ? 119 : 99,
      duration: 'user/month',
      desc: 'Our flagship choice designed to synchronize multi-rep sales pipelines.',
      features: [
        'Uncapped leads & customers logs',
        'Predictive AI Lead Scoring calculation module',
        'Multi-role access configuration permissions',
        'Slack & Zoom active apps integrations',
        'Weekly Scheduled reports auto-delivery',
        'Priority SLA tech support (4h feedback)'
      ],
      popular: true
    },
    {
      name: 'Enterprise Ultra',
      price: billingCycle === 'monthly' ? 249 : 199,
      duration: 'user/month',
      desc: 'Ultimate compliance safety for massive corporate organizations.',
      features: [
        'Everything in Scale Pro tier included',
        'Decentralized single-tenant cloud tunnels',
        'Dedicated Solutions Engineer assignee',
        'Custom webhooks and REST API limits',
        'Unlimited historic security compliance audit',
        'In-person training session support'
      ],
      popular: false
    }
  ];

  return (
    <div className="bg-slate-950 text-slate-200">
      <SaaSHeader />
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">TRANSPARENT TIERING</span>
          <h1 className="text-3xl sm:text-5xl font-bold font-display text-white">Investment Tailored for Scale</h1>
          <p className="text-slate-400 text-xs sm:text-sm">Commit with trust. Change plans anytime depending on team operational growth.</p>
          
          {/* Toggle Choice */}
          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 mt-4">
            <button 
              onClick={() => setBillingCycle('monthly')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${billingCycle === 'monthly' ? 'bg-cyan-600 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
            >
              Monthly billing
            </button>
            <button 
              onClick={() => setBillingCycle('annual')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 ${billingCycle === 'annual' ? 'bg-cyan-600 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
            >
              <span>Annual pricing</span>
              <span className="text-[9px] bg-emerald-500/10 text-emerald-400 font-bold px-1.5 py-0.5 rounded-full border border-emerald-500/20">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing grids */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-12">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`p-6 rounded-2xl bg-slate-900/40 border flex flex-col justify-between relative ${plan.popular ? 'border-cyan-500/80 shadow-xl shadow-cyan-500/5' : 'border-slate-800'}`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 right-6 bg-cyan-600 text-slate-950 text-[10px] font-bold uppercase px-3 py-0.5 rounded-full border border-cyan-400">
                  Most Popular
                </span>
              )}
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold font-display text-white text-lg">{plan.name}</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-[240px]">{plan.desc}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-3xl sm:text-5xl font-mono font-bold text-white">${plan.price}</span>
                  <span className="text-xs text-slate-400">/ {plan.duration}</span>
                </div>

                <div className="border-t border-slate-800 pt-6 space-y-3">
                  {plan.features.map((f, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <Check className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => setView('signup')}
                className={`w-full mt-8 py-2.5 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  plan.popular 
                    ? 'bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold shadow' 
                    : 'bg-slate-950 hover:bg-slate-900 border border-slate-800 text-white'
                }`}
              >
                <span>Select {plan.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>
      <SaaSFooter />
    </div>
  );
};

// 18. Help Center & FAQs
export const HelpCenterPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [filteredFAQS, setFilteredFAQS] = useState(FAQ_ITEMS);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) {
      setFilteredFAQS(FAQ_ITEMS);
      return;
    }
    const next = FAQ_ITEMS.filter(f => 
      f.question.toLowerCase().includes(query.toLowerCase()) || 
      f.answer.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredFAQS(next);
  };

  return (
    <div className="bg-slate-950 text-slate-200">
      <SaaSHeader />
      <section className="relative px-6 py-20 bg-slate-950 overflow-hidden text-center max-w-5xl mx-auto space-y-6">
        <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">KNOWLEDGE PORTAL</span>
        <h1 className="text-2xl sm:text-4xl font-bold font-display text-white">How can we assist you today?</h1>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">Explore technical deployment guides, permission matrix documentation, and API setups.</p>
        
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex max-w-md mx-auto items-center relative mt-6">
          <input 
            type="text" 
            value={query}
            onChange={(e) => { setQuery(e.target.value); if (!e.target.value) setFilteredFAQS(FAQ_ITEMS); }}
            placeholder="Search questions or terms..."
            className="w-full bg-slate-900 border border-slate-800 text-white text-xs px-4 py-2.5 pl-10 rounded-xl outline-none focus:border-cyan-500"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5" />
          <button type="submit" className="bg-slate-800 hover:bg-slate-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg absolute right-2">Search</button>
        </form>
      </section>

      {/* FAQs lists */}
      <section className="px-6 pb-20 max-w-4xl mx-auto space-y-4">
        <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-4">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {filteredFAQS.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-xs border border-slate-900 rounded-2xl bg-slate-900/10">No matching help articles. Try searching "AI" or "Billing".</div>
          ) : (
            filteredFAQS.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-slate-900/30 border border-slate-800/80 space-y-2">
                <h4 className="text-xs font-bold font-display text-white flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-cyan-400" />
                  <span>{faq.question}</span>
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed pl-6">{faq.answer}</p>
              </div>
            ))
          )}
        </div>
      </section>
      <SaaSFooter />
    </div>
  );
};

// 19. Contact Page
export const ContactPage: React.FC = () => {
  const [complete, setComplete] = useState(false);
  return (
    <div className="bg-slate-950 text-slate-200">
      <SaaSHeader />
      <section className="py-20 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">GET IN TOUCH</span>
          <h1 className="text-2xl sm:text-4xl font-bold font-display text-white">Let’s Outline Your Enterprise CRM Migration</h1>
          <p className="text-xs text-slate-400 leading-relaxed">
            Our expert technical account architects can help analyze your legacy HubSpot or Salesforce telemetry layouts to define a zero-latency migration path.
          </p>
          <div className="border-t border-slate-900 pt-6 space-y-4 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>One World Trade, Suite 83G — New York, NY</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>enterprise@clientflow.com</span>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
          {complete ? (
            <div className="p-8 text-center space-y-3">
              <span className="h-10 w-10 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">✓</span>
              <h3 className="font-bold text-white text-sm">Message Transmitted</h3>
              <p className="text-[11px] text-slate-400">Our enterprise engineering director will follow up within 2 hours.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setComplete(true); }} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Name</label>
                  <input required placeholder="Your full name" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Work Email</label>
                  <input required type="email" placeholder="you@company.com" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Corporate Company</label>
                <input placeholder="Stark Industries" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Workspace Notes</label>
                <textarea required rows={4} placeholder="Describe pipeline constraints..." className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white" />
              </div>
              <button type="submit" className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-lg text-xs transition-all">
                Book Consultation Call
              </button>
            </form>
          )}
        </div>
      </section>
      <SaaSFooter />
    </div>
  );
};

// 20. Blog Page & 21. Blog Details Page
export const BlogPage: React.FC = () => {
  const { setSelectedBlogId, setView } = useCRM();

  return (
    <div className="bg-slate-950 text-slate-200">
      <SaaSHeader />
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">INSIGHTS & STRATEGIES</span>
          <h1 className="text-3xl sm:text-5xl font-bold font-display text-white">ClientFlow Insights Hub</h1>
          <p className="text-slate-400 text-xs sm:text-sm">Expert analysis, predictive algorithms optimization, and compliant corporate operations guidance.</p>
        </div>

        {/* Blog lists */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {BLOG_POSTS.map(post => (
            <div 
              key={post.id} 
              onClick={() => { setSelectedBlogId(post.id); setView('blog-details'); }}
              className="group cursor-pointer rounded-2xl bg-slate-900/40 border border-slate-800 overflow-hidden flex flex-col justify-between hover:border-slate-700 transition-all shadow-md"
            >
              <div>
                <div className="h-44 bg-slate-950 overflow-hidden relative">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover opacity-80 group-hover:scale-103 transition-transform duration-300" />
                  <span className="absolute top-4 left-4 bg-slate-950/90 text-cyan-400 text-[10px] font-bold uppercase font-mono px-2.5 py-0.5 rounded border border-slate-800">
                    {post.category}
                  </span>
                </div>
                <div className="p-5 space-y-3">
                  <span className="text-[10px] font-mono text-slate-500 block">{post.date} — {post.readTime}</span>
                  <h3 className="font-bold font-display text-white text-sm line-clamp-2 group-hover:text-cyan-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0 border-t border-slate-900 flex items-center justify-between text-[11px] text-slate-300">
                <span>By {post.author}</span>
                <span className="opacity-60 text-[9px] uppercase font-mono">Read post →</span>
              </div>
            </div>
          ))}
        </div>
      </section>
      <SaaSFooter />
    </div>
  );
};

export const BlogDetailsPage: React.FC = () => {
  const { selectedBlogId, setView } = useCRM();
  const post = BLOG_POSTS.find(p => p.id === selectedBlogId) || BLOG_POSTS[0];

  return (
    <div className="bg-slate-950 text-slate-200">
      <SaaSHeader />
      <article className="py-16 px-6 max-w-3xl mx-auto space-y-8">
        <button onClick={() => setView('blog')} className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1">
          ← Back to insights hub
        </button>

        <div className="space-y-4">
          <span className="bg-cyan-950 text-cyan-300 border border-cyan-800/60 text-[10px] uppercase font-mono font-bold px-2.5 py-0.5 rounded">
            {post.category}
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold font-display text-white leading-snug">
            {post.title}
          </h1>
          <div className="flex items-center gap-3 border-y border-slate-900 py-3 text-xs text-slate-400">
            <span>Posted {post.date}</span>
            <span className="text-slate-700">•</span>
            <span>{post.readTime}</span>
            <span className="text-slate-700">•</span>
            <span>By {post.author} ({post.authorRole})</span>
          </div>
        </div>

        <div className="h-64 sm:h-80 bg-slate-900 rounded-2xl overflow-hidden shadow-2xl">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover opacity-80" />
        </div>

        <div className="text-xs text-slate-300 leading-offset mt-6 space-y-6 font-sans">
          <p className="text-sm font-semibold text-white leading-relaxed">{post.excerpt}</p>
          <p>{post.content}</p>
          <p>
            Operating modern customer pipelines requires structured security boundaries. Under recent v4.2.0-LTS standards, administrators configures single-tenant workspace folders that automatically generate CRM indicators, restricting unauthorized exports or details visibility by unentitled divisions.
          </p>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800/80">
            <h5 className="font-bold text-white text-xs mb-2">Key Operational Recommendation:</h5>
            <p className="text-[11px] leading-relaxed text-slate-400">Align your inbounds demos scoring system directly with demographics values using pre-evaluated regression forecasting to focus operations schedules exclusively on VIP accounts.</p>
          </div>
        </div>
      </article>
      <SaaSFooter />
    </div>
  );
};

// 28. Careers Page
export const CareersPage: React.FC = () => {
  const { setView } = useCRM();
  return (
    <div className="bg-slate-950 text-slate-200">
      <SaaSHeader />
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">WE ARE RECRUITING</span>
          <h1 className="text-3xl sm:text-5xl font-bold font-display text-white">Join the Sales OS Core</h1>
          <p className="text-slate-400 text-xs sm:text-sm">We are scaling. Build the unified client relationship standard used by hundreds of enterprises.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CAREER_ROLES.map((role, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 flex flex-col justify-between transition-all">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-cyan-400 border border-cyan-500/10 px-2 py-0.5 rounded bg-cyan-950/20">{role.dept}</span>
                  <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1"><MapPin className="w-3 h-3 text-red-500" /> {role.loc}</span>
                </div>
                <h3 className="font-bold font-display text-white text-sm">{role.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{role.desc}</p>
                <div className="text-[10px] font-mono text-yellow-400">{role.salary}</div>
              </div>
              <button onClick={() => setView('contact')} className="w-full mt-6 py-2 bg-slate-950 hover:bg-slate-900 text-white border border-slate-800 hover:border-slate-700 text-xs font-semibold rounded-lg">
                Apply now
              </button>
            </div>
          ))}
        </div>
      </section>
      <SaaSFooter />
    </div>
  );
};

// 29. Privacy Policy & 30. Terms
export const CompliancePage: React.FC<{ type: 'privacy' | 'terms' }> = ({ type }) => {
  return (
    <div className="bg-slate-950 text-slate-200">
      <SaaSHeader />
      <section className="py-16 px-6 max-w-3xl mx-auto space-y-6">
        <h1 className="text-2xl sm:text-3xl font-bold font-display text-white border-b border-slate-900 pb-4">
          {type === 'privacy' ? 'ClientFlow Privacy Principles Policy' : 'Terms of Operations Agreement'}
        </h1>
        <p className="text-xs font-mono text-slate-500">Effective June 2026. Standard V4 compliant.</p>
        
        <div className="text-xs text-slate-300 leading-relaxed space-y-6">
          <p>
            At ClientFlow, we hold compliance and customer trust under uncompromising standards. As part of our commitment to single-tenant separation systems, we do not store customer inbox secrets on our persistent cloud arrays unless active inbound sync triggers are specifically authorized by the enterprise administrator.
          </p>
          <h3 className="font-display font-semibold text-white text-xs uppercase tracking-wider">1. Data Collection and Retention Limits</h3>
          <p>
            We process lead scoring demographics markers (name, company value, corporate domain web assets engagement logs) exclusively to facilitate predictive CRM analytical forecasting. General records collected are retained for no longer than 12 calendar segments after direct contract dissolution.
          </p>
          <h3 className="font-display font-semibold text-white text-xs uppercase tracking-wider">2. System Liability Boundaries</h3>
          <p>
            This dashboard utilizes sandbox local persistence simulations. Under standard workspace parameters, simulated transaction history invoicing triggers are for assessment validations only.
          </p>
        </div>
      </section>
      <SaaSFooter />
    </div>
  );
};
