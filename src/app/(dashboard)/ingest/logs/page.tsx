"use client";

import React from "react";
import { Download, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const logs = [
  { id: 1, timestamp: "2026-03-10 14:30:22", source: "NCR Aloha", dataType: "POS Sales", records: 2847, status: "success", duration: "1.2s", user: "System" },
  { id: 2, timestamp: "2026-03-10 14:25:10", source: "SevenRooms", dataType: "Reservations", records: 156, status: "success", duration: "0.8s", user: "System" },
  { id: 3, timestamp: "2026-03-10 14:28:45", source: "Harri", dataType: "Labor", records: 324, status: "success", duration: "1.0s", user: "System" },
  { id: 4, timestamp: "2026-03-10 12:00:05", source: "Sage Intacct", dataType: "Financial", records: 45, status: "partial", duration: "3.5s", user: "System" },
  { id: 5, timestamp: "2026-03-10 10:15:30", source: "CSV Upload", dataType: "POS Sales", records: 1200, status: "success", duration: "2.3s", user: "Sarah Chen" },
  { id: 6, timestamp: "2026-03-09 23:00:00", source: "Paylocity", dataType: "Payroll", records: 0, status: "failed", duration: "15.0s", user: "System" },
  { id: 7, timestamp: "2026-03-09 14:30:22", source: "NCR Aloha", dataType: "POS Sales", records: 2650, status: "success", duration: "1.1s", user: "System" },
  { id: 8, timestamp: "2026-03-09 14:25:10", source: "SevenRooms", dataType: "Reservations", records: 142, status: "success", duration: "0.7s", user: "System" },
  { id: 9, timestamp: "2026-03-09 08:00:00", source: "CSV Upload", dataType: "Labor", records: 85, status: "success", duration: "1.5s", user: "Mike Johnson" },
  { id: 10, timestamp: "2026-03-08 23:00:00", source: "Paylocity", dataType: "Payroll", records: 0, status: "failed", duration: "15.0s", user: "System" },
  { id: 11, timestamp: "2026-03-08 14:30:22", source: "NCR Aloha", dataType: "POS Sales", records: 3100, status: "success", duration: "1.4s", user: "System" },
  { id: 12, timestamp: "2026-03-08 12:00:05", source: "Sage Intacct", dataType: "Financial", records: 52, status: "success", duration: "2.8s", user: "System" },
];

export default function IngestLogsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Ingest Logs</h1>
          <p className="text-muted-foreground">Full audit log of all data ingestion events</p>
        </div>
        <Button variant="outline"><Download className="mr-2 h-4 w-4" />Export CSV</Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search logs..." className="w-64 pl-9" />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-40"><SelectValue placeholder="Source" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sources</SelectItem>
            <SelectItem value="aloha">NCR Aloha</SelectItem>
            <SelectItem value="sevenrooms">SevenRooms</SelectItem>
            <SelectItem value="sage">Sage Intacct</SelectItem>
            <SelectItem value="harri">Harri</SelectItem>
            <SelectItem value="paylocity">Paylocity</SelectItem>
            <SelectItem value="csv">CSV Upload</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="w-40"><SelectValue placeholder="Data Type" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="pos">POS Sales</SelectItem>
            <SelectItem value="labor">Labor</SelectItem>
            <SelectItem value="reservations">Reservations</SelectItem>
            <SelectItem value="financial">Financial</SelectItem>
            <SelectItem value="payroll">Payroll</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="w-36"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="success">Success</SelectItem>
            <SelectItem value="partial">Partial</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
          </SelectContent>
        </Select>
        <Input type="date" className="w-40" defaultValue="2026-03-01" />
        <span className="text-muted-foreground">to</span>
        <Input type="date" className="w-40" defaultValue="2026-03-10" />
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Timestamp</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Data Type</TableHead>
              <TableHead className="text-right">Records</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>User</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="font-mono text-sm">{log.timestamp}</TableCell>
                <TableCell>{log.source}</TableCell>
                <TableCell>{log.dataType}</TableCell>
                <TableCell className="text-right">{log.records.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={log.status === "success" ? "success" : log.status === "partial" ? "warning" : "destructive"}>
                    {log.status}
                  </Badge>
                </TableCell>
                <TableCell>{log.duration}</TableCell>
                <TableCell>{log.user}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Showing 12 of 847 entries</span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>Previous</Button>
          <Button variant="outline" size="sm">Next</Button>
        </div>
      </div>
    </div>
  );
}
