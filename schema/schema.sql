-- Production-Ready SaaS CRM Database Schema
-- Target database systems: PostgreSQL 14+
-- Considers SaaS tenancy, soft-delete mechanisms, auditable activity trails, index optimizations, and strict foreign keys relationships.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- 1. UTILITY FUNCTIONS & TRIGGER ASSIGNMENTS
-- ==========================================

-- Standard function to automatically handle updating triggers for 'updated_at' columns
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CLOCK_TIMESTAMP();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ==========================================
-- 2. CORE ENTITIES & RELATIONAL WORKSPACES
-- ==========================================

-- 2a. ROLES & ACCESS CONTROL LEVELS
CREATE TABLE IF NOT EXISTS roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,       -- 'admin', 'sales_manager', 'sales_rep', 'marketing', 'support'
    description TEXT,
    permissions JSONB NOT NULL DEFAULT '{}'::jsonb, -- Fine grained system ACL flags
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2b. SYSTEM USERS (ORGANIZATION STAFF)
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(100) PRIMARY KEY,           -- Matches auth profile identifiers e.g. 'TM-01' or Firebase uid
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    role_id INT NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
    department VARCHAR(50) NOT NULL,        -- 'Sales', 'Marketing', 'Support', 'Executive'
    status VARCHAR(30) NOT NULL DEFAULT 'Offline', -- 'Online', 'Offline', 'In Meeting'
    avatar TEXT,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2c. PIPELINE PROSPECTS (LEADS STATUS LOGS)
CREATE TABLE IF NOT EXISTS leads (
    id VARCHAR(100) PRIMARY KEY,           -- Schema matching e.g. 'LD-101'
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150),
    phone VARCHAR(50),
    company VARCHAR(100) NOT NULL,
    value NUMERIC(15, 2) NOT NULL DEFAULT 0.00,
    status VARCHAR(50) NOT NULL DEFAULT 'New', -- 'New', 'Contacted', 'Qualified', 'Proposal', 'Negotiating', 'Won', 'Lost' or Custom State
    score INT NOT NULL DEFAULT 50 CHECK (score >= 0 AND score <= 100), -- AI Predictive rating
    assigned_to VARCHAR(100) REFERENCES users(id) ON DELETE SET NULL,
    source VARCHAR(100) NOT NULL,           -- 'Inbound Demo Request', 'LinkedIn Outbound', etc
    notes TEXT[] DEFAULT '{}',              -- Appendable arrays of text entries
    last_contacted_at TIMESTAMP WITH TIME ZONE,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2d. SAAS DEAL PIPELINES (STAGES HISTORY & PROBABILITY FORECASTS)
