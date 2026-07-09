import {
  Alert, Invoice, Employee, Project, CodingRule, IngestSource,
  Shift, KPICard, ForecastValue, BudgetLineItem, ChangeOrder, Risk,
  Notification, ChatMessage
} from "@/types";

export const mockUser = {
  id: "u1",
  tenant_id: "t1",
  email: "sarah.chen@acmerestaurants.com",
  name: "Sarah Chen",
  role: "director" as const,
  locations: ["loc1", "loc2", "loc3"],
  twofa_enabled: true,
  status: "active" as const,
  last_login: "2026-03-10T08:30:00Z",
  avatar_url: "",
};

export const mockLocations = [
  { id: "loc1", tenant_id: "t1", name: "Downtown Flagship", address: "123 Main St, NYC", type: "operations" as const },
  { id: "loc2", tenant_id: "t1", name: "Midtown Express", address: "456 5th Ave, NYC", type: "operations" as const },
  { id: "loc3", tenant_id: "t1", name: "Brooklyn Heights", address: "789 Atlantic Ave, Brooklyn", type: "operations" as const },
];

export const mockAlerts: Alert[] = [
  { id: "a1", type: "overtime_risk", severity: "critical", title: "Overtime Risk — 3 Employees", description: "J. Martinez (38h), K. Lee (37h), M. Santos (36h) projected to exceed 40h threshold", timestamp: "2026-03-10T10:00:00Z", link: "/labor/scheduler", read: false },
  { id: "a2", type: "revenue_shortfall", severity: "warning", title: "Revenue Below Forecast", description: "Downtown Flagship trending 12% below daily forecast ($8,200 vs $9,350)", timestamp: "2026-03-10T14:30:00Z", link: "/forecasting/sales", read: false },
  { id: "a3", type: "splh_below", severity: "warning", title: "SPLH Below Threshold", description: "Midtown Express SPLH at $38.50, threshold is $42.00", timestamp: "2026-03-10T11:15:00Z", link: "/labor/analysis", read: true },
  { id: "a4", type: "invoice_attention", severity: "info", title: "5 Invoices Need Review", description: "3 OCR failures, 2 coding exceptions require manual attention", timestamp: "2026-03-10T09:00:00Z", link: "/approvals", read: false },
];

export const mockKPIs: KPICard[] = [
  { title: "Today's Sales", value: "$12,450", change: 3.2, changeLabel: "vs forecast", target: "$12,060", trend: "up", format: "currency" },
  { title: "SPLH", value: "$44.20", change: -2.1, changeLabel: "vs target", target: "$45.00", trend: "down", format: "currency" },
  { title: "Labor %", value: "28.5%", change: 1.3, changeLabel: "vs budget", target: "27.2%", trend: "up", format: "percentage" },
  { title: "COGS %", value: "31.2%", change: -0.8, changeLabel: "vs budget", target: "32.0%", trend: "down", format: "percentage" },
  { title: "Controllable Profit", value: "18.4%", change: 0.6, changeLabel: "vs budget", target: "17.8%", trend: "up", format: "percentage" },
  { title: "4-Wall EBITDA", value: "14.2%", change: -0.3, changeLabel: "vs budget", target: "14.5%", trend: "down", format: "percentage" },
];

export const mockSalesData: ForecastValue[] = Array.from({ length: 42 }, (_, i) => {
  const date = new Date(2026, 1, 1 + i);
  const base = 10000 + Math.sin(i / 7 * Math.PI) * 2000;
  const dayOfWeek = date.getDay();
  const weekendBoost = (dayOfWeek === 5 || dayOfWeek === 6) ? 3000 : 0;
  const actual = i < 38 ? Math.round(base + weekendBoost + (Math.random() - 0.5) * 1500) : undefined;
  return {
    date: date.toISOString().split("T")[0],
    actual,
    forecast: Math.round(base + weekendBoost + (Math.random() - 0.3) * 800),
    lower_bound: Math.round((base + weekendBoost) * 0.9),
    upper_bound: Math.round((base + weekendBoost) * 1.1),
  };
});

