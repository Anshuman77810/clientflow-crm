/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { CRMProvider, useCRM, ViewType } from './context/CRMContext';
import { motion, AnimatePresence } from 'motion/react';
import { AppLayout } from './components/AppLayout';

// Centralised mappings for routing synchronization
const pathToViewMap: Record<string, ViewType> = {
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

// -------------------------------------------------------------
// Lazy Loading Modules
// -------------------------------------------------------------

// Public Marketing SaaS Pages
const LandingPage = React.lazy(() => import('./pages/PublicPages').then(m => ({ default: m.LandingPage })));
const FeaturesPage = React.lazy(() => import('./pages/PublicPages').then(m => ({ default: m.FeaturesPage })));
const PricingPage = React.lazy(() => import('./pages/PublicPages').then(m => ({ default: m.PricingPage })));
const HelpCenterPage = React.lazy(() => import('./pages/PublicPages').then(m => ({ default: m.HelpCenterPage })));
const ContactPage = React.lazy(() => import('./pages/PublicPages').then(m => ({ default: m.ContactPage })));
const BlogPage = React.lazy(() => import('./pages/PublicPages').then(m => ({ default: m.BlogPage })));
const BlogDetailsPage = React.lazy(() => import('./pages/PublicPages').then(m => ({ default: m.BlogDetailsPage })));
const CareersPage = React.lazy(() => import('./pages/PublicPages').then(m => ({ default: m.CareersPage })));
const CompliancePage = React.lazy(() => import('./pages/PublicPages').then(m => ({ default: m.CompliancePage })));

// Authentication Pages
const LoginPage = React.lazy(() => import('./pages/AuthPages').then(m => ({ default: m.LoginPage })));
const SignupPage = React.lazy(() => import('./pages/AuthPages').then(m => ({ default: m.SignupPage })));
const ForgotPasswordPage = React.lazy(() => import('./pages/AuthPages').then(m => ({ default: m.ForgotPasswordPage })));

// CRM Operational Dashboard Panels
const DashboardPage = React.lazy(() => import('./pages/CRMDashboard').then(m => ({ default: m.DashboardPage })));
const AnalyticsPage = React.lazy(() => import('./pages/CRMDashboard').then(m => ({ default: m.AnalyticsPage })));
const ReportsPage = React.lazy(() => import('./pages/CRMDashboard').then(m => ({ default: m.ReportsPage })));
const BillingPage = React.lazy(() => import('./pages/CRMDashboard').then(m => ({ default: m.BillingPage })));
const APIDocsPage = React.lazy(() => import('./pages/CRMDashboard').then(m => ({ default: m.APIDocsPage })));
const UserProfilePage = React.lazy(() => import('./pages/CRMDashboard').then(m => ({ default: m.UserProfilePage })));
const SettingsPage = React.lazy(() => import('./pages/CRMDashboard').then(m => ({ default: m.SettingsPage })));
const ChangelogPage = React.lazy(() => import('./pages/CRMDashboard').then(m => ({ default: m.ChangelogPage })));
const NotFoundPage = React.lazy(() => import('./pages/CRMDashboard').then(m => ({ default: m.NotFoundPage })));

// CRM CRM Operational
const LeadsPage = React.lazy(() => import('./pages/CRMOperational').then(m => ({ default: m.LeadsPage })));
const PipelinePage = React.lazy(() => import('./pages/CRMOperational').then(m => ({ default: m.PipelinePage })));
const CustomersPage = React.lazy(() => import('./pages/CRMOperational').then(m => ({ default: m.CustomersPage })));
const TasksPage = React.lazy(() => import('./pages/CRMOperational').then(m => ({ default: m.TasksPage })));
const SalesCalendarPage = React.lazy(() => import('./pages/CRMOperational').then(m => ({ default: m.SalesCalendarPage })));
const TeamPage = React.lazy(() => import('./pages/CRMOperational').then(m => ({ default: m.TeamPage })));
const NotificationsPage = React.lazy(() => import('./pages/CRMOperational').then(m => ({ default: m.NotificationsPage })));
const IntegrationsPage = React.lazy(() => import('./pages/CRMOperational').then(m => ({ default: m.IntegrationsPage })));

// Fallback high-fidelity loading state
const PageLoading: React.FC = () => (
  <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center space-y-4" id="page-loader">
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white font-bold font-display shadow-lg shadow-cyan-500/20 animate-pulse">
      CF
    </div>
    <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400">
      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
      <span>Loading Module...</span>
    </div>
  </div>
);

// -------------------------------------------------------------
// Routing Synchronization Helper Component
// -------------------------------------------------------------
export const RouterSync: React.FC = () => {
  const { currentView, setView } = useCRM();
  const navigate = useNavigate();
  const location = useLocation();

  // Expose Router navigation primitive directly to static setView functions
  useEffect(() => {
    window.__navigate = navigate;
    return () => {
      delete window.__navigate;
    };
  }, [navigate]);

  return null;
};

// -------------------------------------------------------------
// Safe Animated Transitions Guard
// -------------------------------------------------------------
const PageTransitionWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -3 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="w-full h-full"
        id="route-transition-node"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

import { ShieldAlert } from 'lucide-react';

// -------------------------------------------------------------
// Fine-grained Permission Guard for RBAC UI-level Restriction
// -------------------------------------------------------------
const PermissionGuard: React.FC<{ 
  allowedRoles: string[]; 
  children: React.ReactNode;
}> = ({ allowedRoles, children }) => {
  const { role, setView } = useCRM();
  
  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center space-y-6 bg-slate-900/10 border border-slate-900 rounded-2xl" id="rbac-lock">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-950/40 text-red-500 border border-red-900/30 shadow-lg shadow-red-950/20 animate-pulse">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <div className="max-w-md space-y-2">
          <span className="text-[10px] font-mono text-red-500 uppercase tracking-widest font-bold">Access Blocked (RBAC Compliance Gate)</span>
          <h2 className="text-lg font-bold font-display text-white">Department Restricted</h2>
          <p className="text-xs text-slate-400 leading-relaxed font-mono">
            Your active workspace role <span className="text-red-400 uppercase font-bold bg-red-950/20 px-1.5 py-0.5 rounded border border-red-900/10">"{role.replace('_', ' ')}"</span> does not possess the structural clearance tokens required for this directory.
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <button 
            onClick={() => setView('dashboard')}
            className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 text-white border border-slate-800 text-xs font-bold transition-all cursor-pointer font-mono"
          >
            Dashboard
          </button>
        </div>
      </div>
    );
  }
  
  return <>{children}</>;
};

