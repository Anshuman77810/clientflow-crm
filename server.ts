import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { initializeApp } from "firebase/app";
import { getFirestore, doc, getDoc, getDocs, setDoc, deleteDoc, collection, setLogLevel } from "firebase/firestore";

// Suppress Firestore verbose debug / idle stream cancel messages
try {
  setLogLevel("error");
} catch (e) {
  console.warn("Could not set firestore log level:", e);
}

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "crm_db.json");

app.use(express.json());

// Enterprise RBAC Middleware: Restrict access dynamically based on role header token
const checkPermission = (allowedRoles: string[]) => {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const userRole = req.headers["x-user-role"] || "viewer";
    if (allowedRoles.length > 0 && !allowedRoles.includes(userRole as string)) {
      return res.status(403).json({
        error: "Forbidden",
        message: `RBAC Access Denied: Your active corporate role '${userRole}' does not hold the necessary security clearance tokens for this operational endpoint.`
      });
    }
    next();
  };
};

// =============================================================
// I. INITIAL SEED DATASETS DEFINITIONS (SaaS Relational Spec)
// =============================================================

const INITIAL_ROLES = [
  { id: 1, name: "super_admin", description: "Root workspace control.", permissions: { billing: true, settings: true, management: true, read_all: true, write_all: true } },
  { id: 2, name: "admin", description: "Standard settings, team tracking, and reports views.", permissions: { billing: false, settings: true, management: true, read_all: true, write_all: true } },
  { id: 3, name: "manager", description: "Pipeline management and lead updates.", permissions: { billing: false, settings: true, management: false, read_all: true, write_all: true } },
  { id: 4, name: "sales_agent", description: "Direct assigned leads management.", permissions: { billing: false, settings: false, management: false, read_all: false, write_all: false, assigned_only: true } },
  { id: 5, name: "viewer", description: "Read-only directories view.", permissions: { billing: false, settings: false, management: false, read_all: true, write_all: false } }
];

