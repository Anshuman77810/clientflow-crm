-- Migration Name: 0001_initial_schema
-- Created At: 2026-06-17
-- Description: Core relational structure setups and standard system seed dataset imports.

-- 1. SEED DEFAULT ACL ROLES
INSERT INTO roles (id, name, description, permissions) VALUES
(1, 'admin', 'Root workspace control. High security access to corporate financials, audits trails, and seat subscriptions settings.', '{"all": true}'::jsonb),
(2, 'sales_manager', 'Pipeline management. Allowed to assign tasks, mutate pipeline stages, and request deals performance CSV structures.', '{"pipeline": true, "leads": true, "tasks_admin": true}'::jsonb),
(3, 'sales_rep', 'Direct execution. Restricted permissions; can only alter assigned leads records and validate scheduled calendars.', '{"pipeline_rep": true, "leads_rep": true}'::jsonb),
(4, 'marketing', 'Growth tracking. Access to customer logs, analytical dashboards, and lead scoring configurations.', '{"analytics": true, "leads_read": true}'::jsonb),
(5, 'support', 'Loyalty tracking. Complete view of customer onboarding flags, segments metrics, and health scores.', '{"customers_read": true, "tasks": true}'::jsonb)
ON CONFLICT (id) DO NOTHING;

-- Reset serialize increment if serial sequences are used
SELECT setval('roles_id_seq', (SELECT MAX(id) FROM roles));

