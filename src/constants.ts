import { Lead, Customer, Task, Meeting, TeamMember, Integration, BlogPost, ChangelogItem } from './types';

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'LD-101',
    name: 'Sarah Connor',
    email: 'sarah.c@cyberdyne.com',
    phone: '+1 (555) 019-2831',
    company: 'Cyberdyne Systems',
    value: 85000,
    status: 'Proposal',
    score: 92,
    assignedTo: 'Alexander Pierce',
    source: 'Inbound Demo Request',
    notes: [
      'Extremely interested in automate lead pipeline integrations.',
      'Budget confirmed for up to 100 enterprise licenses.'
    ],
    timeline: [
      { id: 't-1', type: 'score_update', title: 'AI Score Boosted', description: 'Lead score updated from 81 to 92 based on pricing page engagement.', date: '2026-06-15', user: 'AI Assessment System' },
      { id: 't-2', type: 'email', title: 'Proposal Delivered', description: 'Sent formal enterprise multi-workspace pricing structure.', date: '2026-06-14', user: 'Alexander Pierce' },
      { id: 't-3', type: 'meeting', title: 'Discovery Meet', description: 'Reviewed internal workflow roadblocks with CIO.', date: '2026-06-12', user: 'Alexander Pierce' }
    ],
    createdAt: '2026-06-10',
    lastContacted: '2026-06-14'
  },
  {
    id: 'LD-102',
    name: 'Bruce Wayne',
    email: 'bruce@wayneent.com',
    phone: '+1 (555) 124-9988',
    company: 'Wayne Enterprises',
    value: 240000,
    status: 'Negotiating',
    score: 98,
    assignedTo: 'Jane Foster',
    source: 'Executive Referral',
    notes: [
      'Requires maximum end-to-end data security audit documentation.',
      'Integration with advanced physical secure keys specified.'
    ],
    timeline: [
      { id: 't-4', type: 'meeting', title: 'Executive Session', description: 'Discussed custom SLAs and dedicated single-tenant routing.', date: '2026-06-16', user: 'Jane Foster' },
      { id: 't-5', type: 'status_change', title: 'Promoted to Negotiating', description: 'Moved pipeline step from Proposal to Negotiating.', date: '2026-06-15', user: 'Jane Foster' }
    ],
    createdAt: '2026-06-08',
    lastContacted: '2026-06-16'
  },
  {
    id: 'LD-103',
    name: 'Tony Stark',
    email: 'tony@starkindustries.com',
    phone: '+1 (999) 468-6669',
    company: 'Stark Industries',
    value: 500000,
    status: 'Qualified',
    score: 95,
    assignedTo: 'Alexander Pierce',
    source: 'API Signup',
    notes: [
      'Testing SDK limits extensively. Asked about webhook response bounds.',
      'Demanded robust real-time automation builders.'
    ],
    timeline: [
      { id: 't-6', type: 'call', title: 'Technical Review Call', description: 'Confirmed system capacity and rate bounds with Dev Lead.', date: '2026-06-15', user: 'Alexander Pierce' }
    ],
    createdAt: '2026-06-12',
    lastContacted: '2026-06-15'
  },
  {
    id: 'LD-104',
    name: 'Selina Kyle',
    email: 'selina@gothamcats.org',
    phone: '+1 (555) 777-1234',
    company: 'Siren Logistics',
    value: 45000,
    status: 'Contacted',
    score: 64,
    assignedTo: 'Marcus Vance',
    source: 'LinkedIn Outbound',
    notes: [
      'Showed moderate interest in track-and-trace analytics modules.'
    ],
    timeline: [
      { id: 't-7', type: 'email', title: 'Outreach Follow Up', description: 'Followed up regarding modern reporting dashboards.', date: '2026-06-14', user: 'Marcus Vance' }
    ],
    createdAt: '2026-06-11',
    lastContacted: '2026-06-14'
  },
  {
    id: 'LD-105',
    name: 'Peter Parker',
    email: 'peter@dailybugle.com',
    phone: '+1 (555) 234-5678',
    company: 'Daily Bugle',
    value: 12000,
    status: 'New',
    score: 41,
    assignedTo: 'Marcus Vance',
    source: 'Webinar Attendee',
    notes: [
      'Inquired about entry level individual pricing guides.'
    ],
    timeline: [
      { id: 't-8', type: 'status_change', title: 'Lead Created', description: 'Imported dynamically via Webinar registration.', date: '2026-06-16', user: 'System Import' }
    ],
    createdAt: '2026-06-16',
    lastContacted: 'Never'
  },
  {
    id: 'LD-106',
    name: 'Reed Richards',
    email: 'reed@baxterlab.space',
    phone: '+1 (555) 444-0100',
    company: 'Baxter Lab Corp',
    value: 180000,
    status: 'Proposal',
    score: 87,
    assignedTo: 'Jane Foster',
    source: 'Google Search Ads',
    notes: [
      'Requires massive multidimensional space computations visualizations.'
    ],
    timeline: [
      { id: 't-9', type: 'email', title: 'Custom PDF Case Study Sent', description: 'Shared Quantum Data analytics whitepaper.', date: '2026-06-13', user: 'Jane Foster' }
    ],
    createdAt: '2026-06-05',
    lastContacted: '2026-06-13'
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'CS-801',
    name: 'Oliver Queen',
    email: 'oliver@queenconsolidated.com',
    company: 'Queen Consolidated',
    plan: 'Enterprise',
    revenue: 144000,
    status: 'Active',
    healthScore: 96,
    segments: ['High Value', 'North America', 'VIP Support'],
    lastActive: '2026-06-16',
    timeline: [
      { id: 'tc-1', type: 'meeting', title: 'Quarterly Business Review', description: 'Completed Q2 ROI audit. Customer is achieving 240% target value.', date: '2026-06-12', user: 'Executive Manager' }
    ],
    purchaseHistory: [
      { id: 'p-1', amount: 12000, date: '2026-06-01', item: 'Enterprise License Addons' },
      { id: 'p-2', amount: 132000, date: '2025-12-15', item: 'Annual Renewal' }
    ]
  },
  {
    id: 'CS-802',
    name: 'Charles Xavier',
    email: 'xavier@mutantinstitute.edu',
    company: 'Xavier Institute',
    plan: 'Scale',
    revenue: 48000,
    status: 'Active',
    healthScore: 89,
    segments: ['Education', 'Global Talent', 'Active User'],
    lastActive: '2026-06-15',
    timeline: [
      { id: 'tc-2', type: 'note', title: 'Workspace Configuration Complete', description: 'Tuned automated smart notification filters for custom triggers.', date: '2026-06-11', user: 'Support Team' }
    ],
    purchaseHistory: [
      { id: 'p-3', amount: 48000, date: '2026-01-10', item: 'Scale Tier Annual Plan' }
    ]
  },
  {
    id: 'CS-803',
    name: 'Barry Allen',
    email: 'barry@centralcitypd.gov',
    company: 'S.T.A.R. Labs LLC',
    plan: 'Growth',
    revenue: 24000,
    status: 'Active',
    healthScore: 78,
    segments: ['Gov/Public', 'Fast Growth'],
    lastActive: '2026-06-16',
    timeline: [
      { id: 'tc-3', type: 'call', title: 'Speed Optimizations Check', description: 'Helped debug slow CSV uploads via legacy browsers.', date: '2026-06-14', user: 'Support Specialist' }
    ],
    purchaseHistory: [
      { id: 'p-4', amount: 24000, date: '2026-03-01', item: 'Growth Tier Professional' }
    ]
  },
  {
    id: 'CS-804',
    name: 'Wanda Maximoff',
    email: 'wanda@westviewsolutions.io',
    company: 'Westview Solutions',
    plan: 'Growth',
    revenue: 18000,
    status: 'Churned',
    healthScore: 32,
    segments: ['SME', 'At-Risk Recovery'],
    lastActive: '2026-06-02',
    timeline: [
      { id: 'tc-4', type: 'status_change', title: 'Account Marked Churned', description: 'Subscription lapsed. Reachout attempted by Account Manager.', date: '2026-06-02', user: 'Billing Automations' }
    ],
    purchaseHistory: [
      { id: 'p-5', amount: 18000, date: '2025-06-01', item: 'Annual Growth Tier Plan' }
    ]
  }
];