const INITIAL_USERS = [
  { id: "TM-01", name: "Jane Foster", email: "jane.foster@clientflow.com", roleId: 1, department: "Executive", status: "Online", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150", isDeleted: false, createdAt: "2026-06-01T00:00:00Z", updatedAt: "2026-06-01T00:00:00Z" },
  { id: "TM-02", name: "Alexander Pierce", email: "alex.pierce@clientflow.com", roleId: 2, department: "Sales Operations", status: "In Meeting", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150", isDeleted: false, createdAt: "2026-06-01T00:00:00Z", updatedAt: "2026-06-01T00:00:00Z" },
  { id: "TM-03", name: "Marcus Vance", email: "marcus.vance@clientflow.com", roleId: 3, department: "Support", status: "Online", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150", isDeleted: false, createdAt: "2026-06-01T00:00:00Z", updatedAt: "2026-06-01T00:00:00Z" },
  { id: "TM-04", name: "Gwen Stacy", email: "gwen.stacy@clientflow.com", roleId: 4, department: "Marketing", status: "Offline", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150", isDeleted: false, createdAt: "2026-06-01T00:00:00Z", updatedAt: "2026-06-01T00:00:00Z" }
];

const INITIAL_LEADS = [
  {
    id: "LD-101",
    name: "Sarah Connor",
    email: "sarah.c@cyberdyne.com",
    phone: "+1 (555) 019-2831",
    company: "Cyberdyne Systems",
    value: 85000,
    status: "Proposal",
    score: 92,
    assignedTo: "Alexander Pierce",
    source: "Inbound Demo Request",
    notes: [
      "Extremely interested in automate lead pipeline integrations.",
      "Budget confirmed for up to 100 enterprise licenses."
    ],
    timeline: [
      { id: "t-1", type: "score_update", title: "AI Score Boosted", description: "Lead score updated from 81 to 92 based on pricing page engagement.", date: "2026-06-15", user: "AI Assessment System" },
      { id: "t-2", type: "email", title: "Proposal Delivered", description: "Sent formal enterprise multi-workspace pricing structure.", date: "2026-06-14", user: "Alexander Pierce" },
      { id: "t-3", type: "meeting", title: "Discovery Meet", description: "Reviewed internal workflow roadblocks with CIO.", date: "2026-06-12", user: "Alexander Pierce" }
    ],
    isDeleted: false,
    createdAt: "2026-06-10T08:00:00Z",
    updatedAt: "2026-06-15T10:30:00Z"
  },
  {
    id: "LD-102",
    name: "Bruce Wayne",
    email: "bruce@wayneent.com",
    phone: "+1 (555) 124-9988",
    company: "Wayne Enterprises",
    value: 240000,
    status: "Negotiating",
    score: 98,
    assignedTo: "Jane Foster",
    source: "Executive Referral",
    notes: [
      "Requires maximum end-to-end data security audit documentation.",
      "Integration with advanced physical secure keys specified."
    ],
    timeline: [
      { id: "t-4", type: "meeting", title: "Executive Session", description: "Discussed custom SLAs and dedicated single-tenant routing.", date: "2026-06-16", user: "Jane Foster" },
      { id: "t-5", type: "status_change", title: "Promoted to Negotiating", description: "Moved pipeline step from Proposal to Negotiating.", date: "2026-06-15", user: "Jane Foster" }
    ],
    isDeleted: false,
    createdAt: "2026-06-08T09:12:00Z",
    updatedAt: "2026-06-16T14:45:00Z"
  },
  {
    id: "LD-103",
    name: "Tony Stark",
    email: "tony@starkindustries.com",
    phone: "+1 (999) 468-6669",
    company: "Stark Industries",
    value: 500000,
    status: "Qualified",
    score: 95,
    assignedTo: "Alexander Pierce",
    source: "API Signup",
    notes: [
      "Testing SDK limits extensively. Asked about webhook response bounds.",
      "Demanded robust real-time automation builders."
    ],
    timeline: [
      { id: "t-6", type: "call", title: "Technical Review Call", description: "Confirmed system capacity and rate bounds with Dev Lead.", date: "2026-06-15", user: "Alexander Pierce" }
    ],
    isDeleted: false,
    createdAt: "2026-06-12T11:20:00Z",
    updatedAt: "2026-06-15T16:00:00Z"
  },
  {
    id: "LD-104",
    name: "Selina Kyle",
    email: "selina@gothamcats.org",
    phone: "+1 (555) 777-1234",
    company: "Siren Logistics",
    value: 45000,
    status: "Contacted",
    score: 64,
    assignedTo: "Marcus Vance",
    source: "LinkedIn Outbound",
    notes: [
      "Showed moderate interest in track-and-trace analytics modules."
    ],
    timeline: [
      { id: "t-7", type: "email", title: "Outreach Follow Up", description: "Followed up regarding modern reporting dashboards.", date: "2026-06-14", user: "Marcus Vance" }
    ],
    isDeleted: false,
    createdAt: "2026-06-11T14:50:00Z",
    updatedAt: "2026-06-14T11:15:00Z"
  },
  {
    id: "LD-105",
    name: "Peter Parker",
    email: "peter@dailybugle.com",
    phone: "+1 (555) 234-5678",
    company: "Daily Bugle",
    value: 12000,
    status: "New",
    score: 41,
    assignedTo: "Marcus Vance",
    source: "Webinar Attendee",
    notes: [
      "Inquired about entry level individual pricing guides."
    ],
    timeline: [
      { id: "t-8", type: "status_change", title: "Lead Created", description: "Imported dynamically via Webinar registration.", date: "2026-06-16", user: "System Import" }
    ],
    isDeleted: false,
    createdAt: "2026-06-16T15:30:00Z",
    updatedAt: "2026-06-16T15:30:00Z"
  },
  {
    id: "LD-106",
    name: "Reed Richards",
    email: "reed@baxterlab.space",
    phone: "+1 (555) 444-0100",
    company: "Baxter Lab Corp",
    value: 180000,
    status: "Proposal",
    score: 87,
    assignedTo: "Jane Foster",
    source: "Google Search Ads",
    notes: [
      "Requires massive multidimensional space computations visualizations."
    ],
    timeline: [
      { id: "t-9", type: "email", title: "Custom PDF Case Study Sent", description: "Shared Quantum Data analytics whitepaper.", date: "2026-06-13", user: "Jane Foster" }
    ],
    isDeleted: false,
    createdAt: "2026-06-05T09:00:00Z",
    updatedAt: "2026-06-13T12:00:00Z"
  }
];

const INITIAL_PIPELINES = [
  { id: "PL-101", leadId: "LD-101", stage: "Proposal", probability: 75, expectedCloseDate: "2026-07-30", isDeleted: false, createdAt: "2026-06-10T08:00:00Z", updatedAt: "2026-06-15T10:30:00Z" },
  { id: "PL-102", leadId: "LD-102", stage: "Negotiating", probability: 95, expectedCloseDate: "2026-06-30", isDeleted: false, createdAt: "2026-06-08T09:12:00Z", updatedAt: "2026-06-16T14:45:00Z" },
  { id: "PL-103", leadId: "LD-103", stage: "Qualified", probability: 40, expectedCloseDate: "2026-09-15", isDeleted: false, createdAt: "2026-06-12T11:20:00Z", updatedAt: "2026-06-15T16:00:00Z" },
  { id: "PL-104", leadId: "LD-104", stage: "Contacted", probability: 35, expectedCloseDate: "2026-08-01", isDeleted: false, createdAt: "2026-06-11T14:50:00Z", updatedAt: "2026-06-14T11:15:00Z" },
  { id: "PL-105", leadId: "LD-105", stage: "Discovery", probability: 10, expectedCloseDate: "2026-10-10", isDeleted: false, createdAt: "2026-06-16T15:30:00Z", updatedAt: "2026-06-16T15:30:00Z" },
  { id: "PL-106", leadId: "LD-106", stage: "Proposal", probability: 80, expectedCloseDate: "2026-07-15", isDeleted: false, createdAt: "2026-06-05T09:00:00Z", updatedAt: "2026-06-13T12:00:00Z" }
];

const INITIAL_CUSTOMERS = [
  {
    id: "CS-801",
    name: "Oliver Queen",
    email: "oliver@queenconsolidated.com",
    company: "Queen Consolidated",
    plan: "Enterprise",
    revenue: 144000,
    status: "Active",
    healthScore: 88,
    segments: ["Enterprise", "B2B", "Strategic Growth"],
    timeline: [
      { id: "tc-1", type: "meeting", title: "Quarterly Review Call", description: "Validated seat licensing limits, workflow usage spikes.", date: "2026-06-16", user: "Jane Foster" }
    ],
    purchaseHistory: [
      { id: "p-1", amount: 120000, date: "2025-06-01", item: "Annual Scale Contract Allocation" },
      { id: "p-2", amount: 24000, date: "2026-01-15", item: "Stripe Seat Expansions Addon" }
    ],
    isDeleted: false,
    createdAt: "2025-06-01T08:00:00Z",
    updatedAt: "2026-06-16T17:00:00Z"
  },
  {
    id: "CS-802",
    name: "Clark Kent",
    email: "clark@dailyplanet.co",
    company: "Daily Planet",
    plan: "Scale",
    revenue: 72000,
    status: "Onboarding",
    healthScore: 92,
    segments: ["Media", "Mid-Market"],
    timeline: [
      { id: "tc-2", type: "call", title: "Intro Technical Scope", description: "Completed CRM API webhook keys configuration setups.", date: "2026-06-15", user: "Alexander Pierce" }
    ],
    purchaseHistory: [
      { id: "p-3", amount: 72000, date: "2026-06-01", item: "Annual Scale Plan Deployment" }
    ],
    isDeleted: false,
    createdAt: "2026-06-01T10:00:00Z",
    updatedAt: "2026-06-15T11:00:00Z"
  },
  {
    id: "CS-803",
    name: "Barry Allen",
    email: "barry@starlearning.edu",
    company: "STAR Labs Inc",
    plan: "Growth",
    revenue: 24000,
    status: "Active",
    healthScore: 78,
    segments: ["Education", "SME"],
    timeline: [
      { id: "tc-3", type: "email", title: "Loyalty Reachout", description: "Shared custom workflow setup guides for fast analytics logs.", date: "2026-06-14", user: "Marcus Vance" }
    ],
    purchaseHistory: [
      { id: "p-4", amount: 24000, date: "2025-12-10", item: "Growth Tier License Sync" }
    ],
    isDeleted: false,
    createdAt: "2025-12-10T09:00:00Z",
    updatedAt: "2026-06-14T15:30:00Z"
  },
  {
    id: "CS-804",
    name: "Wanda Maximoff",
    email: "wanda@westviewsolutions.io",
    company: "Westview Solutions",
    plan: "Growth",
    revenue: 18000,
    status: "Churned",
    healthScore: 32,
    segments: ["SME", "At-Risk Recovery"],
    timeline: [
      { id: "tc-4", type: "status_change", title: "Account Marked Churned", description: "Subscription lapsed. Reachout attempted by AM.", date: "2026-06-02", user: "Billing Automations" }
    ],
    purchaseHistory: [
      { id: "p-5", amount: 18000, date: "2025-06-01", item: "Annual Growth Tier Plan" }
    ],
    isDeleted: false,
    createdAt: "2025-06-01T11:00:00Z",
    updatedAt: "2026-06-02T16:00:00Z"
  }
];

const INITIAL_TASKS = [
  { id: "TSK-201", title: "Draft custom contract SLA for Wayne Enterprises", priority: "High", dueDate: "2026-06-19", assignedTo: "Jane Foster", completed: false, category: "Review", isDeleted: false, createdAt: "2026-06-16T10:00:00Z", updatedAt: "2026-06-16T10:00:00Z" },
  { id: "TSK-202", title: "Schedule follow-up call with Cyberdyne systems", priority: "High", dueDate: "2026-06-18", assignedTo: "Alexander Pierce", completed: false, category: "Follow-up", isDeleted: false, createdAt: "2026-06-15T09:30:00Z", updatedAt: "2026-06-15T09:30:00Z" },
  { id: "TSK-203", title: "Update sales pipelines leaderboard metrics", priority: "Medium", dueDate: "2026-06-20", assignedTo: "Marcus Vance", completed: false, category: "Sales", isDeleted: false, createdAt: "2026-06-16T14:00:00Z", updatedAt: "2026-06-16T14:00:00Z" },
  { id: "TSK-204", title: "Prepare presentation deck for Q3 board review", priority: "High", dueDate: "2026-06-22", assignedTo: "Jane Foster", completed: false, category: "Review", isDeleted: false, createdAt: "2026-06-17T09:00:00Z", updatedAt: "2026-06-17T09:00:00Z" },
  { id: "TSK-205", title: "Review incoming customer tickets with high escalation", priority: "Medium", dueDate: "2026-06-18", assignedTo: "Marcus Vance", completed: true, category: "Support", isDeleted: false, createdAt: "2026-06-14T08:00:00Z", updatedAt: "2026-06-17T11:20:00Z" },
  { id: "TSK-206", title: "Optimize marketing Google Search ad target queries", priority: "Low", dueDate: "2026-06-25", assignedTo: "Alexander Pierce", completed: false, category: "Marketing", isDeleted: false, createdAt: "2026-06-16T16:45:00Z", updatedAt: "2026-06-16T16:45:00Z" }
];

const INITIAL_MEETINGS = [
  { id: "MT-501", title: "Cyberdyne Systems Demo & Pitch", date: "2026-06-18", time: "10:00 AM", duration: "45 mins", attendees: ["Sarah Connor", "Alexander Pierce", "Dr. Miles Dyson"], platform: "Google Meet", notes: "Walkthrough of advanced workspace automations.", isDeleted: false, createdAt: "2026-06-15T10:00:00Z", updatedAt: "2026-06-15T10:00:00Z" },
  { id: "MT-502", title: "Wayne Ent Security Audit alignment", date: "2026-06-19", time: "02:00 PM", duration: "60 mins", attendees: ["Bruce Wayne", "Jane Foster", "Lucius Fox"], platform: "Zoom", notes: "Covering single server isolation parameters.", isDeleted: false, createdAt: "2026-06-16T14:30:00Z", updatedAt: "2026-06-16T14:30:00Z" },
  { id: "MT-503", title: "Stark Labs Integration Review", date: "2026-06-20", time: "11:30 AM", duration: "30 mins", attendees: ["Tony Stark", "Pepper Potts", "Alexander Pierce"], platform: "Slack Call", notes: "Debugging direct Webhook synchronization speeds.", isDeleted: false, createdAt: "2026-06-15T16:00:00Z", updatedAt: "2026-06-15T16:00:00Z" },
  { id: "MT-504", title: "Team Sync & Pipeline Velocity Review", date: "2026-06-18", time: "09:00 AM", duration: "30 mins", attendees: ["Jane Foster", "Alexander Pierce", "Marcus Vance"], platform: "In Person", notes: "Reviewing progress toward enterprise targets.", isDeleted: false, createdAt: "2026-06-14T09:00:00Z", updatedAt: "2026-06-14T09:00:00Z" }
];

const INITIAL_TEAM_MEMBERS = [
  { id: "TM-01", name: "Jane Foster", email: "jane.foster@clientflow.com", role: "Sales VP & Administrator", department: "Executive", status: "Online", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150", isDeleted: false },
  { id: "TM-02", name: "Alexander Pierce", email: "alex.pierce@clientflow.com", role: "Lead Sales Representative", department: "Sales", status: "In Meeting", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150", isDeleted: false },
  { id: "TM-03", name: "Marcus Vance", email: "marcus.vance@clientflow.com", role: "Senior Support Lead", department: "Support", status: "Online", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150", isDeleted: false },
  { id: "TM-04", name: "Gwen Stacy", email: "gwen.stacy@clientflow.com", role: "Inbound Growth Marketer", department: "Marketing", status: "Offline", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150", isDeleted: false }
];

const INITIAL_INTEGRATIONS = [
  { id: "int-1", name: "Gmail Workspace Sync", description: "Auto synchronize inbound & outbound business communications directly into customer activity streams.", connected: true, category: "Email & Calendar", icon: "Mail" },
  { id: "int-2", name: "Slack Alerts Hook", description: "Receive instantaneous pipeline alerts, high-value lead spikes, and assignees updates in specified channels.", connected: true, category: "Productivity", icon: "MessageSquare" },
  { id: "int-3", name: "Zoom Scheduler", description: "Auto-generate persistent conferencing session URLs when organizing meetings via your client calendars.", connected: false, category: "Calendar & Meetings", icon: "Video" },
  { id: "int-4", name: "Stripe Billings Sync", description: "Push subscription status hooks, payment dates, and purchase transaction records instantly to loyalty segments.", connected: true, category: "Financials", icon: "CreditCard" },
  { id: "int-5", name: "Zapier App Integrator", description: "Enable thousands of cross-app workspace automation actions via simple intuitive trigger logic blocks.", connected: false, category: "Automations", icon: "Zap" }
];

const INITIAL_NOTIFICATIONS = [
  { id: "n-1", title: "High-Value Lead Boosted", description: "AI scoring model promoted Wayne Enterprises to 98/100.", type: "lead", timestamp: "5 mins ago", read: false, isDeleted: false },
  { id: "n-2", title: "Contract Review Due", description: "Draft custom SLA contract before Wayne Ent alignments tomorrow.", type: "task", timestamp: "2 hours ago", read: false, isDeleted: false },
  { id: "n-3", title: "Meeting Scheduled", description: "Oliver Queen confirmed quarterly business review meeting.", type: "meeting", timestamp: "1 day ago", read: true, isDeleted: false },
  { id: "n-4", title: "Monthly Revenue Peak reached", description: "Workspace reached $216,000 threshold (+18% YoY growth).", type: "revenue", timestamp: "2 days ago", read: true, isDeleted: false }
];

const INITIAL_BILLING_SUBSCRIPTIONS = [
  { id: "sub_queen_99", customerId: "CS-801", planName: "Enterprise", status: "active", amount: 12000.00, billingCycle: "monthly", seatLimit: 150, seatsOccupied: 42, nextInvoiceDate: "2026-07-01", isDeleted: false, createdAt: "2025-06-01T08:00:00Z", updatedAt: "2026-06-16T17:00:00Z" },
  { id: "sub_planet_88", customerId: "CS-802", planName: "Scale", status: "active", amount: 6000.00, billingCycle: "monthly", seatLimit: 50, seatsOccupied: 15, nextInvoiceDate: "2026-07-01", isDeleted: false, createdAt: "2026-06-01T10:00:00Z", updatedAt: "2026-06-15T11:00:00Z" },
  { id: "sub_star_77", customerId: "CS-803", planName: "Growth", status: "active", amount: 2000.00, billingCycle: "monthly", seatLimit: 20, seatsOccupied: 8, nextInvoiceDate: "2026-07-01", isDeleted: false, createdAt: "2025-12-10T09:00:00Z", updatedAt: "2026-06-14T15:30:00Z" },
  { id: "sub_wanda_66", customerId: "CS-804", planName: "Growth", status: "canceled", amount: 1500.00, billingCycle: "annual", seatLimit: 10, seatsOccupied: 2, nextInvoiceDate: "2026-06-01", isDeleted: false, createdAt: "2025-06-01T11:00:00Z", updatedAt: "2026-06-02T16:00:00Z" }
];

const INITIAL_BILLING_INVOICES = [
  { id: "INV-2026-004", customerId: "CS-801", subscriptionId: "sub_queen_99", amount: 495.00, status: "paid", invoiceDate: "2026-06-01", isDeleted: false, createdAt: "2026-06-01T00:00:00Z", updatedAt: "2026-06-01T00:00:00Z" },
  { id: "INV-2026-003", customerId: "CS-801", subscriptionId: "sub_queen_99", amount: 495.00, status: "paid", invoiceDate: "2026-05-01", isDeleted: false, createdAt: "2026-05-01T00:00:00Z", updatedAt: "2026-05-01T00:00:00Z" },
  { id: "INV-2026-002", customerId: "CS-802", subscriptionId: "sub_planet_88", amount: 250.00, status: "paid", invoiceDate: "2026-06-01", isDeleted: false, createdAt: "2026-06-01T00:00:00Z", updatedAt: "2026-06-01T00:00:00Z" },
  { id: "INV-2026-001", customerId: "CS-803", subscriptionId: "sub_star_77", amount: 150.00, status: "paid", invoiceDate: "2026-06-01", isDeleted: false, createdAt: "2026-06-01T00:00:00Z", updatedAt: "2026-06-01T00:00:00Z" }
];

const INITIAL_REPORTS = [
  { id: "RP-01", name: "Pipeline Deals Ledger", description: "SLA weights and lead scoring list", category: "Deals Ledger", fileType: "XLSX", lastRunAt: "2026-06-17T01:00:00Z", createdBy: "TM-01", isDeleted: false, createdAt: "2026-06-17T01:00:00Z", updatedAt: "2026-06-17T01:00:00Z" },
  { id: "RP-02", name: "Team Productivity KPI", description: "Cycle velocities and tasks execution metrics", category: "KPI Matrix", fileType: "PDF", lastRunAt: "2026-06-17T01:00:00Z", createdBy: "TM-01", isDeleted: false, createdAt: "2026-06-17T01:00:00Z", updatedAt: "2026-06-17T01:00:00Z" },
  { id: "RP-03", name: "Stripe Accounting Reconciliation", description: "Seat expansions transaction records", category: "Billing Integration", fileType: "CSV", lastRunAt: "2026-06-17T01:00:00Z", createdBy: "TM-01", isDeleted: false, createdAt: "2026-06-17T01:00:00Z", updatedAt: "2026-06-17T01:00:00Z" }
];

const INITIAL_ACTIVITY_LOGS = [
  { id: "LOG-001", actorId: "TM-01", actorName: "Jane Foster", action: "CREATE_LEAD", entityType: "Leads", entityId: "LD-102", details: "Lead Bruce Wayne created under high priority status.", createdAt: "2026-06-17T01:00:00Z", isDeleted: false },
  { id: "LOG-002", actorId: "TM-02", actorName: "Alexander Pierce", action: "UPDATE_STATUS", entityType: "Leads", entityId: "LD-101", details: "Assigned AI Lead rating boosted to 92 based on pricing page signals.", createdAt: "2026-06-17T01:10:00Z", isDeleted: false },
  { id: "LOG-003", actorId: "TM-03", actorName: "Marcus Vance", action: "COMPLETE_TASK", entityType: "Tasks", entityId: "TSK-205", details: "Escalated ticket items successfully resolved and annotated.", createdAt: "2026-06-17T01:20:00Z", isDeleted: false }
];

// =============================================================
// II. MEMORY STATE CONTROL ENGINE & FIRESTORE ADAPTER
// =============================================================

let dbCache: any = null;
let firestoreDb: any = null;

function readLocalBackupDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Failed to read JSON DB fallback:", err);
  }

  const defaultDb = {
    roles: INITIAL_ROLES,
    users: INITIAL_USERS,
    leads: INITIAL_LEADS,
    pipelines: INITIAL_PIPELINES,
    customers: INITIAL_CUSTOMERS,
    tasks: INITIAL_TASKS,
    meetings: INITIAL_MEETINGS,
    teamMembers: INITIAL_TEAM_MEMBERS, // Kept for exact backwards compatibility of existing frontend templates
    integrations: INITIAL_INTEGRATIONS,
    notifications: INITIAL_NOTIFICATIONS,
    billingSubscriptions: INITIAL_BILLING_SUBSCRIPTIONS,
    billingInvoices: INITIAL_BILLING_INVOICES,
    reports: INITIAL_REPORTS,
    activityLogs: INITIAL_ACTIVITY_LOGS,
    aiChatLog: [
      { sender: "ai", text: "Greetings! I am your predictive ClientFlow sales assistant. Choose any active lead profile or query me on pipeline metrics.", timestamp: "Just now" }
    ]
  };
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2), "utf-8");
  } catch (e) {
    console.error("Failed to save default DB backup config:", e);
  }
  return defaultDb;
}

function saveLocalBackupDb() {
  if (!dbCache) return;
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(dbCache, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to save state to local JSON database backup:", err);
  }
}

async function saveToFirestore(collectionName: string, docId: string, data: any) {
  if (!firestoreDb) return;
  try {
    await setDoc(doc(firestoreDb, collectionName, docId), data);
    console.log(`Firestore synchronized [${collectionName}]: ${docId}`);
  } catch (err) {
    console.error(`Failed to sync to Firestore [${collectionName}]:`, err);
  }
}

async function removeFromFirestore(collectionName: string, docId: string) {
  if (!firestoreDb) return;
  try {
    await deleteDoc(doc(firestoreDb, collectionName, docId));
    console.log(`Firestore document deleted [${collectionName}]: ${docId}`);
  } catch (err) {
    console.error(`Failed to delete from Firestore [${collectionName}]:`, err);
  }
}

// Custom Transaction Logger
async function writeAuditLog(action: string, entityType: string, entityId: string, details: string, actorId = "TM-01", actorName = "Jane Foster") {
  const newLog = {
    id: `LOG-${Date.now()}`,
    actorId,
    actorName,
    action,
    entityType,
    entityId,
    details,
    isDeleted: false,
    createdAt: new Date().toISOString()
  };
  if (dbCache && dbCache.activityLogs) {
    dbCache.activityLogs.unshift(newLog);
  }
  saveLocalBackupDb();
  await saveToFirestore("activityLogs", newLog.id, newLog);
}

async function syncWithFirestore() {
  if (!firestoreDb) {
    console.warn("Firestore not initialized. Using local memory cache mode.");
    return;
  }
  try {
    console.log("Fetching live workspace collections from Firestore...");
    const [
      leadsSnap,
      customersSnap,
      tasksSnap,
      meetingsSnap,
      teamMembersSnap,
      integrationsSnap,
      notificationsSnap,
      chatLogsSnap,
      rolesSnap,
      usersSnap,
      pipelinesSnap,
      billingSubsSnap,
      billingInvsSnap,
      reportsSnap,
      activityLogsSnap
    ] = await Promise.all([
      getDocs(collection(firestoreDb, "leads")),
      getDocs(collection(firestoreDb, "customers")),
      getDocs(collection(firestoreDb, "tasks")),
      getDocs(collection(firestoreDb, "meetings")),
      getDocs(collection(firestoreDb, "teamMembers")),
      getDocs(collection(firestoreDb, "integrations")),
      getDocs(collection(firestoreDb, "notifications")),
      getDocs(collection(firestoreDb, "chatLogs")),
      getDocs(collection(firestoreDb, "roles")),
      getDocs(collection(firestoreDb, "users")),
      getDocs(collection(firestoreDb, "pipelines")),
      getDocs(collection(firestoreDb, "billingSubscriptions")),
      getDocs(collection(firestoreDb, "billingInvoices")),
      getDocs(collection(firestoreDb, "reports")),
      getDocs(collection(firestoreDb, "activityLogs"))
    ]);

    const leads = leadsSnap.docs.map(d => d.data());
    const customers = customersSnap.docs.map(d => d.data());
    const tasks = tasksSnap.docs.map(d => d.data());
    const meetings = meetingsSnap.docs.map(d => d.data());
    const teamMembers = teamMembersSnap.docs.map(d => d.data());
    const integrations = integrationsSnap.docs.map(d => d.data());
    const notifications = notificationsSnap.docs.map(d => d.data());
    const roles = rolesSnap.docs.map(d => d.data());
    const users = usersSnap.docs.map(d => d.data());
    const pipelines = pipelinesSnap.docs.map(d => d.data());
    const billingSubscriptions = billingSubsSnap.docs.map(d => d.data());
    const billingInvoices = billingInvsSnap.docs.map(d => d.data());
    const reports = reportsSnap.docs.map(d => d.data());
    const activityLogs = activityLogsSnap.docs.map(d => d.data());
    
    const chatLogs = chatLogsSnap.docs.map(d => d.data()).sort((a: any, b: any) => {
      const idA = a.id || "";
      const idB = b.id || "";
      return idA.localeCompare(idB);
    });

    dbCache = {
      roles: roles.length ? roles : INITIAL_ROLES,
      users: users.length ? users : INITIAL_USERS,
      leads: leads.length ? leads : INITIAL_LEADS,
      pipelines: pipelines.length ? pipelines : INITIAL_PIPELINES,
      customers: customers.length ? customers : INITIAL_CUSTOMERS,
      tasks: tasks.length ? tasks : INITIAL_TASKS,
      meetings: meetings.length ? meetings : INITIAL_MEETINGS,
      teamMembers: teamMembers.length ? teamMembers : INITIAL_TEAM_MEMBERS,
      integrations: integrations.length ? integrations : INITIAL_INTEGRATIONS,
      notifications: notifications.length ? notifications : INITIAL_NOTIFICATIONS,
      billingSubscriptions: billingSubscriptions.length ? billingSubscriptions : INITIAL_BILLING_SUBSCRIPTIONS,
      billingInvoices: billingInvoices.length ? billingInvoices : INITIAL_BILLING_INVOICES,
      reports: reports.length ? reports : INITIAL_REPORTS,
      activityLogs: activityLogs.length ? activityLogs : INITIAL_ACTIVITY_LOGS,
      aiChatLog: chatLogs.length ? chatLogs.map((c: any) => ({ sender: c.sender, text: c.text, timestamp: c.timestamp })) : [
        { sender: "ai", text: "Greetings! I am your predictive ClientFlow sales assistant. Choose any active lead profile or query me on pipeline metrics.", timestamp: "Just now" }
      ]
    };
    
    console.log("Successfully synchronized in-memory database with Firestore live cloud dataset.");
    saveLocalBackupDb();
  } catch (err) {
    console.error("Failed to sync from Firestore, keeping local/defaults cached:", err);
  }
}

async function seedFirestoreIfEmpty() {
  if (!firestoreDb) return;
  try {
    const leadsSnap = await getDocs(collection(firestoreDb, "leads"));
    if (leadsSnap.empty) {
      console.log("Firestore workspace dataset is empty. Seeding initial records to cloud database...");
      
      await Promise.all([
        ...INITIAL_ROLES.map(role => setDoc(doc(firestoreDb, "roles", String(role.id)), role)),
        ...INITIAL_USERS.map(user => setDoc(doc(firestoreDb, "users", user.id), user)),
        ...INITIAL_LEADS.map(lead => setDoc(doc(firestoreDb, "leads", lead.id), lead)),
        ...INITIAL_PIPELINES.map(pipe => setDoc(doc(firestoreDb, "pipelines", pipe.id), pipe)),
        ...INITIAL_CUSTOMERS.map(cust => setDoc(doc(firestoreDb, "customers", cust.id), cust)),
        ...INITIAL_TASKS.map(task => setDoc(doc(firestoreDb, "tasks", task.id), task)),
        ...INITIAL_MEETINGS.map(meet => setDoc(doc(firestoreDb, "meetings", meet.id), meet)),
        ...INITIAL_TEAM_MEMBERS.map(tm => setDoc(doc(firestoreDb, "teamMembers", tm.id), tm)),
        ...INITIAL_INTEGRATIONS.map(int => setDoc(doc(firestoreDb, "integrations", int.id), int)),
        ...INITIAL_NOTIFICATIONS.map(n => setDoc(doc(firestoreDb, "notifications", n.id), n)),
        ...INITIAL_BILLING_SUBSCRIPTIONS.map(sub => setDoc(doc(firestoreDb, "billingSubscriptions", sub.id), sub)),
        ...INITIAL_BILLING_INVOICES.map(inv => setDoc(doc(firestoreDb, "billingInvoices", inv.id), inv)),
        ...INITIAL_REPORTS.map(rep => setDoc(doc(firestoreDb, "reports", rep.id), rep)),
        ...INITIAL_ACTIVITY_LOGS.map(log => setDoc(doc(firestoreDb, "activityLogs", log.id), log)),
        setDoc(doc(firestoreDb, "chatLogs", "chat-0"), {
          id: "chat-0",
          sender: "ai",
          text: "Greetings! I am your predictive ClientFlow sales assistant. Choose any active lead profile or query me on pipeline metrics.",
          timestamp: "Just now"
        })
      ]);
      console.log("Firestore successfully seeded with default schemas.");
    }
  } catch (err) {
    console.error("Failed to seed initial datasets into Cloud Firestore:", err);
  }
}

// Lazy initialization of Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key) {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build"
          }
        }
      });
      console.log("Gemini Client successfully initialized on backend server.");
    } else {
      console.warn("process.env.GEMINI_API_KEY is not configured. Falling back to sophisticated AI simulation.");
    }
  }
  return aiClient;
}

