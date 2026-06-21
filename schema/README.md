# Production-Grade SaaS CRM Database Design Specs

This spec provides a fully structured overview of the redesigned, scalable CRM database. It addresses SaaS multi-tenancy requirements, transaction boundaries, soft deletion, indexing, dynamic timestamp procedures, and structural safety.

---

## 1. Entity Relationship (ER) Diagram Description

Here is a structural representation of our model's entity layout and relationships.

```text
  +-------------------+
  |       roles       | <------------------+
  +-------------------+                    | (1:N)
  | PK  id            |                    |
  |     name          |                    |
  |     permissions   |                    |
  +-------------------+                    |
                                           |
  +-------------------+                    |
  |       users       | -------------------+
  +-------------------+
  | PK  id            | <------------------+------------------+------------------+
  |     name          |                    | (1:N)            | (1:N)            | (1:N)
  |     email [UQ]    |                    |                  |                  |
  | FK  role_id       |                    |                  |                  |
  |     department    |                    |                  |                  |
  +-------------------+                    |                  |                  |
                                           |                  |                  |
  +-------------------+                    |                  |                  |
  |       leads       | -------------------+                  |                  |
  +-------------------+                                       |                  |
  | PK  id            | <------------------+                  |                  |
  |     company       |                    | (1:1)            |                  |
  |     value         |                    |                  |                  |
  |     status        |                    |                  |                  |
  | FK  assigned_to   |                    |                  |                  |
  +-------------------+                    |                  |                  |
                                           |                  |                  |
  +-------------------+                    |                  |                  |
  |    pipelines      | -------------------+                  |                  |
  +-------------------+                                       |                  |
  | PK  id            |                                       |                  |
  | FK  lead_id       |                                       |                  |
  |     stage         |                                       |                  |
  |     probability   |                                       |                  |
  +-------------------+                                       |                  |
                                                              |                  |
  +-------------------+                                       |                  |
  |     customers     | <------------------+                  |                  |
  +-------------------+                    | (1:N)            |                  |
  | PK  id            |                    |                  |                  |
  |     company [UQ]  |                    |                  |                  |
  |     plan          |                    |                  |                  |
  +-------------------+                    |                  |                  |
                                           |                  |                  |
  +-------------------+                    |                  |                  |
  |billing_subscr...  | -------------------+                  |                  |
  +-------------------+                                       |                  |
  | PK  id            | <------------------+                  |                  |
  | FK  customer_id   |                    | (1:N)            |                  |
  +-------------------+                    |                  |                  |
                                           |                  |                  |
  +-------------------+                    |                  |                  |
  | billing_invoices  | -------------------+                  |                  |
  +-------------------+                                       |                  |
  | PK  id            |                                       |                  |
  | FK  customer_id   |                                       |                  |
  | FK  subsc_id      |                                       |                  |
  +-------------------+                                       |                  |
                                                              |                  |
  +-------------------+                                       |                  |
  |       tasks       | --------------------------------------+                  |
  +-------------------+                                                          |
  | PK  id            |                                                          |
  | FK  assigned_to   |                                                          |
  +-------------------+                                                          |
                                                                                 |
  +-------------------+                                                          |
  |   activity_logs   | ---------------------------------------------------------+
  +-------------------+
  | PK  id            |
  | FK  actor_id      |
  |     actor_name    |
  |     action        |
  |     entity_type   |
  |     entity_id     |
  +-------------------+

  Non-Relational / Global Entities:
  - meetings     : ID, Title, Meeting Date, Attendees (text[] array)
  - notifications: ID, Title, Type, Read Status
  - reports      : ID, Name, Category, Created By
```

---

## 2. Comprehensive Relational Map

### `roles`
* **Purpose**: Houses fine-grained permissions for staff profiles.
* **Relationships**: 
  * `1:N` to `users` (A role can be associated with multiple system users).