export const mockPLData = [
  { category: "Revenue", line_item: "Food Revenue", actual: 285000, budget: 290000, variance: -5000, variancePct: -1.7 },
  { category: "Revenue", line_item: "Beverage Revenue", actual: 95000, budget: 88000, variance: 7000, variancePct: 8.0 },
  { category: "Revenue", line_item: "Events Revenue", actual: 32000, budget: 30000, variance: 2000, variancePct: 6.7 },
  { category: "Revenue", line_item: "Other Revenue", actual: 8500, budget: 8000, variance: 500, variancePct: 6.3 },
  { category: "Revenue", line_item: "Comps/Discounts", actual: -12500, budget: -11000, variance: -1500, variancePct: -13.6 },
  { category: "COGS", line_item: "Food Cost", actual: 85500, budget: 84100, variance: -1400, variancePct: -1.7 },
  { category: "COGS", line_item: "Beverage Cost", actual: 23750, budget: 22000, variance: -1750, variancePct: -8.0 },
  { category: "Labor", line_item: "FOH Hourly", actual: 52000, budget: 50000, variance: -2000, variancePct: -4.0 },
  { category: "Labor", line_item: "BOH Hourly", actual: 45000, budget: 44000, variance: -1000, variancePct: -2.3 },
  { category: "Labor", line_item: "Salaries", actual: 28000, budget: 28000, variance: 0, variancePct: 0 },
  { category: "Labor", line_item: "Taxes & Benefits", actual: 18750, budget: 18300, variance: -450, variancePct: -2.5 },
  { category: "OpEx", line_item: "Supplies", actual: 8200, budget: 7500, variance: -700, variancePct: -9.3 },
  { category: "OpEx", line_item: "Repairs & Maintenance", actual: 4500, budget: 5000, variance: 500, variancePct: 10.0 },
  { category: "OpEx", line_item: "Utilities", actual: 6800, budget: 7000, variance: 200, variancePct: 2.9 },
  { category: "OpEx", line_item: "Marketing", actual: 5500, budget: 6000, variance: 500, variancePct: 8.3 },
];

export const mockInvoices: Invoice[] = [
  { id: "INV-001", tenant_id: "t1", vendor_id: "v1", vendor_name: "Sysco Foods", location: "Downtown Flagship", invoice_date: "2026-03-08", amount: 4250.00, status: "waiting_approval", coding_status: "auto_coded", assigned_to: "Sarah Chen", last_updated: "2026-03-09T14:00:00Z" },
  { id: "INV-002", tenant_id: "t1", vendor_id: "v2", vendor_name: "US Foods", location: "Midtown Express", invoice_date: "2026-03-07", amount: 3180.50, status: "waiting_review", coding_status: "failed", last_updated: "2026-03-08T10:00:00Z" },
  { id: "INV-003", tenant_id: "t1", vendor_id: "v3", vendor_name: "Republic National", location: "Downtown Flagship", invoice_date: "2026-03-06", amount: 2890.00, status: "approved", coding_status: "auto_coded", assigned_to: "Mike Johnson", last_updated: "2026-03-07T16:00:00Z" },
  { id: "INV-004", tenant_id: "t1", vendor_id: "v4", vendor_name: "Ecolab", location: "Brooklyn Heights", invoice_date: "2026-03-05", amount: 875.25, status: "exception", coding_status: "pending", last_updated: "2026-03-06T09:00:00Z" },
  { id: "INV-005", tenant_id: "t1", vendor_id: "v5", vendor_name: "Southern Glazer", location: "Midtown Express", invoice_date: "2026-03-04", amount: 5620.00, status: "waiting_approval", coding_status: "auto_coded", assigned_to: "Sarah Chen", last_updated: "2026-03-05T11:00:00Z" },
  { id: "INV-006", tenant_id: "t1", vendor_id: "v1", vendor_name: "Sysco Foods", location: "Brooklyn Heights", invoice_date: "2026-03-03", amount: 2340.75, status: "approved", coding_status: "manual", assigned_to: "Tom Wilson", last_updated: "2026-03-04T15:00:00Z" },
  { id: "INV-007", tenant_id: "t1", vendor_id: "v6", vendor_name: "WebstaurantStore", location: "Downtown Flagship", invoice_date: "2026-03-02", amount: 1250.00, status: "waiting_review", coding_status: "failed", last_updated: "2026-03-03T08:00:00Z" },
  { id: "INV-008", tenant_id: "t1", vendor_id: "v7", vendor_name: "Cintas", location: "Midtown Express", invoice_date: "2026-03-01", amount: 485.00, status: "approved", coding_status: "auto_coded", last_updated: "2026-03-02T12:00:00Z" },
];