export const INITIAL_TASKS: Task[] = [
  { id: 'TSK-201', title: 'Draft custom contract SLA for Wayne Enterprises', priority: 'High', dueDate: '2026-06-19', assignedTo: 'Jane Foster', completed: false, category: 'Review' },
  { id: 'TSK-202', title: 'Schedule follow-up call with Cyberdyne systems', priority: 'High', dueDate: '2026-06-18', assignedTo: 'Alexander Pierce', completed: false, category: 'Follow-up' },
  { id: 'TSK-203', title: 'Update sales pipelines leaderboard metrics', priority: 'Medium', dueDate: '2026-06-20', assignedTo: 'Marcus Vance', completed: false, category: 'Sales' },
  { id: 'TSK-204', title: 'Prepare presentation deck for Q3 board review', priority: 'High', dueDate: '2026-06-22', assignedTo: 'Jane Foster', completed: false, category: 'Review' },
  { id: 'TSK-205', title: 'Review incoming customer tickets with high escalation', priority: 'Medium', dueDate: '2026-06-18', assignedTo: 'Marcus Vance', completed: true, category: 'Support' },
  { id: 'TSK-206', title: 'Optimize marketing Google Search ad target queries', priority: 'Low', dueDate: '2026-06-25', assignedTo: 'Alexander Pierce', completed: false, category: 'Marketing' }
];

