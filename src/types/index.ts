export interface User {
  id: string;
  tenant_id: string;
  email: string;
  name: string;
  role: UserRole;
  locations: string[];
  twofa_enabled: boolean;
  status: "active" | "inactive";
  last_login: string;
  avatar_url?: string;
}

export type UserRole =
  | "super_admin"
  | "corporate"
  | "director"
  | "manager_plus"
  | "manager"
  | "view_only"
  | "team_member";

export interface Location {
  id: string;
  tenant_id: string;
  name: string;
  address: string;
  type: "operations" | "construction";
}

export interface Tenant {
  id: string;
  name: string;
  logo_url?: string;
  timezone: string;
}

export interface Invoice {
  id: string;
  tenant_id: string;
  project_id?: string;
  vendor_id: string;
  vendor_name: string;
  location: string;
  invoice_date: string;
  amount: number;
  status: "waiting_approval" | "waiting_review" | "exception" | "approved" | "rejected";
  coding_status: "auto_coded" | "manual" | "pending" | "failed";
  assigned_to?: string;
  last_updated: string;
}

export interface InvoiceLineItem {
  id: string;
  invoice_id: string;
  description: string;
  quantity: number;
  unit_price: number;
  amount: number;
  cost_category: string;
  gl_code: string;
  budget_line?: string;
}

export interface CodingRule {
  id: string;
  tenant_id: string;
  name: string;
  conditions: RuleCondition[];
  actions: RuleAction[];
  priority: number;
  is_active: boolean;
  last_modified: string;
}

export interface RuleCondition {
  field: string;
  operator: string;
  value: string;
}

export interface RuleAction {
  field: string;
  value: string;
}

export interface Project {
  id: string;
  tenant_id: string;
  location_id: string;
  location_name: string;
  name: string;
  status: "initial" | "detailed_budget" | "under_construction" | "complete";
  delivery_date: string;
  handoff_date?: string;
  initial_budget: number;
  current_budget: number;
  actual_costs: number;
  change_orders: number;
  project_manager: string;
  sq_ft?: number;
}

export interface ChangeOrder {
  id: string;
  project_id: string;
  description: string;
  amount: number;
  status: "draft" | "pending_approval" | "approved" | "rejected";
  created_at: string;
}

export interface Risk {
  id: string;
  project_id: string;
  description: string;
  impact: "low" | "medium" | "high" | "critical";
  status: "open" | "mitigated" | "closed";
  resolution_date: string;
  poc: string;
  mitigation: string;
}

export interface Employee {
  id: string;
  tenant_id: string;
  location_id: string;
  name: string;
  role: string;
  department: "FOH" | "BOH" | "Management" | "Other";
  skills: string[];
  wage_rate?: number;
  job_code: string;
  status: "active" | "terminated";
  email: string;
}

export interface Shift {
  id: string;
  employee_id: string;
  employee_name: string;
  date: string;
  start_time: string;
  end_time: string;
  role: string;
  department: "FOH" | "BOH" | "Other";
  status: "scheduled" | "completed" | "missed";
}

export interface Alert {
  id: string;
  type: "overtime_risk" | "revenue_shortfall" | "splh_below" | "invoice_attention" | "budget_overrun" | "schedule_variance";
  severity: "critical" | "warning" | "info";
  title: string;
  description: string;
  timestamp: string;
  link: string;
  read: boolean;
}

export interface KPICard {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  target?: string;
  trend: "up" | "down" | "flat";
  format?: "currency" | "percentage" | "number";
}

export interface Forecast {
  id: string;
  tenant_id: string;
  location_id: string;
  period: string;
  type: "sales" | "labor";
  values: ForecastValue[];
  created_by: string;
  is_posted: boolean;
}

export interface ForecastValue {
  date: string;
  actual?: number;
  forecast: number;
  lower_bound?: number;
  upper_bound?: number;
}

export interface BudgetLineItem {
  category: string;
  subcategory?: string;
  line_item: string;
  budgeted: number;
  committed: number;
  actual: number;
  variance: number;
}

export interface IngestSource {
  name: string;
  icon: string;
  status: "connected" | "degraded" | "disconnected";
  last_sync: string;
  records_24h: number;
  latency: string;
}

export type IngestCategory =
  | "POS"
  | "Labor"
  | "Reservations"
  | "Financial"
  | "Payroll";

export type IngestStatus = "connected" | "degraded" | "disconnected";

export interface IngestConnection {
  id: string;
  name: string;
  vendor: string;
  category: IngestCategory;
  maskedAccount: string;
  status: IngestStatus;
  lastSyncedAt: string;
  syncFrequency: string;
  totalRecords: number;
  failedRecords: number;
}

export type IngestFileStatus = "processed" | "processing" | "failed";

export interface IngestFile {
  id: string;
  fileName: string;
  category: IngestCategory;
  status: IngestFileStatus;
  uploadedAt: string;
  uploadedBy: string;
  totalRecords: number;
  failedRecords: number;
}

export interface IngestDataRecord {
  id: string;
  dateTime: string;
  values: Record<string, string | number>;
}

export interface IngestColumn {
  key: string;
  label: string;
  align?: "left" | "right";
}

export interface Notification {
  id: string;
  type: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  link: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  hasChart?: boolean;
  hasTable?: boolean;
}