export const mockEmployees: Employee[] = [
  { id: "e1", tenant_id: "t1", location_id: "loc1", name: "James Martinez", role: "Line Cook", department: "BOH", skills: ["Grill", "Sauté", "Prep"], wage_rate: 22.00, job_code: "BOH-LC", status: "active", email: "j.martinez@acme.com" },
  { id: "e2", tenant_id: "t1", location_id: "loc1", name: "Kevin Lee", role: "Server", department: "FOH", skills: ["POS", "Wine Service", "Tableside"], wage_rate: 18.00, job_code: "FOH-SRV", status: "active", email: "k.lee@acme.com" },
  { id: "e3", tenant_id: "t1", location_id: "loc1", name: "Maria Santos", role: "Bartender", department: "FOH", skills: ["Cocktails", "Wine", "Beer"], wage_rate: 20.00, job_code: "FOH-BAR", status: "active", email: "m.santos@acme.com" },
  { id: "e4", tenant_id: "t1", location_id: "loc1", name: "David Kim", role: "Sous Chef", department: "BOH", skills: ["All Stations", "Inventory", "Menu Dev"], wage_rate: 28.00, job_code: "BOH-SC", status: "active", email: "d.kim@acme.com" },
  { id: "e5", tenant_id: "t1", location_id: "loc1", name: "Ashley Thompson", role: "Host", department: "FOH", skills: ["Reservations", "Seating", "Guest Relations"], wage_rate: 16.00, job_code: "FOH-HST", status: "active", email: "a.thompson@acme.com" },
  { id: "e6", tenant_id: "t1", location_id: "loc2", name: "Robert Chen", role: "Dishwasher", department: "BOH", skills: ["Dish Pit", "Basic Prep"], wage_rate: 16.00, job_code: "BOH-DW", status: "active", email: "r.chen@acme.com" },
  { id: "e7", tenant_id: "t1", location_id: "loc2", name: "Jennifer Park", role: "Server", department: "FOH", skills: ["POS", "Upselling"], wage_rate: 18.00, job_code: "FOH-SRV", status: "active", email: "j.park@acme.com" },
  { id: "e8", tenant_id: "t1", location_id: "loc1", name: "Chris Williams", role: "Expo", department: "BOH", skills: ["Quality Control", "Timing"], wage_rate: 17.50, job_code: "BOH-EXP", status: "terminated", email: "c.williams@acme.com" },
];

export const mockShifts: Shift[] = [
  { id: "s1", employee_id: "e1", employee_name: "James Martinez", date: "2026-03-10", start_time: "10:00", end_time: "18:00", role: "Line Cook", department: "BOH", status: "scheduled" },
  { id: "s2", employee_id: "e2", employee_name: "Kevin Lee", date: "2026-03-10", start_time: "11:00", end_time: "20:00", role: "Server", department: "FOH", status: "scheduled" },
  { id: "s3", employee_id: "e3", employee_name: "Maria Santos", date: "2026-03-10", start_time: "16:00", end_time: "00:00", role: "Bartender", department: "FOH", status: "scheduled" },
  { id: "s4", employee_id: "e4", employee_name: "David Kim", date: "2026-03-10", start_time: "08:00", end_time: "16:00", role: "Sous Chef", department: "BOH", status: "completed" },
  { id: "s5", employee_id: "e5", employee_name: "Ashley Thompson", date: "2026-03-10", start_time: "11:00", end_time: "19:00", role: "Host", department: "FOH", status: "scheduled" },
  { id: "s6", employee_id: "e1", employee_name: "James Martinez", date: "2026-03-11", start_time: "10:00", end_time: "18:00", role: "Line Cook", department: "BOH", status: "scheduled" },
  { id: "s7", employee_id: "e2", employee_name: "Kevin Lee", date: "2026-03-11", start_time: "16:00", end_time: "23:00", role: "Server", department: "FOH", status: "scheduled" },
  { id: "s8", employee_id: "e3", employee_name: "Maria Santos", date: "2026-03-11", start_time: "16:00", end_time: "00:00", role: "Bartender", department: "FOH", status: "scheduled" },
];