-- 2. SEED WORKFORCE USERS (TEAM DIRECTORY MEMBERS)
INSERT INTO users (id, name, email, role_id, department, status, avatar) VALUES
('TM-01', 'Jane Foster', 'jane.foster@clientflow.com', 1, 'Executive', 'Online', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'),
('TM-02', 'Alexander Pierce', 'alex.pierce@clientflow.com', 3, 'Sales', 'In Meeting', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150'),
('TM-03', 'Marcus Vance', 'marcus.vance@clientflow.com', 5, 'Support', 'Online', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150'),
('TM-04', 'Gwen Stacy', 'gwen.stacy@clientflow.com', 4, 'Marketing', 'Offline', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150')
ON CONFLICT (id) DO NOTHING;

-- 3. SEED CURRENT LEADS (ACTIVE CONVERSION PIPELINES)
INSERT INTO leads (id, name, email, phone, company, value, status, score, assigned_to, source, notes, last_contacted_at, created_at) VALUES
('LD-101', 'Sarah Connor', 'sarah.c@cyberdyne.com', '+1 (555) 019-2831', 'Cyberdyne Systems', 85000.00, 'Proposal', 92, 'TM-02', 'Inbound Demo Request', ARRAY['Extremely interested in automate lead pipeline integrations.', 'Budget confirmed for up to 100 enterprise licenses.'], '2026-06-14', '2026-06-10'),
('LD-102', 'Bruce Wayne', 'bruce@wayneent.com', '+1 (555) 124-9988', 'Wayne Enterprises', 240000.00, 'Negotiating', 98, 'TM-01', 'Executive Referral', ARRAY['Requires maximum end-to-end data security audit documentation.', 'Integration with advanced physical secure keys specified.'], '2026-06-16', '2026-06-08'),
('LD-103', 'Tony Stark', 'tony@starkindustries.com', '+1 (999) 468-6669', 'Stark Industries', 500000.00, 'Qualified', 95, 'TM-02', 'API Signup', ARRAY['Testing SDK limits extensively. Asked about webhook response bounds.', 'Demanded robust real-time automation builders.'], '2026-06-15', '2026-06-12'),
('LD-104', 'Selina Kyle', 'selina@gothamcats.org', '+1 (555) 777-1234', 'Siren Logistics', 45000.00, 'Contacted', 64, 'TM-03', 'LinkedIn Outbound', ARRAY['Showed moderate interest in track-and-trace analytics modules.'], '2026-06-14', '2026-06-11'),
('LD-105', 'Peter Parker', 'peter@dailybugle.com', '+1 (555) 234-5678', 'Daily Bugle', 12000.00, 'New', 41, 'TM-03', 'Webinar Attendee', ARRAY['Inquired about entry level individual pricing guides.'], NULL, '2026-06-16'),
('LD-106', 'Reed Richards', 'reed@baxterlab.space', '+1 (555) 444-0100', 'Baxter Lab Corp', 180000.00, 'Proposal', 87, 'TM-01', 'Google Search Ads', ARRAY['Requires massive multidimensional space computations visualizations.'], '2026-06-13', '2026-06-05')
ON CONFLICT (id) DO NOTHING;

-- 4. SEED PIPELINE EXPECTED CLOSING DATES
INSERT INTO pipelines (id, lead_id, stage, probability, expected_close_date) VALUES
('PL-101', 'LD-101', 'Proposal', 75, '2026-07-30'),
('PL-102', 'LD-102', 'Negotiating', 95, '2026-06-30'),
('PL-103', 'LD-103', 'Qualified', 40, '2026-09-15'),
('PL-104', 'LD-104', 'Contacted', 35, '2026-08-01'),
('PL-105', 'LD-105', 'Discovery', 10, '2026-10-10'),
('PL-106', 'LD-106', 'Proposal', 80, '2026-07-15')
ON CONFLICT (id) DO NOTHING;

-- 5. SEED ONBOARDED ACTIVE SaaS CUSTOMERS
INSERT INTO customers (id, name, email, company, plan, revenue, status, health_score, segments, last_active_at) VALUES
('CS-801', 'Oliver Queen', 'oliver@queenconsolidated.com', 'Queen Consolidated', 'Enterprise', 144000.00, 'Active', 88, ARRAY['Enterprise', 'B2B', 'Strategic Growth'], '2026-06-16'),
('CS-802', 'Clark Kent', 'clark@dailyplanet.co', 'Daily Planet', 'Scale', 72000.00, 'Onboarding', 92, ARRAY['Media', 'Mid-Market'], '2026-06-15'),
('CS-803', 'Barry Allen', 'barry@starlearning.edu', 'STAR Labs Inc', 'Growth', 24000.00, 'Active', 78, ARRAY['Education', 'SME'], '2026-06-14'),
('CS-804', 'Wanda Maximoff', 'wanda@westviewsolutions.io', 'Westview Solutions', 'Growth', 18000.00, 'Churned', 32, ARRAY['SME', 'At-Risk Recovery'], '2026-06-02')
ON CONFLICT (id) DO NOTHING;

-- 6. SEED SUBSCRIPTIONS TRACKING
INSERT INTO billing_subscriptions (id, customer_id, plan_name, status, amount, billing_cycle, seat_limit, seats_occupied, next_invoice_date) VALUES
('sub_queen_99', 'CS-801', 'Enterprise', 'active', 12000.00, 'monthly', 150, 42, '2026-07-01'),
('sub_planet_88', 'CS-802', 'Scale', 'active', 6000.00, 'monthly', 50, 15, '2026-07-01'),
('sub_star_77', 'CS-803', 'Growth', 'active', 2000.00, 'monthly', 20, 8, '2026-07-01'),
('sub_wanda_66', 'CS-804', 'Growth', 'canceled', 1500.00, 'annual', 10, 2, '2026-06-01')
ON CONFLICT (id) DO NOTHING;

-- 7. SEED CORPORATE INVOICES
INSERT INTO billing_invoices (id, customer_id, subscription_id, amount, status, invoice_date) VALUES
('INV-2026-004', 'CS-801', 'sub_queen_99', 495.00, 'paid', '2026-06-01'),
('INV-2026-003', 'CS-801', 'sub_queen_99', 495.00, 'paid', '2026-05-01'),
('INV-2026-002', 'CS-802', 'sub_planet_88', 250.00, 'paid', '2026-06-01'),
('INV-2026-001', 'CS-803', 'sub_star_77', 150.00, 'paid', '2026-06-01')
ON CONFLICT (id) DO NOTHING;

-- 8. SEED STANDARD MEETINGS
INSERT INTO meetings (id, title, meeting_date, meeting_time, duration, attendees, notes, platform) VALUES
('MT-501', 'Cyberdyne Systems Demo & Pitch', '2026-06-18', '10:00 AM', '45 mins', ARRAY['Sarah Connor', 'Alexander Pierce', 'Dr. Miles Dyson'], 'Walkthrough of advanced workspace automations.', 'Google Meet'),
('MT-502', 'Wayne Ent Security Audit alignment', '2026-06-19', '02:00 PM', '60 mins', ARRAY['Bruce Wayne', 'Jane Foster', 'Lucius Fox'], 'Covering single server isolation parameters.', 'Zoom'),
('MT-503', 'Stark Labs Integration Review', '2026-06-20', '11:30 AM', '30 mins', ARRAY['Tony Stark', 'Pepper Potts', 'Alexander Pierce'], 'Debugging direct Webhook synchronization speeds.', 'Slack Call'),
('MT-504', 'Team Sync & Pipeline Velocity Review', '2026-06-18', '09:00 AM', '30 mins', ARRAY['Jane Foster', 'Alexander Pierce', 'Marcus Vance'], 'Reviewing progress toward enterprise targets.', 'In Person')
ON CONFLICT (id) DO NOTHING;

-- 9. SEED PLANNER TASKS
INSERT INTO tasks (id, title, priority, due_date, assigned_to, completed, category) VALUES
('TSK-201', 'Draft custom contract SLA for Wayne Enterprises', 'High', '2026-06-19', 'TM-01', FALSE, 'Review'),
('TSK-202', 'Schedule follow-up call with Cyberdyne systems', 'High', '2026-06-18', 'TM-02', FALSE, 'Follow-up'),
('TSK-203', 'Update sales pipelines leaderboard metrics', 'Medium', '2026-06-20', 'TM-03', FALSE, 'Sales'),
('TSK-204', 'Prepare presentation deck for Q3 board review', 'High', '2026-06-22', 'TM-01', FALSE, 'Review'),
('TSK-205', 'Review incoming customer tickets with high escalation', 'Medium', '2026-06-18', 'TM-03', TRUE, 'Support'),
('TSK-206', 'Optimize marketing Google Search ad target queries', 'Low', '2026-06-25', 'TM-02', FALSE, 'Marketing')
ON CONFLICT (id) DO NOTHING;

-- 10. SEED NOTIFICATIONS list
INSERT INTO notifications (id, title, description, type, read) VALUES
('n-1', 'High-Value Lead Boosted', 'AI scoring model promoted Wayne Enterprises to 98/100.', 'lead', FALSE),
('n-2', 'Contract Review Due', 'Draft custom SLA contract before Wayne Ent alignments tomorrow.', 'task', FALSE),
('n-3', 'Meeting Scheduled', 'Oliver Queen confirmed quarterly business review meeting.', 'meeting', TRUE),
('n-4', 'Monthly Revenue Peak reached', 'Workspace reached $216,000 threshold (+18% YoY growth).', 'revenue', TRUE)
ON CONFLICT (id) DO NOTHING;

-- 11. SEED DEFAULT SYSTEM RUN REPORTS
INSERT INTO reports (id, name, description, category, file_type, created_by) VALUES
('RP-01', 'Pipeline Deals Ledger', 'SLA weights and lead scoring list', 'Deals Ledger', 'XLSX', 'TM-01'),
('RP-02', 'Team Productivity KPI', 'Cycle velocities and tasks execution metrics', 'KPI Matrix', 'PDF', 'TM-01'),
('RP-03', 'Stripe Accounting Reconciliation', 'Seat expansions transaction records', 'Billing Integration', 'CSV', 'TM-01')
ON CONFLICT (id) DO NOTHING;

-- 12. SEED SOME SYSTEM AUDIT TRAILS
INSERT INTO activity_logs (id, actor_id, actor_name, action, entity_type, entity_id, details) VALUES
('LOG-001', 'TM-01', 'Jane Foster', 'CREATE_LEAD', 'Leads', 'LD-102', 'Lead Bruce Wayne created under high priority status.'),
('LOG-002', 'TM-02', 'Alexander Pierce', 'UPDATE_SCORE', 'Leads', 'LD-101', 'Assigned AI Lead rating boosted to 92 based on pricing page signals.'),
('LOG-003', 'TM-03', 'Marcus Vance', 'COMPLETE_TASK', 'Tasks', 'TSK-205', 'Escalated ticket items successfully resolved and annotated.');