// =============================================================
// III. EXPOSED SYSTEM CONTROLLERS (REST APIs Endpoints)
// =============================================================

// GET /api/crm - Retrieves active items (Soft deletion filtered at reads gateway)
app.get("/api/crm", (req, res) => {
  if (!dbCache) {
    dbCache = readLocalBackupDb();
  }

  // Pure abstraction view filter mapping (Omits objects marked isDeleted == true)
  const activeSnapshot = {
    ...dbCache,
    roles: dbCache.roles,
    users: dbCache.users ? dbCache.users.filter((u: any) => !u.isDeleted) : [],
    leads: dbCache.leads ? dbCache.leads.filter((l: any) => !l.isDeleted) : [],
    pipelines: dbCache.pipelines ? dbCache.pipelines.filter((p: any) => !p.isDeleted) : [],
    customers: dbCache.customers ? dbCache.customers.filter((c: any) => !c.isDeleted) : [],
    tasks: dbCache.tasks ? dbCache.tasks.filter((t: any) => !t.isDeleted) : [],
    meetings: dbCache.meetings ? dbCache.meetings.filter((m: any) => !m.isDeleted) : [],
    teamMembers: dbCache.teamMembers ? dbCache.teamMembers.filter((tm: any) => !tm.isDeleted) : [],
    integrations: dbCache.integrations,
    notifications: dbCache.notifications ? dbCache.notifications.filter((n: any) => !n.isDeleted) : [],
    billingSubscriptions: dbCache.billingSubscriptions ? dbCache.billingSubscriptions.filter((bs: any) => !bs.isDeleted) : [],
    billingInvoices: dbCache.billingInvoices ? dbCache.billingInvoices.filter((bi: any) => !bi.isDeleted) : [],
    reports: dbCache.reports ? dbCache.reports.filter((r: any) => !r.isDeleted) : [],
    activityLogs: dbCache.activityLogs ? dbCache.activityLogs.filter((al: any) => !al.isDeleted) : []
  };

  res.json(activeSnapshot);
});