### `users`
* **Purpose**: Identifies members of the team.
* **Relationships**:
  * `N:1` to `roles` (User belongs to exactly one role).
  * `1:N` to `leads` (User acts as the sales operator assigned to a deal).
  * `1:N` to `tasks` (User is assigned the completion of a checklist item).
  * `1:N` to `activity_logs` (Acts as the actor initiating database transactions).

### `leads`
* **Purpose**: Represents sales opportunities.
* **Relationships**:
  * `N:1` to `users` (`assigned_to` links to the managing rep).
  * `1:1` to `pipelines` (A lead has a specific tracking pipeline phase and expected closing date).

### `pipelines`
* **Purpose**: Tracks deal pipeline stage transitions and close percentages.
* **Relationships**:
  * `1:1` to `leads` (`lead_id` acts as the pivot link).

### `customers`
* **Purpose**: Houses processed and closed clients.
* **Relationships**:
  * `1:N` to `billing_subscriptions` (A customer can expand or upgrade subscription plans).
  * `1:N` to `billing_invoices` (Tracks historical invoice records for active auditing).

### `billing_subscriptions`
* **Purpose**: Tracks ongoing recurring billing tiers (Stripe).
* **Relationships**:
  * `N:1` to `customers` (Belongs to a verified customer folder).
  * `1:N` to `billing_invoices` (Generated invoice cycles are linked back).

### `billing_invoices`
* **Purpose**: Individual historical invoices.
* **Relationships**:
  * `N:1` to `customers` (Belongs to exactly one customer file).
  * `N:1` to `billing_subscriptions` (Links to the active billing item).

### `activity_logs`
* **Purpose**: Irreversible transaction logger for auditing.
* **Relationships**:
  * `N:1` to `users` (Uniquely matches the acting operator).

---

## 3. High-Performance Indexing Strategy

To maintain sub-millisecond query execution as workspaces expand, the following structural indices have been configured:

1. **Email Lookup Optimization**:
   * `idx_users_email` over `users(email)`: Speeds up lookup speeds during OAuth signins or manual authentication sessions. Includes a partial index rule filter to exclude soft-deleted records.
2. **Selective Queue Fetching**:
   * `idx_leads_assigned_status` on `leads(assigned_to, status)`: Speeds up dashboard kanban rendering, where pipelines are queried for specific assignees.
   * `idx_leads_score` on `leads(score DESC)`: Drastically improves rendering speeds of top-tier leads sorted by AI predictive evaluation scores.
   * `idx_tasks_assigned_due` on `tasks(assigned_to, due_date)`: Ensures rep daily planner agendas loading remains instant.
3. **Auditing & Tracking Indexes**:
   * `idx_activity_logs_entity` on `activity_logs(entity_type, entity_id)`: Speeds up timelines rendering for individual leads or customer profile cards (e.g., retrieving all logs where `entity_type = 'Leads'` and `entity_id = 'LD-102'`).

---

## 4. Soft Delete Functionality

To comply with high-availability disaster recovery patterns and prevent accidental deletion of business contracts, the schema implements non-destructive **Soft Deletes**:

* Every entity possesses an `is_deleted` BOOLEAN column, which defaults to `FALSE`.
* When a deletion occurs, the operator triggers an `UPDATE table SET is_deleted = TRUE` rather than a destructive `DELETE FROM table`.
* **Database level abstraction**: The schema specifies clean, indexed **Views** (e.g. `active_leads`, `active_customers`, `active_tasks`). Backends can simply call `SELECT * FROM active_leads` to omit soft-deleted entries transparently!

---

## 5. Automated Timestamps

To ensure complete auditable precision over data updates, every table possesses `created_at` and `updated_at` columns using `TIMESTAMP WITH TIME ZONE`:
* At record insertion, both columns default to `CURRENT_TIMESTAMP`.
* The database implements a custom trigger system `trg_..._updated_at BEFORE UPDATE`. This fires the `update_updated_at_column()` procedure, ensuring that `updated_at` is recalculated using the precise database server clock without requiring application code boilerplate.