CREATE TABLE IF NOT EXISTS pipelines (
    id VARCHAR(100) PRIMARY KEY DEFAULT 'PL-' || uuid_generate_v4(),
    lead_id VARCHAR(100) NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
    stage VARCHAR(50) NOT NULL,              -- 'Discovery', 'Qualified', 'Proposal', 'Contract', 'Closed-Won', 'Closed-Lost'
    probability INT NOT NULL DEFAULT 50 CHECK (probability >= 0 AND probability <= 100),
    expected_close_date DATE,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2e. ONBOARDED CONTRACT CUSTOMERS
CREATE TABLE IF NOT EXISTS customers (
    id VARCHAR(100) PRIMARY KEY,           -- Matches identifier format e.g. 'CS-801'
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    company VARCHAR(100) NOT NULL UNIQUE,
    plan VARCHAR(50) NOT NULL,              -- 'Growth', 'Enterprise', 'Scale'
    revenue NUMERIC(15, 2) NOT NULL DEFAULT 0.00,
    status VARCHAR(50) NOT NULL DEFAULT 'Onboarding', -- 'Active', 'Churned', 'Onboarding'
    health_score INT NOT NULL DEFAULT 80 CHECK (health_score >= 0 AND health_score <= 100),
    segments TEXT[] DEFAULT '{}',           -- e.g. ARRAY['Enterprise', 'FinTech']
    last_active_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2f. TEAM MEMBER ACTIONS & CALENDAR MEETINGS
CREATE TABLE IF NOT EXISTS meetings (
    id VARCHAR(100) PRIMARY KEY,           -- e.g. 'MT-501'
    title VARCHAR(200) NOT NULL,
    meeting_date DATE NOT NULL,
    meeting_time VARCHAR(20) NOT NULL,      -- '10:00 AM'
    duration VARCHAR(50) NOT NULL,          -- '45 mins'
    attendees TEXT[] NOT NULL DEFAULT '{}', -- List of participant names/emails
    notes TEXT,
    platform VARCHAR(50) DEFAULT 'Google Meet', -- 'Google Meet', 'Zoom', 'Slack Call', etc.
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2g. TASKS PLANNER & COMPLIANCE DEADLINES
CREATE TABLE IF NOT EXISTS tasks (
    id VARCHAR(100) PRIMARY KEY,           -- e.g. 'TSK-201'
    title VARCHAR(200) NOT NULL,
    priority VARCHAR(20) NOT NULL DEFAULT 'Medium', -- 'Low', 'Medium', 'High'
    due_date DATE NOT NULL,
    assigned_to VARCHAR(100) REFERENCES users(id) ON DELETE SET NULL,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    category VARCHAR(50) NOT NULL,          -- 'Sales', 'Follow-up', 'Review', 'Marketing', 'Support'
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2h. SAAS BILLING ACTIONS & SUBSCRIPTION METRICS
CREATE TABLE IF NOT EXISTS billing_subscriptions (
    id VARCHAR(100) PRIMARY KEY,           -- e.g. Stripe subscription ID 'sub_1234'
    customer_id VARCHAR(100) NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
    plan_name VARCHAR(50) NOT NULL,         -- 'Growth', 'Enterprise', 'Scale'
    status VARCHAR(50) NOT NULL,            -- 'active', 'paused', 'canceled', 'unpaid'
    amount NUMERIC(12, 2) NOT NULL,
    billing_cycle VARCHAR(20) NOT NULL,     -- 'monthly', 'annual'
    seat_limit INT NOT NULL DEFAULT 5,
    seats_occupied INT NOT NULL DEFAULT 1,
    next_invoice_date DATE,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2i. CORPORATE Stripe TRANSACTION INVOICES
CREATE TABLE IF NOT EXISTS billing_invoices (
    id VARCHAR(100) PRIMARY KEY,           -- e.g. 'INV-2026-004'
    customer_id VARCHAR(100) NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
    subscription_id VARCHAR(100) REFERENCES billing_subscriptions(id) ON DELETE SET NULL,
    amount NUMERIC(12, 2) NOT NULL,
    status VARCHAR(30) NOT NULL,            -- 'paid', 'open', 'void', 'uncollectible'
    invoice_date DATE NOT NULL,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2j. EXECUTIVE CORPORATE REPORT METADATA
CREATE TABLE IF NOT EXISTS reports (
    id VARCHAR(100) PRIMARY KEY DEFAULT 'RP-' || uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,          -- 'Deals Ledger', 'KPI Matrix', 'Billing Integration'
    file_type VARCHAR(10) NOT NULL,         -- 'PDF', 'XLSX', 'CSV'
    last_run_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_by VARCHAR(100) REFERENCES users(id) ON DELETE SET NULL,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2k. PIPELINE BENCHMARKS & TEAM NOTIFICATIONS
CREATE TABLE IF NOT EXISTS notifications (
    id VARCHAR(100) PRIMARY KEY,           -- e.g., 'n-1'
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    type VARCHAR(30) NOT NULL,              -- 'lead', 'task', 'meeting', 'revenue'
    read BOOLEAN NOT NULL DEFAULT FALSE,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2l. AUDIT trails & SECURITY LOGS (MUTATION TRACKER)
CREATE TABLE IF NOT EXISTS activity_logs (
    id VARCHAR(100) PRIMARY KEY DEFAULT 'LOG-' || uuid_generate_v4(),
    actor_id VARCHAR(100) REFERENCES users(id) ON DELETE SET NULL,
    actor_name VARCHAR(100) NOT NULL,       -- Flat tracking in case of deletion
    action VARCHAR(100) NOT NULL,           -- 'CREATE_LEAD', 'UPDATE_STATUS', 'ASSIGN_TASK', 'PROCESS_BILLING'
    entity_type VARCHAR(50) NOT NULL,       -- 'Leads', 'Customers', 'Tasks', 'Billing'
    entity_id VARCHAR(100) NOT NULL,        -- Target record ID
    details TEXT NOT NULL,                  -- Human-readable trace: "Altered Wayne status to Proposal"
    ip_address VARCHAR(45),
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);


-- ==========================================
-- 3. INDEX OPTIMIZATIONS FOR HIGH-SPEED QUERIES
-- ==========================================

-- Standard single table filter indexes
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email) WHERE is_deleted = FALSE;
CREATE INDEX IF NOT EXISTS idx_leads_assigned_status ON leads (assigned_to, status) WHERE is_deleted = FALSE;
CREATE INDEX IF NOT EXISTS idx_leads_score ON leads (score DESC) WHERE is_deleted = FALSE;
CREATE INDEX IF NOT EXISTS idx_customers_status_health ON customers (status, health_score) WHERE is_deleted = FALSE;
CREATE INDEX IF NOT EXISTS idx_tasks_assigned_due ON tasks (assigned_to, due_date) WHERE is_deleted = FALSE;
CREATE INDEX IF NOT EXISTS idx_pipelines_lead_stage ON pipelines (lead_id, stage) WHERE is_deleted = FALSE;
CREATE INDEX IF NOT EXISTS idx_subscriptions_customer ON billing_subscriptions (customer_id, status) WHERE is_deleted = FALSE;
CREATE INDEX IF NOT EXISTS idx_invoices_customer ON billing_invoices (customer_id) WHERE is_deleted = FALSE;
CREATE INDEX IF NOT EXISTS idx_activity_logs_entity ON activity_logs (entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_notifications_unread ON notifications (read) WHERE is_deleted = FALSE;


-- ==========================================
-- 4. SOFT-DELETE FILTERING VIEWS (ABSTRACTED READS)
-- ==========================================

CREATE OR REPLACE VIEW active_users AS
    SELECT * FROM users WHERE is_deleted = FALSE;

CREATE OR REPLACE VIEW active_leads AS
    SELECT * FROM leads WHERE is_deleted = FALSE;

CREATE OR REPLACE VIEW active_pipelines AS
    SELECT * FROM pipelines WHERE is_deleted = FALSE;

CREATE OR REPLACE VIEW active_customers AS
    SELECT * FROM customers WHERE is_deleted = FALSE;

CREATE OR REPLACE VIEW active_meetings AS
    SELECT * FROM meetings WHERE is_deleted = FALSE;

CREATE OR REPLACE VIEW active_tasks AS
    SELECT * FROM tasks WHERE is_deleted = FALSE;

CREATE OR REPLACE VIEW active_billing_subscriptions AS
    SELECT * FROM billing_subscriptions WHERE is_deleted = FALSE;


-- ==========================================
-- 5. TIMESTAMPS SYNC TRIGGER DEFINITIONS
-- ==========================================

CREATE TRIGGER trg_roles_updated_at BEFORE UPDATE ON roles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_leads_updated_at BEFORE UPDATE ON leads FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_pipelines_updated_at BEFORE UPDATE ON pipelines FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_customers_updated_at BEFORE UPDATE ON customers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_meetings_updated_at BEFORE UPDATE ON meetings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_tasks_updated_at BEFORE UPDATE ON tasks FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_subscriptions_updated_at BEFORE UPDATE ON billing_subscriptions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_invoices_updated_at BEFORE UPDATE ON billing_invoices FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_reports_updated_at BEFORE UPDATE ON reports FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_notifications_updated_at BEFORE UPDATE ON notifications FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