// POST /api/leads - Create with timestamps and automatic transaction logs
app.post("/api/leads", checkPermission(["super_admin", "admin", "manager"]), async (req, res) => {
  const leadData = req.body;
  const newId = `LD-${Math.floor(Math.random() * 900) + 100}`;
  const now = new Date().toISOString();
  
  const newLead = {
    ...leadData,
    id: newId,
    notes: leadData.notes ? (Array.isArray(leadData.notes) ? leadData.notes : [leadData.notes]) : [],
    isDeleted: false,
    createdAt: now,
    updatedAt: now,
    lastContacted: "Never",
    timeline: [
      {
        id: `t-${Date.now()}`,
        type: "status_change",
        title: "Lead Registered",
        description: `Imported via Lead Entry form into status ${leadData.status}.`,
        date: now.split("T")[0],
        user: "System"
      }
    ]
  };

  dbCache.leads.unshift(newLead);

  // Link relational Pipeline Entity
  const newPipeline = {
    id: `PL-${Date.now()}`,
    leadId: newId,
    stage: leadData.status || "New",
    probability: leadData.status === "Won" ? 100 : (leadData.status === "Proposal" ? 75 : 30),
    expectedCloseDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    isDeleted: false,
    createdAt: now,
    updatedAt: now
  };
  dbCache.pipelines.unshift(newPipeline);

  saveLocalBackupDb();
  await saveToFirestore("leads", newId, newLead);
  await saveToFirestore("pipelines", newPipeline.id, newPipeline);

  // Generate audit trace
  await writeAuditLog("CREATE_LEAD", "Leads", newId, `Prospect lead '${newLead.name}' registered for company '${newLead.company}'.`);

  res.status(201).json(newLead);
});