export const INITIAL_MEETINGS: Meeting[] = [
  { id: 'MT-501', title: 'Cyberdyne Systems Demo & Pitch', date: '2026-06-18', time: '10:00 AM', duration: '45 mins', attendees: ['Sarah Connor', 'Alexander Pierce', 'Dr. Miles Dyson'], platform: 'Google Meet', notes: 'Walkthrough of advanced workspace automations.' },
  { id: 'MT-502', title: 'Wayne Ent Security Audit alignment', date: '2026-06-19', time: '02:00 PM', duration: '60 mins', attendees: ['Bruce Wayne', 'Jane Foster', 'Lucius Fox'], platform: 'Zoom', notes: 'Covering single server isolation parameters.' },
  { id: 'MT-503', title: 'Stark Labs Integration Review', date: '2026-06-20', time: '11:30 AM', duration: '30 mins', attendees: ['Tony Stark', 'Pepper Potts', 'Alexander Pierce'], platform: 'Slack Call', notes: 'Debugging direct Webhook synchronization speeds.' },
  { id: 'MT-504', title: 'Team Sync & Pipeline Velocity Review', date: '2026-06-18', time: '09:00 AM', duration: '30 mins', attendees: ['Jane Foster', 'Alexander Pierce', 'Marcus Vance'], platform: 'In Person', notes: 'Reviewing progress toward enterprise targets.' }
];

