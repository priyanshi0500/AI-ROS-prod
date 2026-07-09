"use client";

import React from "react";
import { Download, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const auditLogs = [
  { ts: "2026-03-10 14:30:22", user: "Sarah Chen", action: "Approved Invoice", module: "Invoices", entity: "INV-003", details: "Approved with auto-coded GL mappings", ip: "192.168.1.45" },
  { ts: "2026-03-10 14:15:10", user: "System", action: "Data Sync", module: "Ingest", entity: "NCR Aloha", details: "2,847 records synced successfully", ip: "10.0.0.1" },
  { ts: "2026-03-10 12:00:05", user: "Mike Johnson", action: "Published Schedule", module: "Labor", entity: "SCH-W11", details: "Week 11 schedule published for Downtown Flagship", ip: "192.168.1.52" },
  { ts: "2026-03-10 11:30:00", user: "Sarah Chen", action: "Login", module: "Auth", entity: "—", details: "Successful login with 2FA", ip: "192.168.1.45" },
  { ts: "2026-03-10 10:15:30", user: "Sarah Chen", action: "CSV Upload", module: "Ingest", entity: "upload-3847", details: "POS Sales data uploaded, 1,200 records", ip: "192.168.1.45" },
  { ts: "2026-03-10 09:45:00", user: "Tom Wilson", action: "Created Rule", module: "Rules", entity: "r5", details: "New coding rule: Equipment Over $5K", ip: "192.168.1.60" },
  { ts: "2026-03-10 09:00:00", user: "System", action: "Forecast Generated", module: "Forecasting", entity: "FC-W12", details: "AI forecast generated for Week 12", ip: "10.0.0.1" },
  { ts: "2026-03-09 18:00:00", user: "Lisa Park", action: "Updated Budget", module: "Budget", entity: "BUD-2026-Q1", details: "Q1 budget updated with March adjustments", ip: "192.168.1.70" },
  { ts: "2026-03-09 16:30:00", user: "Mike Johnson", action: "Created User", module: "Admin", entity: "u9", details: "New user: Jennifer Park (Team Member)", ip: "192.168.1.52" },
  { ts: "2026-03-09 15:00:00", user: "Sarah Chen", action: "Approved CO", module: "Projects", entity: "CO-002", details: "Approved change order: Upgraded hood ventilation ($8,500)", ip: "192.168.1.45" },
  { ts: "2026-03-09 14:00:00", user: "Tom Wilson", action: "Updated Project", module: "Projects", entity: "p1", details: "Status changed to Under Construction", ip: "192.168.1.60" },
  { ts: "2026-03-09 12:00:00", user: "System", action: "Alert Triggered", module: "Alerts", entity: "ALT-892", details: "SPLH below threshold at Midtown Express", ip: "10.0.0.1" },
  { ts: "2026-03-09 10:00:00", user: "Lisa Park", action: "Exported Report", module: "Reports", entity: "RPT-PL-Q1", details: "P&L Statement exported as PDF", ip: "192.168.1.70" },
  { ts: "2026-03-09 08:30:00", user: "Sarah Chen", action: "Login", module: "Auth", entity: "—", details: "Successful login", ip: "192.168.1.45" },
  { ts: "2026-03-08 17:00:00", user: "System", action: "Data Sync Failed", module: "Ingest", entity: "Paylocity", details: "Connection timeout after 15s", ip: "10.0.0.1" },
];

const actionColors: Record<string, "default" | "success" | "warning" | "destructive" | "secondary"> = {
  "Login": "secondary", "Approved Invoice": "success", "Published Schedule": "success",
  "Data Sync": "default", "CSV Upload": "default", "Created Rule": "default",
  "Forecast Generated": "default", "Updated Budget": "default", "Created User": "default",
  "Approved CO": "success", "Updated Project": "default", "Alert Triggered": "warning",
  "Exported Report": "secondary", "Data Sync Failed": "destructive",
};

export default function AuditLogsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold tracking-tight">Audit Logs</h1><p className="text-muted-foreground">Full system activity audit trail</p></div>
        <Button variant="outline"><Download className="mr-2 h-4 w-4" />Export</Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input placeholder="Search logs..." className="w-64 pl-9" /></div>
        <Select defaultValue="all"><SelectTrigger className="w-36"><SelectValue placeholder="User" /></SelectTrigger><SelectContent><SelectItem value="all">All Users</SelectItem><SelectItem value="sarah">Sarah Chen</SelectItem><SelectItem value="mike">Mike Johnson</SelectItem><SelectItem value="system">System</SelectItem></SelectContent></Select>
        <Select defaultValue="all"><SelectTrigger className="w-36"><SelectValue placeholder="Module" /></SelectTrigger><SelectContent><SelectItem value="all">All Modules</SelectItem><SelectItem value="auth">Auth</SelectItem><SelectItem value="invoices">Invoices</SelectItem><SelectItem value="labor">Labor</SelectItem><SelectItem value="projects">Projects</SelectItem><SelectItem value="ingest">Ingest</SelectItem></SelectContent></Select>
        <Input type="date" className="w-40" defaultValue="2026-03-08" />
        <span className="text-muted-foreground">to</span>
        <Input type="date" className="w-40" defaultValue="2026-03-10" />
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader><TableRow><TableHead>Timestamp</TableHead><TableHead>User</TableHead><TableHead>Action</TableHead><TableHead>Module</TableHead><TableHead>Entity</TableHead><TableHead>Details</TableHead><TableHead>IP Address</TableHead></TableRow></TableHeader>
          <TableBody>
            {auditLogs.map((log, i) => (
              <TableRow key={i}>
                <TableCell className="font-mono text-xs whitespace-nowrap">{log.ts}</TableCell>
                <TableCell className="whitespace-nowrap">{log.user}</TableCell>
                <TableCell><Badge variant={actionColors[log.action] || "default"} className="whitespace-nowrap">{log.action}</Badge></TableCell>
                <TableCell>{log.module}</TableCell>
                <TableCell className="font-mono text-xs">{log.entity}</TableCell>
                <TableCell className="max-w-[250px] truncate text-sm text-muted-foreground">{log.details}</TableCell>
                <TableCell className="font-mono text-xs">{log.ip}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Showing 15 of 2,847 entries</span>
        <div className="flex gap-2"><Button variant="outline" size="sm" disabled>Previous</Button><Button variant="outline" size="sm">Next</Button></div>
      </div>
    </div>
  );
}