// PUT /api/leads/:id - Mutate status / stats and save history
app.put("/api/leads/:id", checkPermission(["super_admin", "admin", "manager", "sales_agent"]), async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const now = new Date().toISOString();
  
  const index = dbCache.leads.findIndex((l: any) => l.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Lead not found" });
  }

  const oldLead = dbCache.leads[index];
  const newLead = { ...oldLead, ...updates, updatedAt: now };

  // Sync timeline on pipeline stage modifications
  if (updates.status && updates.status !== oldLead.status) {
    newLead.timeline.unshift({
      id: `t-${Date.now()}`,
      type: "status_change",
      title: `Pipeline Moved to ${updates.status}`,
      description: `Manually altered stage transitions from ${oldLead.status} to ${updates.status}.`,
      date: now.split("T")[0],
      user: "System"
    });

    // Mirror updates in Pipelines schema
    const pipeIndex = dbCache.pipelines.findIndex((p: any) => p.leadId === id);
    if (pipeIndex !== -1) {
      dbCache.pipelines[pipeIndex].stage = updates.status;
      dbCache.pipelines[pipeIndex].probability = updates.status === "Won" ? 100 : (updates.status === "Negotiating" ? 90 : 50);
      dbCache.pipelines[pipeIndex].updatedAt = now;
      await saveToFirestore("pipelines", dbCache.pipelines[pipeIndex].id, dbCache.pipelines[pipeIndex]);
    }
  }

  dbCache.leads[index] = newLead;
  saveLocalBackupDb();
  await saveToFirestore("leads", id, newLead);

  // Transaction logging
  await writeAuditLog("UPDATE_LEAD", "Leads", id, `Modified variables in Lead '${oldLead.name}' folder: ${Object.keys(updates).join(", ")}.`);

  res.json(newLead);
});