export const INITIAL_TEAM_MEMBERS: TeamMember[] = [
  { id: 'TM-01', name: 'Jane Foster', email: 'jane.foster@clientflow.com', role: 'Sales VP & Administrator', department: 'Executive', status: 'Online', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
  { id: 'TM-02', name: 'Alexander Pierce', email: 'alex.pierce@clientflow.com', role: 'Lead Sales Representative', department: 'Sales', status: 'In Meeting', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150' },
  { id: 'TM-03', name: 'Marcus Vance', email: 'marcus.vance@clientflow.com', role: 'Senior Support Lead', department: 'Support', status: 'Online', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150' },
  { id: 'TM-04', name: 'Gwen Stacy', email: 'gwen.stacy@clientflow.com', role: 'Inbound Growth Marketer', department: 'Marketing', status: 'Offline', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150' }
];

export const INITIAL_INTEGRATIONS: Integration[] = [
  { id: 'int-1', name: 'Gmail Workspace Sync', description: 'Auto synchronize inbound & outbound business communications directly into customer activity streams.', connected: true, category: 'Email & Calendar', icon: 'Mail' },
  { id: 'int-2', name: 'Slack Alerts Hook', description: 'Receive instantaneous pipeline alerts, high-value lead spikes, and assignees updates in specified channels.', connected: true, category: 'Productivity', icon: 'MessageSquare animate-pulse text-emerald-500' },
  { id: 'int-3', name: 'Zoom Scheduler', description: 'Auto-generate persistent conferencing session URLs when organizing meetings via your client calendars.', connected: false, category: 'Calendar & Meetings', icon: 'Video' },
  { id: 'int-4', name: 'Stripe Billings Sync', description: 'Push subscription status hooks, payment dates, and purchase transaction records instantly to loyalty segments.', connected: true, category: 'Financials', icon: 'CreditCard' },
  { id: 'int-5', name: 'Zapier App Integrator', description: 'Enable thousands of cross-app workspace automation actions via simple intuitive trigger logic blocks.', connected: false, category: 'Automations', icon: 'Zap' },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'bp-1',
    title: 'The AI Revolution in Modern B2B Lead Scoring',
    excerpt: 'Discover how machine learning scoring systems boost operational sales conversion ratios by 41% with automated scoring algorithms.',
    content: 'In modern sales environments, reps spend up to 60% of their day hunting for qualified opportunities from noise. Utilizing predictive machine learning models built directly inside ClientFlow CRM lets businesses automatically assess action flags, web engagement durations, and profile matches to deliver pre-scored highly active leads directly to administrators.',
    author: 'Gwen Stacy',
    authorRole: 'SaaS Automation Specialist',
    date: '2026-06-12',
    readTime: '6 min read',
    category: 'Sales Automation',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'bp-2',
    title: '5 Steps to Scale Lead-to-Customer Pipeline Velocity',
    excerpt: 'Strategic techniques to shorten your business conversion timelines and eliminate traditional communication friction points.',
    content: 'Scaling an agency or enterprise requires robust standard operating structures. Visual kanban deals pipelines with custom step triggers are crucial. When an opportunity is moved into the "Proposal" stage, instant automated triggers should generate personalized security collateral and email schedules.',
    author: 'Jane Foster',
    authorRole: 'CEO & Co-founder',
    date: '2026-06-10',
    readTime: '8 min read',
    category: 'Enterprise Scaling',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'bp-3',
    title: 'Understanding Single Tenant Isolation Audits in 2026',
    excerpt: 'Detailed review of enterprise SLA parameters, custom key requirements, and localized compliance architectures.',
    content: 'For large industrial startups, generic shared schemas are no longer sufficient. Enterprise teams demand end-to-end sandbox routing, localized cloud architectures, and dedicated DB tunnels. ClientFlow enables compliance tracking directly through dynamic API metrics portals.',
    author: 'Marcus Vance',
    authorRole: 'Head of Compliance Audit',
    date: '2026-05-28',
    readTime: '12 min read',
    category: 'Enterprise Security',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600'
  }
];

export const CHANGELOG_ITEMS: ChangelogItem[] = [
  {
    id: 'ch-1',
    version: 'v4.2.0-LTS',
    date: '2026-06-15',
    title: 'Predictive Sales AI & Automated SLA Tracking Engines',
    type: 'feature',
    bullets: [
      'Added client-side custom pipeline forecasting simulations with smart regression values.',
      'Released integrated AI Lead Scoring widgets utilizing custom triggers and engagement weights.',
      'Developed native support for instant Stripe subscription billing history integrations.'
    ]
  },
  {
    id: 'ch-2',
    version: 'v4.1.2',
    date: '2026-05-30',
    title: 'Enhanced Multi-Role Navigation & Performance Tuners',
    type: 'improvement',
    bullets: [
      'Implemented customizable dashboard sidebars with custom filters depending on user roles.',
      'Optimized loading stages and added elegant skeleton preview states.',
      'Decreased canvas reload time under intense high-resolution screen rendering by 30%.'
    ]
  },
  {
    id: 'ch-3',
    version: 'v4.0.0',
    date: '2026-05-01',
    title: 'Brand New ClientFlow CRM UI Design System Launch',
    type: 'feature',
    bullets: [
      'Overhauled fully fluid typography configuration using Space Grotesk headings.',
      'Included offline persistent storage flags preserving workflow edits safely.',
      'Added Slack and Zoom active application triggers directly to meeting calendars.'
    ]
  }
];

export const FAQ_ITEMS = [
  { question: 'How secure is ClientFlow CRM integrations data?', answer: 'We ensure bank-grade compliance. All OAuth sessions are tokenized using secure TLS 1.3 pathways. Our system does not store actual mailbox secrets on host servers.' },
  { question: 'Can we define separate operational permissions for sales reps and support personnel?', answer: 'Absolutely. ClientFlow incorporates granular frontend-only Role Management so administrators can limit access to financial metrics, CRM reports, or billing records depending on assignments.' },
  { question: 'What is the AI Smart Score calculated on?', answer: 'Our AI assessment looks at corporate web activity, demographic suitability (using company value and location), past demo attendances, and automated email reply delays to forecast a probability index from 1 to 100.' },
  { question: 'Is billing usage metered in real-time?', answer: 'Yes. The billing control board monitors API calls, lead allocations, and team licenses in real-time, sending alerts when near plan limits.' }
];

export const CAREER_ROLES = [
  { title: 'Senior Enterprise Solutions Engineer', dept: 'Engineering', loc: 'Remote / NYC', salary: '$140k - $180k', desc: 'Accelerate enterprise API integrations setups and configure direct webhook client pipelines.' },
  { title: 'Global SaaS Account VP', dept: 'Sales', loc: 'Remote / London', salary: '$120k - $160k + Commission', desc: 'Secure high-value contracts and handle relationship mapping for Global fortune 1000 sectors.' },
  { title: 'Fullstack React/Node UI Architect', dept: 'Product Design', loc: 'San Francisco / Hybrid', salary: '$150k - $210k', desc: 'Evolve high fidelity dashboards, optimize SVG charts frameworks, and build interactive design structures.' }
];

export const TESTIMONIALS = [
  { quote: "ClientFlow is the first CRM that didn't require our engineering team to construct secondary databases. It immediately fit our multi-role workspace guidelines perfectly.", author: "Pepper Potts", role: "CEO, Stark Industries", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" },
  { quote: "By shifting our qualified lead queues to the AI Smart scoring system, our response time reduced by 85%. Sales velocity is at an all-time record high.", author: "Miles Dyson", role: "Director of Research, Cyberdyne", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" }
];
