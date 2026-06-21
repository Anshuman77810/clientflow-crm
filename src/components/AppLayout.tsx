import React, { useState } from 'react';
import { useCRM, ViewType } from '../context/CRMContext';
import { 
  Crown, LayoutDashboard, Database, Users, GitFork, CheckSquare, Calendar, PhoneCall, BarChart3,
  FileSpreadsheet, Users2, Bell, Settings, Layers, CreditCard, Code, HelpCircle, LogOut,
  Sparkles, Menu, X, Sun, Moon, ArrowLeft, Terminal, FileText, ChevronDown, UserCircle
} from 'lucide-react';
import { AIAssistant } from './AIAssistant';

interface ViewOption {
  id: ViewType;
  label: string;
  icon: any;
  roles: string[]; // empty fits all
}

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { 
    currentView, setView, theme, toggleTheme, role, setRole, currentUser, logout,
    notifications, markNotificationRead, markAllNotificationsRead
  } = useCRM();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  // Grouped Navigation items
  const sidebarItems: ViewOption[] = [
    // Performance
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [] },
    { id: 'analytics', label: 'Analytics Insights', icon: BarChart3, roles: ['super_admin', 'admin', 'manager', 'viewer'] },
    { id: 'reports', label: 'Advanced Reports', icon: FileSpreadsheet, roles: ['super_admin', 'admin', 'manager', 'viewer'] },
    { id: 'billing', label: 'Subscription Billing', icon: CreditCard, roles: ['super_admin', 'admin'] },

    // Operation pipelines
    { id: 'leads', label: 'Leads Directory', icon: Database, roles: [] },
    { id: 'pipeline', label: 'Deals Kanban', icon: GitFork, roles: [] },
    { id: 'customers', label: 'Customers loyalty', icon: Users, roles: [] },
    { id: 'tasks', label: 'Task Planner', icon: CheckSquare, roles: [] },
    { id: 'calendar', label: 'Sales Calendar', icon: Calendar, roles: [] },
    { id: 'meetings', label: 'Meetings Booked', icon: PhoneCall, roles: [] },

    // Workspace & Support Solutions
    { id: 'team', label: 'Team & Security', icon: Users2, roles: ['super_admin', 'admin', 'manager'] },
    { id: 'integrations', label: 'Integrations Hub', icon: Layers, roles: ['super_admin', 'admin', 'manager'] },
    { id: 'api-docs', label: 'API Developer sandbox', icon: Code, roles: ['super_admin', 'admin', 'manager'] },
    { id: 'changelog', label: 'System Changelogs', icon: Terminal, roles: [] },
    { id: 'help-center', label: 'Search Help Center', icon: HelpCircle, roles: [] },
    { id: 'profile', label: 'User Profile Workspace', icon: UserCircle, roles: [] },
    { id: 'settings', label: 'System Settings', icon: Settings, roles: ['super_admin', 'admin', 'manager'] },
  ];

  // Role details mapping
  const rolesMap = {
    super_admin: { label: 'Super Admin Workspace', badge: 'Super Admin' },
    admin: { label: 'Administrator Workspace', badge: 'Admin Power' },
    manager: { label: 'Operational Manager', badge: 'Manager' },
    sales_agent: { label: 'Sales Agent Workspace', badge: 'Sales Agent' },
    viewer: { label: 'Read-Only Viewer', badge: 'Viewer' },
  };

  const filteredItems = sidebarItems.filter(item => 
    item.roles.length === 0 || item.roles.includes(role)
  );

  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  return (
    <div className={`min-h-screen font-sans ${theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* Header Panel */}
      <header className={`sticky top-0 z-30 flex h-16 w-full items-center justify-between px-4 md:px-6 border-b ${theme === 'dark' ? 'bg-slate-950/80 border-slate-900' : 'bg-white/80 border-slate-200'} backdrop-blur-md`}>
        
        {/* Logo and Mobile controls */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="p-1.5 rounded-lg md:hidden hover:bg-slate-800/20"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('landing')}>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white font-bold font-display shadow-lg shadow-cyan-500/20">
              CF
            </div>
            <span className="font-bold font-display text-lg tracking-tight bg-gradient-to-r from-white to-slate-300 dark:from-white dark:to-slate-300 light:from-slate-900 light:to-slate-700 bg-clip-text text-transparent">
              ClientFlow
            </span>
            <span className="text-[9px] font-semibold tracking-wider uppercase border border-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded-md bg-cyan-950/20">
              CRM
            </span>
          </div>
        </div>

        {/* Roles, Notifications, Themes actions */}
        <div className="flex items-center gap-3">
          
          {/* Back to landing for testing */}
          <button 
            onClick={() => setView('landing')} 
            className={`hidden lg:flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border hover:scale-101 border-slate-800/80 hover:bg-slate-900/30 transition-all cursor-pointer`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Public Website</span>
          </button>

          {/* Role Changer Selector */}
          <div className="relative">
            <button
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border cursor-pointer border-slate-800/80 bg-slate-900/10 hover:bg-slate-900/30 transition-all`}
            >
              <Crown className="w-3.5 h-3.5 text-yellow-500" />
              <span className="hidden sm:inline font-mono">{rolesMap[role].badge}</span>
              <span className="sm:hidden uppercase font-mono">{role.slice(0, 3)}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {isRoleDropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsRoleDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-800/80 bg-slate-950/95 p-1.5 shadow-xl z-20">
                  <div className="px-2 py-1.5 border-b border-slate-900">
                    <span className="text-[9px] uppercase tracking-wider font-semibold text-slate-500">Choose Workspace Role</span>
                  </div>
                  {Object.entries(rolesMap).map(([key, details]) => (
                    <button
                      key={key}
                      onClick={() => {
                        setRole(key as any);
                        setIsRoleDropdownOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-2 text-xs rounded-lg hover:bg-slate-900 flex items-center justify-between ${role === key ? 'text-cyan-400 font-semibold bg-slate-900/50' : 'text-slate-300'}`}
                    >
                      <span>{details.label}</span>
                      {role === key && <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Theme custom toggle */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg border border-slate-800/80 hover:bg-slate-900/30 text-slate-400 hover:text-white transition-all cursor-pointer`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-slate-800" />}
          </button>

          {/* Notification bell tray */}
          <div className="relative">
            <button
              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              className={`p-2 rounded-lg border border-slate-800/80 hover:bg-slate-900/30 text-slate-400 hover:text-white relative transition-all cursor-pointer`}
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-cyan-500 text-slate-950 text-[9px] rounded-full flex items-center justify-center font-bold font-mono">
                  {unreadNotificationCount}
                </span>
              )}
            </button>

            {isNotificationOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsNotificationOpen(false)} />
                <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-800/80 bg-slate-950/95 p-2 shadow-2xl z-20">
                  <div className="flex items-center justify-between p-2 border-b border-slate-900">
                    <span className="text-xs font-bold font-display text-white">Alerts Center ({unreadNotificationCount} unread)</span>
                    <button 
                      onClick={markAllNotificationsRead}
                      className="text-[10px] text-cyan-400 hover:underline"
                    >
                      Clear all
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto mt-1 space-y-1">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-slate-500 text-xs">No notifications.</div>
                    ) : (
                      notifications.map(n => (
                        <div 
                          key={n.id} 
                          onClick={() => {
                            markNotificationRead(n.id);
                            setIsNotificationOpen(false);
                          }}
                          className={`p-2.5 rounded-lg hover:bg-slate-900 cursor-pointer transition-colors border border-transparent ${!n.read ? 'bg-slate-900/40 border-l-cyan-500 border-l-2' : ''}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-white truncate">{n.title}</span>
                            <span className="text-[8px] text-slate-500">{n.timestamp}</span>
                          </div>
                          <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed truncate">{n.description}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* AI Floating Button trigger */}
          <button
            onClick={() => setIsAssistantOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-bold shadow-lg shadow-cyan-500/20 active:scale-97 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 fill-slate-950 stroke-none" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex">
        
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col h-[calc(100vh-4rem)] w-64 border-r border-slate-900 bg-slate-950 p-4 sticky top-16 overflow-y-auto">
          {/* Quick User Identity */}
          <div className="flex items-center gap-3 p-2 border-b border-slate-900 mb-4 bg-slate-900/15 rounded-xl">
            <img src={currentUser.avatar} alt="User" className="w-10 h-10 rounded-full border border-slate-800" />
            <div className="truncate">
              <h5 className="text-xs font-bold text-white truncate">{currentUser.name}</h5>
              <p className="text-[10px] font-mono text-cyan-400 uppercase mt-0.5">{role.replace('_', ' ')}</p>
            </div>
          </div>

          {/* Dynamic role limits guidance header */}
          <div className="px-2 mb-3">
            <span className="text-[9px] font-bold font-mono text-slate-500 uppercase tracking-widest block">Operational Pipelines</span>
          </div>

          {/* Sidebar Menu options */}
          <nav className="flex-1 space-y-1">
            {filteredItems.map(item => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium transition-all text-left uppercase tracking-wider font-mono cursor-pointer ${isActive ? 'bg-cyan-950/40 text-cyan-400 border-l-2 border-cyan-500 pl-2.5' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'}`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Sidebar footer anchors */}
          <div className="mt-auto border-t border-slate-900 pt-3 space-y-1">
            <button
              onClick={() => logout()}
              className="w-full flex items-center gap-3 text-red-400 hover:text-red-300 hover:bg-red-950/10 rounded-lg px-3 py-2 text-xs font-semibold cursor-pointer text-left font-mono"
            >
              <LogOut className="w-4 h-4 text-red-400" />
              <span>TERMINATE SESSION</span>
            </button>
          </div>
        </aside>

        {/* Mobile menu sheet */}
        {isMobileMenuOpen && (
          <>
            <div className="fixed inset-0 z-40 bg-black/60 md:hidden" onClick={() => setIsMobileMenuOpen(false)} />
            <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-slate-950 border-r border-slate-900 p-4 flex flex-col md:hidden">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-900">
                <span className="font-bold font-display text-white">ClientFlow CRM</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-1 rounded bg-slate-900 text-slate-400">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3 p-2 bg-slate-900/30 rounded-xl mb-4">
                <img src={currentUser.avatar} alt="User" className="w-8 h-8 rounded-full border border-slate-800" />
                <div className="truncate">
                  <h5 className="text-xs font-bold text-white truncate">{currentUser.name}</h5>
                  <p className="text-[9px] text-slate-400 font-mono italic">{role}</p>
                </div>
              </div>

              <nav className="flex-1 space-y-1 overflow-y-auto">
                {filteredItems.map(item => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setView(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium transition-colors text-left font-mono ${isActive ? 'bg-cyan-950/60 text-cyan-400' : 'text-slate-400'}`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              <button
                onClick={() => {
                  logout();
                  setIsMobileMenuOpen(false);
                }}
                className="mt-auto w-full flex items-center gap-3 text-red-500 rounded-lg px-3 py-2 text-xs font-medium hover:bg-slate-900"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout Session</span>
              </button>
            </aside>
          </>
        )}

        {/* Content Region */}
        <main className="flex-1 min-h-[calc(100vh-4rem)] p-4 md:p-6 lg:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>

      {/* Floating Action AI Button on bottom right for mobile devices */}
      <div className="fixed bottom-6 right-6 md:hidden z-30">
        <button
          onClick={() => setIsAssistantOpen(true)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-600 text-slate-950 shadow-xl shadow-cyan-500/30"
        >
          <Sparkles className="w-6 h-6 fill-slate-955" />
        </button>
      </div>

      {/* AI Assistant modal sheet loading */}
      <AIAssistant isOpen={isAssistantOpen} onClose={() => setIsAssistantOpen(false)} />
    </div>
  );
};