// -------------------------------------------------------------
// Protected vs Public Route Guards
// -------------------------------------------------------------
const ProtectedRoute: React.FC = () => {
  const { isLoggedIn } = useCRM();
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
};

const PublicOnlyRoute: React.FC = () => {
  const { isLoggedIn } = useCRM();
  return isLoggedIn ? <Navigate to="/dashboard" replace /> : <Outlet />;
};

const DashboardLayout: React.FC = () => {
  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
};

// Blog Detail Dynamic wrapper
const BlogDetailsRouteWrapper: React.FC = () => {
  const { setSelectedBlogId } = useCRM();
  const location = useLocation();

  // Extract ID if accessed via "/blog/bp-1"
  useEffect(() => {
    const parts = location.pathname.split('/');
    const possibleId = parts[parts.length - 1];
    if (possibleId && possibleId !== 'details') {
      setSelectedBlogId(possibleId);
    }
  }, [location.pathname, setSelectedBlogId]);

  return <BlogDetailsPage />;
};

// -------------------------------------------------------------
// Unified Router Configuration Tree
// -------------------------------------------------------------
function AppRoutes() {
  return (
    <Routes>
      {/* Synchronization nodes */}
      <Route path="*" element={<RouterSync />} />

      {/* Public Pages */}
      <Route element={<Outlet />}>
        <Route path="/" element={<PageTransitionWrapper><LandingPage /></PageTransitionWrapper>} />
        <Route path="/features" element={<PageTransitionWrapper><FeaturesPage /></PageTransitionWrapper>} />
        <Route path="/pricing" element={<PageTransitionWrapper><PricingPage /></PageTransitionWrapper>} />
        <Route path="/contact" element={<PageTransitionWrapper><ContactPage /></PageTransitionWrapper>} />
        <Route path="/blog" element={<PageTransitionWrapper><BlogPage /></PageTransitionWrapper>} />
        <Route path="/blog/details" element={<PageTransitionWrapper><BlogDetailsPage /></PageTransitionWrapper>} />
        <Route path="/blog/:id" element={<PageTransitionWrapper><BlogDetailsRouteWrapper /></PageTransitionWrapper>} />
        <Route path="/careers" element={<PageTransitionWrapper><CareersPage /></PageTransitionWrapper>} />
        <Route path="/privacy" element={<PageTransitionWrapper><CompliancePage type="privacy" /></PageTransitionWrapper>} />
        <Route path="/terms" element={<PageTransitionWrapper><CompliancePage type="terms" /></PageTransitionWrapper>} />
        <Route path="/help-center" element={<PageTransitionWrapper><HelpCenterPage /></PageTransitionWrapper>} />
      </Route>

      {/* Anonymous Guest Only Authenticators (Login, Signup etc.) */}
      <Route element={<PublicOnlyRoute />}>
        <Route path="/login" element={<PageTransitionWrapper><LoginPage /></PageTransitionWrapper>} />
        <Route path="/signup" element={<PageTransitionWrapper><SignupPage /></PageTransitionWrapper>} />
        <Route path="/forgot-password" element={<PageTransitionWrapper><ForgotPasswordPage /></PageTransitionWrapper>} />
      </Route>

      {/* Protected Enterprise CRM Panels */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<PageTransitionWrapper><DashboardPage /></PageTransitionWrapper>} />
          <Route path="analytics" element={<PageTransitionWrapper><PermissionGuard allowedRoles={['super_admin', 'admin', 'manager', 'viewer']}><AnalyticsPage /></PermissionGuard></PageTransitionWrapper>} />
          <Route path="reports" element={<PageTransitionWrapper><PermissionGuard allowedRoles={['super_admin', 'admin', 'manager', 'viewer']}><ReportsPage /></PermissionGuard></PageTransitionWrapper>} />
          <Route path="billing" element={<PageTransitionWrapper><PermissionGuard allowedRoles={['super_admin', 'admin']}><BillingPage /></PermissionGuard></PageTransitionWrapper>} />
          <Route path="leads" element={<PageTransitionWrapper><LeadsPage /></PageTransitionWrapper>} />
          <Route path="pipeline" element={<PageTransitionWrapper><PipelinePage /></PageTransitionWrapper>} />
          <Route path="customers" element={<PageTransitionWrapper><CustomersPage /></PageTransitionWrapper>} />
          <Route path="tasks" element={<PageTransitionWrapper><TasksPage /></PageTransitionWrapper>} />
          <Route path="calendar" element={<PageTransitionWrapper><SalesCalendarPage /></PageTransitionWrapper>} />
          <Route path="meetings" element={<PageTransitionWrapper><SalesCalendarPage /></PageTransitionWrapper>} />
          <Route path="team" element={<PageTransitionWrapper><PermissionGuard allowedRoles={['super_admin', 'admin', 'manager']}><TeamPage /></PermissionGuard></PageTransitionWrapper>} />
          <Route path="notifications" element={<PageTransitionWrapper><NotificationsPage /></PageTransitionWrapper>} />
          <Route path="integrations" element={<PageTransitionWrapper><PermissionGuard allowedRoles={['super_admin', 'admin', 'manager']}><IntegrationsPage /></PermissionGuard></PageTransitionWrapper>} />
          <Route path="api-docs" element={<PageTransitionWrapper><PermissionGuard allowedRoles={['super_admin', 'admin', 'manager']}><APIDocsPage /></PermissionGuard></PageTransitionWrapper>} />
          <Route path="help-center" element={<PageTransitionWrapper><HelpCenterPage /></PageTransitionWrapper>} />
          <Route path="profile" element={<PageTransitionWrapper><UserProfilePage /></PageTransitionWrapper>} />
          <Route path="settings" element={<PageTransitionWrapper><PermissionGuard allowedRoles={['super_admin', 'admin', 'manager']}><SettingsPage /></PermissionGuard></PageTransitionWrapper>} />
          <Route path="changelog" element={<PageTransitionWrapper><ChangelogPage /></PageTransitionWrapper>} />
        </Route>
      </Route>

      {/* Dynamic 404 Route */}
      <Route path="*" element={<PageTransitionWrapper><NotFoundPage /></PageTransitionWrapper>} />
    </Routes>
  );
}

export default function App() {
  return (
    <CRMProvider>
      <BrowserRouter>
        {/* RouterSync will get the active context/navigate references synced */}
        <RouterSync />
        <Suspense fallback={<PageLoading />}>
          <AppRoutes />
        </Suspense>
      </BrowserRouter>
    </CRMProvider>
  );
}