export const mockProjects: Project[] = [
  { id: "p1", tenant_id: "t1", location_id: "loc1", location_name: "Downtown Flagship", name: "Kitchen Renovation Phase 2", status: "under_construction", delivery_date: "2026-06-15", initial_budget: 450000, current_budget: 478000, actual_costs: 312000, change_orders: 3, project_manager: "Tom Wilson", sq_ft: 2800 },
  { id: "p2", tenant_id: "t1", location_id: "loc3", location_name: "Brooklyn Heights", name: "New Location Build-Out", status: "detailed_budget", delivery_date: "2026-09-01", initial_budget: 1200000, current_budget: 1200000, actual_costs: 45000, change_orders: 0, project_manager: "Sarah Chen", sq_ft: 4500 },
  { id: "p3", tenant_id: "t1", location_id: "loc2", location_name: "Midtown Express", name: "Bar Area Expansion", status: "initial", delivery_date: "2026-12-01", initial_budget: 180000, current_budget: 180000, actual_costs: 0, change_orders: 0, project_manager: "Mike Johnson", sq_ft: 800 },
];

export const mockRules: CodingRule[] = [
  { id: "r1", tenant_id: "t1", name: "Sysco Food Purchases", conditions: [{ field: "vendor", operator: "equals", value: "Sysco Foods" }, { field: "description", operator: "contains", value: "food" }], actions: [{ field: "cost_category", value: "Food Cost" }, { field: "gl_code", value: "5010" }], priority: 1, is_active: true, last_modified: "2026-02-15" },
  { id: "r2", tenant_id: "t1", name: "Beverage Distributor", conditions: [{ field: "vendor", operator: "in", value: "Republic National,Southern Glazer" }], actions: [{ field: "cost_category", value: "Beverage Cost" }, { field: "gl_code", value: "5020" }], priority: 2, is_active: true, last_modified: "2026-02-10" },
  { id: "r3", tenant_id: "t1", name: "Cleaning Supplies", conditions: [{ field: "vendor", operator: "equals", value: "Ecolab" }], actions: [{ field: "cost_category", value: "Supplies" }, { field: "gl_code", value: "6010" }], priority: 3, is_active: true, last_modified: "2026-01-20" },
  { id: "r4", tenant_id: "t1", name: "Equipment Under $5K", conditions: [{ field: "description", operator: "contains", value: "equipment" }, { field: "amount", operator: "less_than", value: "5000" }], actions: [{ field: "cost_category", value: "Repairs & Maintenance" }, { field: "gl_code", value: "6020" }], priority: 4, is_active: false, last_modified: "2026-01-05" },
];

export const mockIngestSources: IngestSource[] = [
  { name: "NCR Aloha (POS)", icon: "database", status: "connected", last_sync: "2026-03-10T14:30:00Z", records_24h: 2847, latency: "1.2s" },
  { name: "SevenRooms", icon: "calendar", status: "connected", last_sync: "2026-03-10T14:25:00Z", records_24h: 156, latency: "0.8s" },
  { name: "Sage Intacct", icon: "wallet", status: "degraded", last_sync: "2026-03-10T12:00:00Z", records_24h: 45, latency: "3.5s" },
  { name: "Harri", icon: "users", status: "connected", last_sync: "2026-03-10T14:28:00Z", records_24h: 324, latency: "1.0s" },
  { name: "Paylocity", icon: "briefcase", status: "disconnected", last_sync: "2026-03-09T23:00:00Z", records_24h: 0, latency: "N/A" },
];