// DELETE /api/leads/:id - Clean Soft Deletes preserving relational audits
app.delete("/api/leads/:id", checkPermission(["super_admin", "admin", "manager"]), async (req, res) => {
  const { id } = req.params;
  const now = new Date().toISOString();

  const index = dbCache.leads.findIndex((l: any) => l.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Lead not found" });
  }

  // Soft delete Lead
  dbCache.leads[index].isDeleted = true;
  dbCache.leads[index].updatedAt = now;
  await saveToFirestore("leads", id, dbCache.leads[index]);

  // Soft delete associated Pipeline item
  const pipeIndex = dbCache.pipelines.findIndex((p: any) => p.leadId === id);
  if (pipeIndex !== -1) {
    dbCache.pipelines[pipeIndex].isDeleted = true;
    dbCache.pipelines[pipeIndex].updatedAt = now;
    await saveToFirestore("pipelines", dbCache.pipelines[pipeIndex].id, dbCache.pipelines[pipeIndex]);
  }

  saveLocalBackupDb();

  // Audit trace
  await writeAuditLog("SOFT_DELETE_LEAD", "Leads", id, `Relational soft deletion performed on lead record ID '${id}' (${dbCache.leads[index].name}).`);

  res.json({ success: true });
});

// POST /api/customers - Onboard from lead to active client
app.post("/api/customers", checkPermission(["super_admin", "admin", "manager"]), async (req, res) => {
  const customerData = req.body;
  const newId = `CS-${Math.floor(Math.random() * 90) + 800}`;
  const now = new Date().toISOString();

  const newCustomer = {
    ...customerData,
    id: newId,
    isDeleted: false,
    createdAt: now,
    updatedAt: now,
    purchaseHistory: [
      { id: `p-${Date.now()}`, amount: customerData.revenue, date: now.split("T")[0], item: "Initial CRM License Allocation" }
    ],
    timeline: [
      {
        id: `tc-${Date.now()}`,
        type: "status_change",
        title: "Loyalty Account Initialized",
        description: `Transitioned lead workspace into a standard ${customerData.plan} account user status.`,
        date: now.split("T")[0],
        user: "System"
      }
    ]
  };

  dbCache.customers.unshift(newCustomer);

  // Auto-generate Stripe details billing subscription entries
  const newSub = {
    id: `sub_${newId.toLowerCase()}_${Math.floor(Math.random() * 8000) + 1000}`,
    customerId: newId,
    planName: customerData.plan || "Growth",
    status: "active",
    amount: customerData.plan === "Enterprise" ? 12000.00 : 2000.00,
    billingCycle: "monthly",
    seatLimit: customerData.plan === "Enterprise" ? 150 : 20,
    seatsOccupied: 1,
    nextInvoiceDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    isDeleted: false,
    createdAt: now,
    updatedAt: now
  };
  dbCache.billingSubscriptions.unshift(newSub);

  const newInvoice = {
    id: `INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 900) + 100}`,
    customerId: newId,
    subscriptionId: newSub.id,
    amount: customerData.revenue || 495.00,
    status: "paid",
    invoiceDate: now.split("T")[0],
    isDeleted: false,
    createdAt: now,
    updatedAt: now
  };
  dbCache.billingInvoices.unshift(newInvoice);

  saveLocalBackupDb();
  await saveToFirestore("customers", newId, newCustomer);
  await saveToFirestore("billingSubscriptions", newSub.id, newSub);
  await saveToFirestore("billingInvoices", newInvoice.id, newInvoice);

  // Write transaction trace
  await writeAuditLog("CREATE_CUSTOMER", "Customers", newId, `Onboarded company '${newCustomer.company}' into primary customer directory.`);

  res.status(201).json(newCustomer);
});

// POST /api/tasks - Queue task with timestamps
app.post("/api/tasks", checkPermission(["super_admin", "admin", "manager", "sales_agent"]), async (req, res) => {
  const taskData = req.body;
  const newId = `TSK-${Math.floor(Math.random() * 90) + 220}`;
  const now = new Date().toISOString();

  const newTask = {
    ...taskData,
    id: newId,
    completed: false,
    isDeleted: false,
    createdAt: now,
    updatedAt: now
  };

  dbCache.tasks.unshift(newTask);
  saveLocalBackupDb();
  await saveToFirestore("tasks", newId, newTask);

  // Write audit trail
  await writeAuditLog("CREATE_TASK", "Tasks", newId, `Task checklist item '${newTask.title}' registered and assigned to ${newTask.assignedTo}.`);

  res.status(201).json(newTask);
});

