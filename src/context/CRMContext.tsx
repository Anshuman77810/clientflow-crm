import React, { createContext, useContext, useState, useEffect } from 'react';
import { Lead, Customer, Task, Meeting, TeamMember, Integration, BlogPost, ChangelogItem } from '../types';
import { INITIAL_LEADS, INITIAL_CUSTOMERS, INITIAL_TASKS, INITIAL_MEETINGS, INITIAL_TEAM_MEMBERS, INITIAL_INTEGRATIONS } from '../constants';

declare global {
  interface Window {
    __navigate?: (path: string) => void;
  }
}

export type ViewType = 
  | 'landing' | 'features' | 'pricing' | 'contact' | 'blog' | 'blog-details' | 'careers' | 'privacy' | 'terms'
  | 'login' | 'signup' | 'forgot-password'
  | 'dashboard' | 'leads' | 'customers' | 'pipeline' | 'tasks' | 'calendar' | 'meetings' | 'analytics'
  | 'reports' | 'team' | 'notifications' | 'billing' | 'integrations' | 'api-docs' | 'help-center' | 'profile' | 'settings' | 'changelog' | 'not-found';

export interface NotificationItem {
  id: string;
  title: string;
  type: 'lead' | 'task' | 'meeting' | 'revenue' | 'mention';
  description: string;
  timestamp: string;
  read: boolean;
}

interface CRMContextType {
  // Navigation & Theme
  currentView: ViewType;
  setView: (view: ViewType) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  
  // User Authentication / Roles
  role: 'super_admin' | 'admin' | 'manager' | 'sales_agent' | 'viewer';
  setRole: (role: 'super_admin' | 'admin' | 'manager' | 'sales_agent' | 'viewer') => void;
  currentUser: { name: string; email: string; avatar: string };
  isLoggedIn: boolean;
  login: (email?: string, password?: string) => void;
  logout: () => void;
  
  // Core Data
  leads: Lead[];
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
  customers: Customer[];
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  meetings: Meeting[];
  setMeetings: React.Dispatch<React.SetStateAction<Meeting[]>>;
  teamMembers: TeamMember[];
  setTeamMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>;
  integrations: Integration[];
  toggleIntegration: (id: string) => void;
  
  // Notifications State
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addNotification: (title: string, description: string, type: NotificationItem['type']) => void;
  
  // Interactive Helper Commands
  addLead: (lead: Omit<Lead, 'id' | 'createdAt' | 'timeline' | 'notes'> & { notes?: string }) => void;
  updateLeadStatus: (leadId: string, newStatus: Lead['status']) => void;
  addCustomer: (customer: Omit<Customer, 'id' | 'purchaseHistory' | 'timeline'>) => void;
  addTask: (task: Omit<Task, 'id' | 'completed'>) => void;
  toggleTaskCompleted: (id: string) => void;
  scheduleMeeting: (meeting: Omit<Meeting, 'id'>) => void;
  selectedBlogId: string;
  setSelectedBlogId: (id: string) => void;

  // AI-Powered Actions UI (Simulated)
  triggerAILeadScoring: (leadId: string) => void;
  isScoringInProgress: boolean;
  aiChatLog: { sender: 'user' | 'ai'; text: string; timestamp: string }[];
  sendAIMessage: (text: string) => void;
  isAISending: boolean;
}

const CRMContext = createContext<CRMContextType | undefined>(undefined);

