export type RoleType = 'super_admin' | 'admin' | 'manager' | 'sales_agent' | 'viewer';
export type ThemeType = 'light' | 'dark';

export interface ActivityTimeline {
  id: string;
  type: 'email' | 'call' | 'meeting' | 'note' | 'status_change' | 'score_update';
  title: string;
  description: string;
  date: string;
  user: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  value: number;
  status: 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Negotiating' | 'Won' | 'Lost';
  score: number; // 0-100 AI score
  assignedTo: string;
  source: string;
  notes: string[];
  timeline: ActivityTimeline[];
  createdAt: string;
  lastContacted: string;
}

export interface Purchase {
  id: string;
  amount: number;
  date: string;
  item: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  plan: 'Growth' | 'Enterprise' | 'Scale';
  revenue: number;
  status: 'Active' | 'Churned' | 'Onboarding';
  healthScore: number; // 0-100
  segments: string[];
  timeline: ActivityTimeline[];
  lastActive: string;
  purchaseHistory: Purchase[];
}

export interface Task {
  id: string;
  title: string;
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
  assignedTo: string;
  completed: boolean;
  category: 'Sales' | 'Follow-up' | 'Review' | 'Marketing' | 'Support';
}

export interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  attendees: string[];
  notes?: string;
  platform: 'Google Meet' | 'Zoom' | 'Slack Call' | 'In Person';
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  department: 'Sales' | 'Marketing' | 'Support' | 'Executive';
  status: 'Online' | 'Offline' | 'In Meeting';
  avatar: string;
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  connected: boolean;
  category: string;
  icon: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}

export interface ChangelogItem {
  id: string;
  version: string;
  date: string;
  title: string;
  type: 'feature' | 'improvement' | 'fix';
  bullets: string[];
}