// PUT /api/tasks/:id - Modify state or mark complete
app.put("/api/tasks/:id", checkPermission(["super_admin", "admin", "manager", "sales_agent"]), async (req, res) => {
  const { id } = req.params;
  const now = new Date().toISOString();
  
  const index = dbCache.tasks.findIndex((t: any) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  const oldCompleted = dbCache.tasks[index].completed;
  dbCache.tasks[index] = { ...dbCache.tasks[index], ...req.body, updatedAt: now };
  
  saveLocalBackupDb();
  await saveToFirestore("tasks", id, dbCache.tasks[index]);

  // If status resolved
  if (req.body.completed && !oldCompleted) {
    await writeAuditLog("COMPLETE_TASK", "Tasks", id, `Task checkpoint item labeled '${dbCache.tasks[index].title}' resolved by operator.`);
  } else {
    await writeAuditLog("UPDATE_TASK", "Tasks", id, `Modified fields in task assignment record: ${Object.keys(req.body).join(", ")}.`);
  }

  res.json(dbCache.tasks[index]);
});

// POST /api/meetings - Creates a calendar book
app.post("/api/meetings", checkPermission(["super_admin", "admin", "manager", "sales_agent"]), async (req, res) => {
  const meetingData = req.body;
  const newId = `MT-${Math.floor(Math.random() * 90) + 510}`;
  const now = new Date().toISOString();

  const newMeeting = { ...meetingData, id: newId, isDeleted: false, createdAt: now, updatedAt: now };
  dbCache.meetings.unshift(newMeeting);
  saveLocalBackupDb();
  await saveToFirestore("meetings", newId, newMeeting);

  // Write logging
  await writeAuditLog("CREATE_MEETING", "Meetings", newId, `Calendar session scheduled: '${meetingData.title}' on ${meetingData.date} via ${meetingData.platform}.`);

  res.status(201).json(newMeeting);
});

// POST /api/integrations/:id/toggle - Connect or decouple tools
app.post("/api/integrations/:id/toggle", checkPermission(["super_admin", "admin", "manager"]), async (req, res) => {
  const { id } = req.params;
  const index = dbCache.integrations.findIndex((i: any) => i.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Integration not found" });
  }

  const prevConnected = dbCache.integrations[index].connected;
  dbCache.integrations[index].connected = !dbCache.integrations[index].connected;
  
  saveLocalBackupDb();
  await saveToFirestore("integrations", id, dbCache.integrations[index]);

  const stateLabel = dbCache.integrations[index].connected ? "CONNECTED" : "DISCONNECTED";
  await writeAuditLog("TOGGLE_INTEGRATION", "Integrations", id, `External sync hub '${dbCache.integrations[index].name}' set to status ${stateLabel}.`);

  res.json(dbCache.integrations[index]);
});

// POST /api/notifications/read-all - Acknowledges all alerts
app.post("/api/notifications/read-all", async (req, res) => {
  dbCache.notifications = dbCache.notifications.map((n: any) => ({ ...n, read: true, updatedAt: new Date().toISOString() }));
  saveLocalBackupDb();
  if (firestoreDb) {
    try {
      await Promise.all(
        dbCache.notifications.map((n: any) => saveToFirestore("notifications", n.id, n))
      );
    } catch (e) {
      console.error("Batch notifications read-all sync failed:", e);
    }
  }
  res.json({ success: true });
});

// POST /api/notifications/:id/read - Clear single notification
app.post("/api/notifications/:id/read", async (req, res) => {
  const { id } = req.params;
  const now = new Date().toISOString();
  dbCache.notifications = dbCache.notifications.map((n: any) => n.id === id ? { ...n, read: true, updatedAt: now } : n);
  saveLocalBackupDb();
  const targetNotification = dbCache.notifications.find((n: any) => n.id === id);
  if (targetNotification) {
    await saveToFirestore("notifications", id, targetNotification);
  }
  res.json({ success: true });
});

// POST /api/notifications - Appends a custom notifications block
app.post("/api/notifications", async (req, res) => {
  const newId = `n-${Date.now()}`;
  const now = new Date().toISOString();
  const newN = {
    id: newId,
    ...req.body,
    timestamp: "Just now",
    read: false,
    isDeleted: false,
    createdAt: now,
    updatedAt: now
  };
  dbCache.notifications.unshift(newN);
  saveLocalBackupDb();
  await saveToFirestore("notifications", newId, newN);
  res.status(201).json(newN);
});

// POST /api/ai/chat - Real Gemini Assistant Integration with rich schema awareness
app.post("/api/ai/chat", async (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Missing message query parameter" });
  }

  // Gateway filters to isolate active items
  const activeLeads = dbCache.leads.filter((l: any) => !l.isDeleted);
  const activeCust = dbCache.customers.filter((c: any) => !c.isDeleted);
  const activeTasks = dbCache.tasks.filter((t: any) => !t.isDeleted);
  const activeMeets = dbCache.meetings.filter((m: any) => !m.isDeleted);
  const activePipelines = dbCache.pipelines ? dbCache.pipelines.filter((p: any) => !p.isDeleted) : [];
  const activeSubs = dbCache.billingSubscriptions ? dbCache.billingSubscriptions.filter((bs: any) => !bs.isDeleted) : [];
  const activeLogs = dbCache.activityLogs ? dbCache.activityLogs.filter((al: any) => !al.isDeleted) : [];

  const client = getGeminiClient();

  if (client) {
    try {
      console.log(`Querying real Gemini API (gemini-3.5-flash) for CRM chat: "${message}"`);
      const contextPrompt = `
You are the advanced built-in AI Sales & Predictive Analytics Assistant for "ClientFlow CRM".
Below is a live snapshot of the user's SaaS Relational db dataset (Schema conforms to production PostgreSQL specifications):

Active Leads opportunities list (leads table + pipelines table join):
${JSON.stringify(activeLeads.map((l: any) => {
  const pip = activePipelines.find((p: any) => p.leadId === l.id) || {};
  return { id: l.id, name: l.name, company: l.company, value: l.value, score: l.score, status: l.status, pipelineStage: pip.stage, probability: pip.probability, expectedClose: pip.expectedCloseDate };
}))}

Active Customers & Accounts (customers table + subscriptions joining):
${JSON.stringify(activeCust.map((c: any) => {
  const sub = activeSubs.find((s: any) => s.customerId === c.id) || {};
  return { id: c.id, name: c.name, company: c.company, plan: c.plan, revenue: c.revenue, status: c.status, healthScore: c.healthScore, billingCycle: sub.billingCycle, nextInvoice: sub.nextInvoiceDate };
}))}

Active Tasks list (tasks table):
${JSON.stringify(activeTasks.map((t: any) => ({ title: t.title, priority: t.priority, dueDate: t.dueDate, assignedTo: t.assignedTo, completed: t.completed, category: t.category })))}

Scheduled Meetings (meetings table):
${JSON.stringify(activeMeets.map((m: any) => ({ title: m.title, date: m.date, time: m.time, attendees: m.attendees, platform: m.platform })))}

Workspace Audit Logs (activity_logs table):
${JSON.stringify(activeLogs.slice(0, 10).map((al: any) => ({ date: al.createdAt, actor: al.actorName, action: al.action, details: al.details })))}

Instructions:
- Conclude from highly precise metrics. Mention actual accounts, values, deal stages, and timeline metrics when relevant.
- Advise on active operations: note which priority tasks need follow-up, which customer has low health, and highlight key pipeline targets.
- Ensure your reply is under 3 scannable paragraphs with professional, corporate-level, clear Markdown typography. Avoid raw JSON dumps.
- Speak as a friendly, expert product strategist.

User query: "${message}"
`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contextPrompt
      });

      const replyText = response.text || "I apologize, I processed the workspace context but could not compile a detailed textual summary. Try adjusting your request.";
      
      const userMsgId = `chat-${Date.now()}-user`;
      const aiMsgId = `chat-${Date.now()}-ai`;
      const userMsg = { sender: "user", text: message, timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
      const aiMsg = { sender: "ai", text: replyText, timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };

      dbCache.aiChatLog.push(userMsg, aiMsg);
      saveLocalBackupDb();
      await saveToFirestore("chatLogs", userMsgId, { id: userMsgId, ...userMsg });
      await saveToFirestore("chatLogs", aiMsgId, { id: aiMsgId, ...aiMsg });

      return res.json({ reply: replyText });
    } catch (err: any) {
      console.error("Gemini API request failed:", err);
      return res.status(502).json({ error: "Gemini server-side API error", details: err.message });
    }
  }

  // Sophisticated simulation engine if API key is not present
  console.log("No GEMINI_API_KEY detected. Utilizing sophisticated matching engine fallback.");
  let replyText = "";
  const lowercaseText = message.toLowerCase();
  
  if (lowercaseText.includes("lead") || lowercaseText.includes("highest")) {
    const topLead = [...activeLeads].sort((a,b) => b.score - a.score)[0];
    replyText = `**[SIMULATED ASSISTANT]** (Provide a *GEMINI_API_KEY* in Settings > Secrets to unlock full AI capabilities!)\n\nReviewing production leads... The highest scoring opportunity is **${topLead.name}** with **${topLead.company}** (Predictive AI Score: **${topLead.score}/100**, Contract Value: **$${topLead.value.toLocaleString()}**). They are in the **${topLead.status}** stage, and the relational pipeline tracking indicates a **75%** close probability.`;
  } else if (lowercaseText.includes("pipeline") || lowercaseText.includes("revenue") || lowercaseText.includes("forecast") || lowercaseText.includes("billing")) {
    const totalRaw = activeLeads.reduce((acc: number, curr: any) => acc + curr.value, 0);
    const activeSubscCount = activeSubs.filter((s:any) => s.status === "active").length;
    replyText = `**[SIMULATED ASSISTANT]** (Provide a *GEMINI_API_KEY* in Settings > Secrets to unlock full AI capabilities!)\n\nAudit summary shows **${activeLeads.length} active opportunities** amounting to **$${totalRaw.toLocaleString()}** in potential revenues. Subscription billing tracks **${activeSubscCount} active contracts** on Stripe pipelines. Core seat expansions are operating healthy.`;
  } else if (lowercaseText.includes("task") || lowercaseText.includes("todo") || lowercaseText.includes("action")) {
    const pending = activeTasks.filter((t: any) => !t.completed);
    replyText = `**[SIMULATED ASSISTANT]** (Provide a *GEMINI_API_KEY* in Settings > Secrets to unlock full AI capabilities!)\n\nPending actions ledger lists **${pending.length} unresolved tasks**. Strategic follow-ups to prioritize include: *"Draft custom contract SLA for Wayne Enterprises"*, assigned to executive Jane Foster.`;
  } else if (lowercaseText.includes("log") || lowercaseText.includes("audit") || lowercaseText.includes("history")) {
    const logsBrief = activeLogs.slice(0, 3).map((l:any) => `* **${l.actorName}** performed **${l.action}** on ${l.entityType}: ${l.details}`).join("\n");
    replyText = `**[SIMULATED ASSISTANT]** (Provide a *GEMINI_API_KEY* in Settings > Secrets to unlock full AI capabilities!)\n\nRelational Audit Logs (latest activity_logs entries):\n\n${logsBrief}`;
  } else {
    replyText = `**[SIMULATED ASSISTANT]** (Provide a *GEMINI_API_KEY* in Settings > Secrets to unlock full AI capabilities!)\n\nUnderstood. I am online and tracking your redesigned database. I suggest checking our new **Executive Reporting logs**, **Stripe Subscription Billing parameters**, and **Relational Activity Logs** tracking grids.`;
  }

  const userMsgIdFallback = `chat-${Date.now()}-user`;
  const aiMsgIdFallback = `chat-${Date.now()}-ai`;
  const userMsgFallback = { sender: "user", text: message, timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
  const aiMsgFallback = { sender: "ai", text: replyText, timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };

  dbCache.aiChatLog.push(userMsgFallback, aiMsgFallback);
  saveLocalBackupDb();
  await saveToFirestore("chatLogs", userMsgIdFallback, { id: userMsgIdFallback, ...userMsgFallback });
  await saveToFirestore("chatLogs", aiMsgIdFallback, { id: aiMsgIdFallback, ...aiMsgFallback });

  res.json({ reply: replyText });
});