export const mockNotifications: Notification[] = [
  { id: "n1", type: "overtime_risk", title: "Overtime Alert", description: "3 employees approaching overtime threshold", timestamp: "2026-03-10T10:00:00Z", read: false, link: "/labor/scheduler" },
  { id: "n2", type: "invoice", title: "Invoice Approved", description: "INV-003 from Republic National approved by Mike Johnson", timestamp: "2026-03-10T09:30:00Z", read: false, link: "/invoices/INV-003" },
  { id: "n3", type: "forecast", title: "Forecast Updated", description: "AI forecast for Week 12 generated successfully", timestamp: "2026-03-10T08:00:00Z", read: true, link: "/forecasting/sales" },
  { id: "n4", type: "revenue", title: "Revenue Alert", description: "Downtown Flagship trending 12% below forecast", timestamp: "2026-03-09T18:00:00Z", read: true, link: "/forecasting/sales" },
  { id: "n5", type: "schedule", title: "Schedule Published", description: "Week 12 schedule published for Downtown Flagship", timestamp: "2026-03-09T15:00:00Z", read: true, link: "/labor/scheduler" },
];

export const mockChangeOrders: ChangeOrder[] = [
  { id: "CO-001", project_id: "p1", description: "Additional grease trap capacity", amount: 12000, status: "approved", created_at: "2026-02-01" },
  { id: "CO-002", project_id: "p1", description: "Upgraded hood ventilation system", amount: 8500, status: "approved", created_at: "2026-02-15" },
  { id: "CO-003", project_id: "p1", description: "Extra electrical outlets for prep line", amount: 7500, status: "pending_approval", created_at: "2026-03-05" },
];

export const mockRisks: Risk[] = [
  { id: "RSK-001", project_id: "p1", description: "Supply chain delays for custom hood system", impact: "high", status: "open", resolution_date: "2026-04-15", poc: "Tom Wilson", mitigation: "Identified alternative supplier, lead time 3 weeks vs 6 weeks" },
  { id: "RSK-002", project_id: "p1", description: "Permit approval timeline uncertainty", impact: "medium", status: "mitigated", resolution_date: "2026-03-30", poc: "Sarah Chen", mitigation: "Pre-submitted all required documentation, expedited review requested" },
  { id: "RSK-003", project_id: "p2", description: "Landlord construction restrictions during business hours", impact: "high", status: "open", resolution_date: "2026-05-01", poc: "Mike Johnson", mitigation: "Negotiating extended construction hours with landlord" },
];

export const mockChatMessages: ChatMessage[] = [
  { id: "c1", role: "assistant", content: "Welcome to AI-ROS! I can help you analyze sales, labor, forecasting, and financial data. What would you like to know?", timestamp: "2026-03-10T08:00:00Z" },
  { id: "c2", role: "user", content: "What's our SPLH looking like for this week across all locations?", timestamp: "2026-03-10T10:15:00Z" },
  { id: "c3", role: "assistant", content: "Here's your SPLH breakdown for the current week (March 8-14):\n\n• Downtown Flagship: $44.20 (target: $45.00) — slightly below target\n• Midtown Express: $38.50 (target: $42.00) — ⚠️ below threshold\n• Brooklyn Heights: $46.80 (target: $43.00) — above target\n\nMidtown Express needs attention. The primary driver is over-scheduling during Tuesday-Wednesday lunch service. I recommend reducing FOH coverage by 1 server during those shifts.", timestamp: "2026-03-10T10:15:30Z", hasTable: true },
];

export const mockBudgetCheckbook = [
  { category: "Food Cost", budget: 85000, spent: 62000, committed: 8500, available: 14500 },
  { category: "Beverage Cost", budget: 28000, spent: 19500, committed: 3200, available: 5300 },
  { category: "Supplies", budget: 8000, spent: 5800, committed: 900, available: 1300 },
  { category: "Repairs & Maintenance", budget: 6000, spent: 3200, committed: 1500, available: 1300 },
  { category: "Utilities", budget: 7500, spent: 4800, committed: 0, available: 2700 },
  { category: "Marketing", budget: 6500, spent: 4200, committed: 1000, available: 1300 },
  { category: "Administrative", budget: 4000, spent: 2100, committed: 500, available: 1400 },
];