export const CRMProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation & Routing with client-side pathname sync
  const [currentView, setViewRaw] = useState<ViewType>(() => {
    const path = window.location.pathname;
    const initialViewMap: Record<string, ViewType> = {
      '/': 'landing',
      '/features': 'features',
      '/pricing': 'pricing',
      '/contact': 'contact',
      '/blog': 'blog',
      '/blog/details': 'blog-details',
      '/careers': 'careers',
      '/privacy': 'privacy',
      '/terms': 'terms',
      '/login': 'login',
      '/signup': 'signup',
      '/forgot-password': 'forgot-password',
      '/dashboard': 'dashboard',
      '/dashboard/analytics': 'analytics',
      '/dashboard/reports': 'reports',
      '/dashboard/billing': 'billing',
      '/dashboard/leads': 'leads',
      '/dashboard/pipeline': 'pipeline',
      '/dashboard/customers': 'customers',
      '/dashboard/tasks': 'tasks',
      '/dashboard/calendar': 'calendar',
      '/dashboard/meetings': 'meetings',
      '/dashboard/team': 'team',
      '/dashboard/notifications': 'notifications',
      '/dashboard/integrations': 'integrations',
      '/dashboard/api-docs': 'api-docs',
      '/dashboard/help-center': 'help-center',
      '/dashboard/profile': 'profile',
      '/dashboard/settings': 'settings',
      '/dashboard/changelog': 'changelog',
    };
    let matched = initialViewMap[path];
    if (!matched && path.startsWith('/blog/')) {
      matched = 'blog-details';
    }
    return matched || 'landing';
  });
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [role, setRole] = useState<'super_admin' | 'admin' | 'manager' | 'sales_agent' | 'viewer'>('super_admin');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true); // default logged in to show app immediately or landing
  
  const [selectedBlogId, setSelectedBlogId] = useState<string>('bp-1');

  // Load from local storage or defaults
  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('cf_leads');
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('cf_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('cf_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [meetings, setMeetings] = useState<Meeting[]>(() => {
    const saved = localStorage.getItem('cf_meetings');
    return saved ? JSON.parse(saved) : INITIAL_MEETINGS;
  });

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() => {
    const saved = localStorage.getItem('cf_team_members');
    return saved ? JSON.parse(saved) : INITIAL_TEAM_MEMBERS;
  });

  const [integrations, setIntegrations] = useState<Integration[]>(() => {
    const saved = localStorage.getItem('cf_integrations');
    return saved ? JSON.parse(saved) : INITIAL_INTEGRATIONS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    { id: 'n-1', title: 'High-Value Lead Boosted', description: 'AI scoring model promoted Wayne Enterprises to 98/100.', type: 'lead', timestamp: '5 mins ago', read: false },
    { id: 'n-2', title: 'Contract Review Due', description: 'Draft custom SLA contract before Wayne Ent alignments tomorrow.', type: 'task', timestamp: '2 hours ago', read: false },
    { id: 'n-3', title: 'Meeting Scheduled', description: 'Oliver Queen confirmed quarterly business review meeting.', type: 'meeting', timestamp: '1 day ago', read: true },
    { id: 'n-4', title: 'Monthly Revenue Peak reached', description: 'Workspace reached $216,000 threshold (+18% YoY growth).', type: 'revenue', timestamp: '2 days ago', read: true }
  ]);

  // Enterprise RBAC authenticated fetch wrapper
  const rbacFetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const headers = new Headers(init?.headers);
    headers.set('x-user-role', role);
    
    const newInit = {
      ...init,
      headers
    };
    
    try {
      const response = await fetch(input, newInit);
      if (response.status === 403) {
        const body = await response.clone().json().catch(() => ({}));
        console.warn("RBAC Access Denied:", body);
        addNotification(
          "Access Denied", 
          body.message || "Your active workspace role is not authorized to perform this operation.", 
          "task"
        );
      }
      return response;
    } catch (err) {
      return fetch(input, newInit);
    }
  };

  // Synchronize state changes to backend CRM database on start
  useEffect(() => {
    const fetchCRMData = async () => {
      try {
        const response = await rbacFetch('/api/crm');
        if (response.ok) {
          const data = await response.json();
          if (data.leads) setLeads(data.leads);
          if (data.customers) setCustomers(data.customers);
          if (data.tasks) setTasks(data.tasks);
          if (data.meetings) setMeetings(data.meetings);
          if (data.teamMembers) setTeamMembers(data.teamMembers);
          if (data.integrations) setIntegrations(data.integrations);
          if (data.notifications) setNotifications(data.notifications);
          if (data.aiChatLog) setAiChatLog(data.aiChatLog);
        }
      } catch (err) {
        console.error('Failed to sync data from backend server:', err);
      }
    };
    fetchCRMData();
  }, [role]);

  // Synchronize state changes to local storage backup Cache
  useEffect(() => { localStorage.setItem('cf_leads', JSON.stringify(leads)); }, [leads]);
  useEffect(() => { localStorage.setItem('cf_customers', JSON.stringify(customers)); }, [customers]);
  useEffect(() => { localStorage.setItem('cf_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('cf_meetings', JSON.stringify(meetings)); }, [meetings]);
  useEffect(() => { localStorage.setItem('cf_team_members', JSON.stringify(teamMembers)); }, [teamMembers]);
  useEffect(() => { localStorage.setItem('cf_integrations', JSON.stringify(integrations)); }, [integrations]);

  // Exposed setter for pathname routing integration
  const setView = (view: ViewType) => {
    setViewRaw(view);
    const viewToPathMap: Record<ViewType, string> = {
      landing: '/',
      features: '/features',
      pricing: '/pricing',
      contact: '/contact',
      blog: '/blog',
      'blog-details': '/blog/details',
      careers: '/careers',
      privacy: '/privacy',
      terms: '/terms',
      login: '/login',
      signup: '/signup',
      'forgot-password': '/forgot-password',
      dashboard: '/dashboard',
      analytics: '/dashboard/analytics',
      reports: '/dashboard/reports',
      billing: '/dashboard/billing',
      leads: '/dashboard/leads',
      pipeline: '/dashboard/pipeline',
      customers: '/dashboard/customers',
      tasks: '/dashboard/tasks',
      calendar: '/dashboard/calendar',
      meetings: '/dashboard/meetings',
      team: '/dashboard/team',
      notifications: '/dashboard/notifications',
      integrations: '/dashboard/integrations',
      'api-docs': '/dashboard/api-docs',
      'help-center': '/dashboard/help-center',
      profile: '/dashboard/profile',
      settings: '/dashboard/settings',
      changelog: '/dashboard/changelog',
      'not-found': '/404',
    };
    
    const targetPath = viewToPathMap[view] || '/';
    if (window.__navigate) {
      window.__navigate(targetPath);
    } else {
      window.history.pushState(null, '', targetPath);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      return next;
    });
  };

  useEffect(() => {
    // initialize correct html theme class on start
    document.documentElement.classList.add('dark');
  }, []);

  const currentUser = {
    name: role === 'super_admin' ? 'Jane Foster' : role === 'admin' ? 'Alexander Pierce' : role === 'manager' ? 'Marcus Vance' : role === 'sales_agent' ? 'Gwen Stacy' : 'Peter Parker',
    email: role === 'super_admin' ? 'jane.foster@clientflow.com' : role === 'admin' ? 'alex.pierce@clientflow.com' : 'user@clientflow.com',
    avatar: role === 'super_admin' ? 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150'
  };

  const login = (email?: string, password?: string) => {
    setIsLoggedIn(true);
    setView('dashboard');
  };

  const logout = () => {
    setIsLoggedIn(false);
    setView('landing');
  };

  const toggleIntegration = async (id: string) => {
    let nextState = false;
    setIntegrations(prev => prev.map(item => {
      if (item.id === id) {
        nextState = !item.connected;
        addNotification(
          `${item.name} ${nextState ? 'Activated' : 'Disconnected'}`,
          `Successfully ${nextState ? 'linked' : 'unlinked'} the workspace communication pipeline.`,
          'task'
        );
        return { ...item, connected: nextState };
      }
      return item;
    }));

    try {
      await rbacFetch(`/api/integrations/${id}/toggle`, { method: 'POST' });
    } catch (err) {
      console.error('Failed to sync integration toggle with backend server:', err);
    }
  };

  const markNotificationRead = async (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    try {
      await rbacFetch(`/api/notifications/${id}/read`, { method: 'POST' });
    } catch (err) {
      console.error('Failed to sync read notification with backend server:', err);
    }
  };

  const markAllNotificationsRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    try {
      await rbacFetch('/api/notifications/read-all', { method: 'POST' });
    } catch (err) {
      console.error('Failed to sync read-all notifications with backend server:', err);
    }
  };

  const addNotification = async (title: string, description: string, type: NotificationItem['type']) => {
    try {
      const response = await rbacFetch('/api/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, type })
      });
      if (response.ok) {
        const newN = await response.json();
        setNotifications(prev => [newN, ...prev]);
      } else {
        throw new Error();
      }
    } catch (err) {
      const newN: NotificationItem = {
        id: `n-${Date.now()}`,
        title,
        description,
        type,
        timestamp: 'Just now',
        read: false
      };
      setNotifications(prev => [newN, ...prev]);
    }
  };

  // Interactions
  const addLead = async (leadData: Omit<Lead, 'id' | 'createdAt' | 'timeline' | 'notes'> & { notes?: string }) => {
    try {
      const response = await rbacFetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData)
      });
      if (response.ok) {
        const newLead = await response.json();
        setLeads(prev => [newLead, ...prev]);
        addNotification('Lead Added Successfully', `${leadData.name} loaded into the pipeline workspace database.`, 'lead');
      } else {
        throw new Error();
      }
    } catch (err) {
      console.error('Failed to add lead on backend, falling back locally:', err);
      const newId = `LD-${Math.floor(Math.random() * 900) + 100}`;
      const newLead: Lead = {
        ...leadData,
        id: newId,
        notes: leadData.notes ? [leadData.notes] : [],
        createdAt: new Date().toISOString().split('T')[0],
        lastContacted: 'Never',
        timeline: [
          {
            id: `t-${Date.now()}`,
            type: 'status_change',
            title: 'Lead Registered',
            description: `Imported manually via Lead Entry form into ${leadData.status}.`,
            date: new Date().toISOString().split('T')[0],
            user: currentUser.name
          }
        ]
      };
      setLeads(prev => [newLead, ...prev]);
      addNotification('Lead Added Successfully', `${leadData.name} loaded into the pipeline workspace database.`, 'lead');
    }
  };

  const updateLeadStatus = async (leadId: string, newStatus: Lead['status']) => {
    // Optimistic local state update
    setLeads(prev => prev.map(lead => {
      if (lead.id === leadId) {
        if (lead.status === newStatus) return lead;
        return {
          ...lead,
          status: newStatus,
          timeline: [
            {
              id: `t-${Date.now()}`,
              type: 'status_change',
              title: `Pipeline Moved to ${newStatus}`,
              description: `Manually altered stage transitions from ${lead.status} to ${newStatus}.`,
              date: new Date().toISOString().split('T')[0],
              user: currentUser.name
            },
            ...lead.timeline
          ]
        };
      }
      return lead;
    }));
    addNotification('Pipeline Deal Updated', `Lead ID ${leadId} updated stage to ${newStatus}.`, 'lead');

    try {
      await rbacFetch(`/api/leads/${leadId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (err) {
      console.error('Failed to sync status update with backend:', err);
    }
  };

  const addCustomer = async (customerData: Omit<Customer, 'id' | 'purchaseHistory' | 'timeline'>) => {
    try {
      const response = await rbacFetch('/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customerData)
      });
      if (response.ok) {
        const newCustomer = await response.json();
        setCustomers(prev => [newCustomer, ...prev]);
        addNotification('Customer Segments Upgraded', `Registered ${customerData.name} into the standard ${customerData.plan} customer tier list.`, 'revenue');
      } else {
        throw new Error();
      }
    } catch (err) {
      console.error('Failed to allocate customer segment on server, triggering local:', err);
      const newId = `CS-${Math.floor(Math.random() * 90) + 800}`;
      const newCustomer: Customer = {
        ...customerData,
        id: newId,
        purchaseHistory: [
          { id: `p-${Date.now()}`, amount: customerData.revenue, date: new Date().toISOString().split('T')[0], item: 'Initial CRM License Allocation' }
        ],
        timeline: [
          {
            id: `tc-${Date.now()}`,
            type: 'status_change',
            title: 'Loyalty Account Initialized',
            description: `Transitioned lead workspace into a standard ${customerData.plan} account user status.`,
            date: new Date().toISOString().split('T')[0],
            user: currentUser.name
          }
        ]
      };
      setCustomers(prev => [newCustomer, ...prev]);
      addNotification('Customer Segments Upgraded', `Registered ${customerData.name} into the standard ${customerData.plan} customer tier list.`, 'revenue');
    }
  };

  const addTask = async (taskData: Omit<Task, 'id' | 'completed'>) => {
    try {
      const response = await rbacFetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
      });
      if (response.ok) {
        const newTask = await response.json();
        setTasks(prev => [newTask, ...prev]);
        addNotification('Task Assigned', `Successfully distributed task to "${taskData.assignedTo}".`, 'task');
      } else {
        throw new Error();
      }
    } catch (err) {
      console.error('Failed to sync new task with backend:', err);
      const newId = `TSK-${Math.floor(Math.random() * 90) + 220}`;
      const newTask: Task = {
        ...taskData,
        id: newId,
        completed: false
      };
      setTasks(prev => [newTask, ...prev]);
      addNotification('Task Assigned', `Successfully distributed task to "${taskData.assignedTo}".`, 'task');
    }
  };

  const toggleTaskCompleted = async (id: string) => {
    let nextState = false;
    setTasks(prev => prev.map(task => {
      if (task.id === id) {
        nextState = !task.completed;
        addNotification(
          nextState ? 'Task Finalized' : 'Task Reopened',
          `"${task.title}" is now marked ${nextState ? 'completely finished' : 'active-pending'}.`,
          'task'
        );
        return { ...task, completed: nextState };
      }
      return task;
    }));

    try {
      await rbacFetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: nextState })
      });
    } catch (err) {
      console.error('Failed to sync task toggle status with backend:', err);
    }
  };

  const scheduleMeeting = async (meetingData: Omit<Meeting, 'id'>) => {
    try {
      const response = await rbacFetch('/api/meetings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(meetingData)
      });
      if (response.ok) {
        const newMeeting = await response.json();
        setMeetings(prev => [newMeeting, ...prev]);
        addNotification('Meeting Arranged', `Booked session for "${meetingData.title}" on ${meetingData.date}.`, 'meeting');
      } else {
        throw new Error();
      }
    } catch (err) {
      console.error('Failed to schedule meeting on backend:', err);
      const newId = `MT-${Math.floor(Math.random() * 90) + 510}`;
      const newMeeting: Meeting = {
        ...meetingData,
        id: newId
      };
      setMeetings(prev => [newMeeting, ...prev]);
      addNotification('Meeting Arranged', `Booked session for "${meetingData.title}" on ${meetingData.date}.`, 'meeting');
    }
  };

  // AI premium capabilities
  const [isScoringInProgress, setIsScoringInProgress] = useState(false);
  const triggerAILeadScoring = async (leadId: string) => {
    setIsScoringInProgress(true);
    addNotification('AI Scoring Recalculation', `Scanning customer interaction logs for lead ID ${leadId}...`, 'lead');
    
    try {
      const response = await rbacFetch('/api/ai/score-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId })
      });
      if (response.ok) {
        const result = await response.json();
        setLeads(prev => prev.map(lead => {
          if (lead.id === leadId) {
            return {
              ...lead,
              score: result.score,
              timeline: [
                {
                  id: `t-${Date.now()}`,
                  type: 'score_update',
                  title: result.simulated ? 'AI Simulated Assessment Complete' : 'AI Scoring Model Complete',
                  description: result.analysis || `Successfully analyzed customer engagement indexes.`,
                  date: new Date().toISOString().split('T')[0],
                  user: 'AI Analytics Engine'
                },
                ...lead.timeline
              ]
            };
          }
          return lead;
        }));
        setIsScoringInProgress(false);
        addNotification('AI Scoring Completed', `Refined scoring calculations assigned high-priority indicators.`, 'lead');
      } else {
        throw new Error();
      }
    } catch (err) {
      console.warn('Smart scoring API request failed, operating dynamic local simulation:', err);
      setTimeout(() => {
        setLeads(prev => prev.map(lead => {
          if (lead.id === leadId) {
            const delta = Math.floor(Math.random() * 10) + 4;
            const targetScore = Math.min(100, lead.score + delta);
            return {
              ...lead,
              score: targetScore,
              timeline: [
                {
                  id: `t-${Date.now()}`,
                  type: 'score_update',
                  title: 'AI Scoring Model Complete',
                  description: `Successfully analyzed web activity tags and upgraded lead probability score to ${targetScore}.`,
                  date: new Date().toISOString().split('T')[0],
                  user: 'AI Analytics Engine'
                },
                ...lead.timeline
              ]
            };
          }
          return lead;
        }));
        setIsScoringInProgress(false);
        addNotification('AI Scoring Completed', `Refined scoring calculations assigned high-priority indicators.`, 'lead');
      }, 1200);
    }
  };

  // Automated smart assistant dialogue
  const [aiChatLog, setAiChatLog] = useState<{ sender: 'user' | 'ai'; text: string; timestamp: string }[]>([
    { sender: 'ai', text: 'Greetings! I am your predictive ClientFlow sales assistant. Choose any active lead profile or query me on pipeline metrics.', timestamp: 'Just now' }
  ]);
  const [isAISending, setIsAISending] = useState(false);

  const sendAIMessage = async (text: string) => {
    const currentT = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAiChatLog(prev => [...prev, { sender: 'user', text, timestamp: currentT }]);
    setIsAISending(true);
    
    try {
      const response = await rbacFetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });
      if (response.ok) {
        const result = await response.json();
        setAiChatLog(prev => [...prev, { sender: 'ai', text: result.reply, timestamp: currentT }]);
      } else {
        throw new Error();
      }
    } catch (err) {
      console.warn('AI Assistant API call offset, running fallback analytics engine locally:', err);
      setTimeout(() => {
        let replyText = '';
        const lowercaseText = text.toLowerCase();
        
        if (lowercaseText.includes('lead') || lowercaseText.includes('highest')) {
          const topLead = [...leads].sort((a,b) => b.score - a.score)[0];
          replyText = `Analyzing lead records... The highest rated pipeline target currently is **${topLead.name}** at **${topLead.company}** (AI Score: **${topLead.score}**, Value: **$${topLead.value.toLocaleString()}**). They are recently in the **${topLead.status}** stage. I highly suggest scheduling an SLA call.`;
        } else if (lowercaseText.includes('pipeline') || lowercaseText.includes('revenue') || lowercaseText.includes('forecast')) {
          const totalRaw = leads.filter(l => l.status !== 'Won' && l.status !== 'Lost').reduce((acc, curr) => acc + curr.value, 0);
          replyText = `Based on linear probability forecasting weights across your **${leads.length}** pipelines, we forecast **$${(totalRaw * 0.72).toLocaleString()}** closed-won revenue for Q2. Currently, **${leads.filter(l => l.status === 'Proposal').length}** deals are waiting on custom contract agreements in Proposal.`;
        } else if (lowercaseText.includes('task') || lowercaseText.includes('todo')) {
          const activeT = tasks.filter(t => !t.completed);
          replyText = `You have **${activeT.length} pending items** remaining on your executive workspace list today. The key priority is: *"Draft custom contract SLA for Wayne Enterprises"*, due tomorrow by Jane Foster.`;
        } else {
          replyText = `Understood. Processing your workspace metrics... I suggest checking our new **Predictive Sales Forecasting Dashboard** panel, or reviewing current **Stripe billing segments** to secure active growth accounts. Feel free to trigger "AI Lead Recalculation" on our Leads list for live scores.`;
        }
        
        setAiChatLog(prev => [...prev, { sender: 'ai', text: replyText, timestamp: currentT }]);
      }, 1000);
    } finally {
      setIsAISending(false);
    }
  };

  return (
    <CRMContext.Provider value={{
      currentView, setView, theme, toggleTheme,
      role, setRole, currentUser, isLoggedIn, login, logout,
      leads, setLeads, customers, setCustomers, tasks, setTasks, meetings, setMeetings, teamMembers, setTeamMembers, integrations, toggleIntegration,
      notifications, markNotificationRead, markAllNotificationsRead, addNotification,
      addLead, updateLeadStatus, addCustomer, addTask, toggleTaskCompleted, scheduleMeeting,
      selectedBlogId, setSelectedBlogId,
      triggerAILeadScoring, isScoringInProgress, aiChatLog, sendAIMessage, isAISending
    }}>
      {children}
    </CRMContext.Provider>
  );
};

export const useCRM = () => {
  const context = useContext(CRMContext);
  if (!context) {
    throw new Error('useCRM must be invoked inside a CRMProvider');
  }
  return context;
};