// POST /api/ai/score-lead - Predictive Score evaluation
app.post("/api/ai/score-lead", checkPermission(["super_admin", "admin", "manager", "sales_agent"]), async (req, res) => {
  const { leadId } = req.body;
  if (!leadId) {
    return res.status(400).json({ error: "Missing leadId parameter" });
  }

  const index = dbCache.leads.findIndex((l: any) => l.id === leadId);
  if (index === -1) {
    return res.status(404).json({ error: "Lead target not found" });
  }

  const lead = dbCache.leads[index];
  const client = getGeminiClient();
  const now = new Date().toISOString();

  if (client) {
    try {
      console.log(`Computing smart lead scoring via Gemini 3.5 for lead ID: ${leadId}`);
      const evaluationPrompt = `
You are the elite predictive scoring engine for "ClientFlow CRM".
Evaluate the probability (0 to 100) that this business lead will convert into a closed-won client.

Analyze these lead specifications:
- Name: ${lead.name}
- Company: ${lead.company}
- Estimated Contract Value: $${lead.value.toLocaleString()}
- Acquisition Source: ${lead.source}
- Representative Assigned: ${lead.assignedTo}
- Background notes: ${JSON.stringify(lead.notes)}
- Historic activity timeline: ${JSON.stringify(lead.timeline.map((t: any) => ({ title: t.title, desc: t.description })))}

Format your response EXACTLY as a JSON object with these keys:
{
  "score": number, // an integer from 0 to 100
  "analysis": "string" // exactly a 1-2 sentence executive explanation of the score
}

Ensure the response is valid raw JSON, without markdown formatting blocks around it. Do not include \`\`\`json tags. Keep it ultra-clean.
`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: evaluationPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.INTEGER },
              analysis: { type: Type.STRING }
            },
            required: ["score", "analysis"]
          }
        }
      });

      const responseText = response.text || "";
      console.log("Raw lead scoring response from Gemini:", responseText);
      const output = JSON.parse(responseText);

      // Mutate lead
      lead.score = Number(output.score || 50);
      lead.updatedAt = now;
      lead.timeline.unshift({
        id: `t-${Date.now()}`,
        type: "score_update",
        title: "AI Scoring Model Calculated",
        description: output.analysis || "Successfully updated predictive pipeline values.",
        date: now.split("T")[0],
        user: "AI Analytics Engine"
      });

      dbCache.leads[index] = lead;

      // Update associated Pipeline probability
      const pipeIndex = dbCache.pipelines.findIndex((p: any) => p.leadId === leadId);
      if (pipeIndex !== -1) {
        dbCache.pipelines[pipeIndex].probability = lead.score;
        dbCache.pipelines[pipeIndex].updatedAt = now;
        await saveToFirestore("pipelines", dbCache.pipelines[pipeIndex].id, dbCache.pipelines[pipeIndex]);
      }

      saveLocalBackupDb();
      await saveToFirestore("leads", leadId, lead);

      // Logger
      await writeAuditLog("UPDATE_SCORE", "Leads", leadId, `AI Lead Scoring engine upgraded score to ${lead.score}/100. Analysis: ${output.analysis}`);

      return res.json({ score: lead.score, analysis: output.analysis });
    } catch (err: any) {
      console.error("Gemini smart lead scoring failed:", err);
    }
  }

  // Fallback simulation
  console.log("No GEMINI_API_KEY configured for lead scoring. Triggering mock calculation.");
  const delta = Math.floor(Math.random() * 12) + 4;
  const targetScore = Math.min(100, lead.score + delta);
  const mockupAnalysis = `Mock pipeline assessment upgraded conversion propensity to ${targetScore} probability.`;

  lead.score = targetScore;
  lead.updatedAt = now;
  lead.timeline.unshift({
    id: `t-${Date.now()}`,
    type: "score_update",
    title: "AI Simulated Assessment Complete",
    description: `Analyzed customer traffic triggers and adjusted probability to ${targetScore}% (+${delta}% boost).`,
    date: now.split("T")[0],
    user: "AI Analytics Engine (Simulated)"
  });

  dbCache.leads[index] = lead;

  // Update associated Pipeline probability
  const pipeIndex = dbCache.pipelines.findIndex((p: any) => p.leadId === leadId);
  if (pipeIndex !== -1) {
    dbCache.pipelines[pipeIndex].probability = lead.score;
    dbCache.pipelines[pipeIndex].updatedAt = now;
    await saveToFirestore("pipelines", dbCache.pipelines[pipeIndex].id, dbCache.pipelines[pipeIndex]);
  }

  saveLocalBackupDb();
  await saveToFirestore("leads", leadId, lead);

  // Logger
  await writeAuditLog("UPDATE_SCORE", "Leads", leadId, `Mock predictive analytics engine set lead score to ${targetScore}/100. (+${delta}% change)`);

  res.json({ score: targetScore, analysis: mockupAnalysis, simulated: true });
});

// =============================================================
// IV. BOOTSTRAP SYSTEM INITS
// =============================================================

async function bootstrap() {
  try {
    const configPath = path.join(process.cwd(), "firebase-applet-config.json");
    if (fs.existsSync(configPath)) {
      console.log("Found firebase-applet-config.json, initializing live Cloud Firestore connection...");
      const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      const firebaseApp = initializeApp(config);
      firestoreDb = getFirestore(firebaseApp, config.firestoreDatabaseId || "(default)");
      console.log("Firestore client successfully connected on Node backend!");
      
      await seedFirestoreIfEmpty();
      await syncWithFirestore();
    } else {
      console.warn("firebase-applet-config.json not detected. Firestore is running in offline simulation mode.");
    }
  } catch (err) {
    console.error("Failed to bootstrap live Firestore database:", err);
  }

  if (!dbCache) {
    console.log("No dynamic Firestore state loaded. Falling back to crm_db.json file records.");
    dbCache = readLocalBackupDb();
  }

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend server successfully running on http://0.0.0.0:${PORT}`);
  });
}

bootstrap().catch(err => {
  console.error("Critical server boot error:", err);
});
