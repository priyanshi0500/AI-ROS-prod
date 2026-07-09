"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Upload,
  MoreHorizontal,
  RefreshCw,
  Settings,
  Trash2,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatCard } from "@/components/shared/ingest/stat-card";
import { ConnectionIcon } from "@/components/shared/ingest/connection-icon";
import {
  ConnectionStatusBadge,
  FileStatusBadge,
} from "@/components/shared/ingest/status-badge";
import { ConnectIntegrationDialog } from "@/components/shared/ingest/connect-integration-dialog";
import { UploadDataDialog } from "@/components/shared/ingest/upload-data-dialog";
import { ManageConnectionDialog } from "@/components/shared/ingest/manage-connection-dialog";
import {
  ingestConnections as initialConnections,
  ingestFiles as initialFiles,
} from "@/lib/mock-ingest-data";
import { IngestConnection, IngestFile } from "@/types";

function formatRelativeTime(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 60) return `${Math.max(diffMins, 0)}m ago`;
  const diffHrs = Math.floor(diffMins / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  return `${Math.floor(diffHrs / 24)}d ago`;
}

export default function IngestDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"connections" | "files">("connections");
  const [connections, setConnections] = useState<IngestConnection[]>(initialConnections);
  const [files, setFiles] = useState<IngestFile[]>(initialFiles);
  const [rowsPerPage, setRowsPerPage] = useState("10");

  const [connectOpen, setConnectOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [manageOpen, setManageOpen] = useState(false);
  const [manageTarget, setManageTarget] = useState<IngestConnection | null>(null);

  const stats = useMemo(() => {
    if (activeTab === "connections") {
      const totalRecords = connections.reduce((sum, c) => sum + c.totalRecords, 0);
      const totalFailed = connections.reduce((sum, c) => sum + c.failedRecords, 0);
      const activeCount = connections.filter((c) => c.status === "connected").length;
      const successRate =
        totalRecords > 0
          ? (((totalRecords - totalFailed) / totalRecords) * 100).toFixed(0)
          : "0";
      return [
        { label: "Total Records Processed", value: totalRecords.toLocaleString() },
        { label: "Active Connections", value: `${activeCount}/${connections.length}` },
        { label: "Total Failed Records", value: totalFailed.toLocaleString() },
        { label: "Success Rate", value: `${successRate}%` },
      ];
    }
    const totalRecords = files.reduce((sum, f) => sum + f.totalRecords, 0);
    const totalFailed = files.reduce((sum, f) => sum + f.failedRecords, 0);
    const processedCount = files.filter((f) => f.status === "processed").length;
    const successRate =
      totalRecords > 0
        ? (((totalRecords - totalFailed) / totalRecords) * 100).toFixed(0)
        : "0";
    return [
      { label: "Total Records Processed", value: totalRecords.toLocaleString() },
      { label: "Files Processed", value: `${processedCount}/${files.length}` },
      { label: "Total Failed Records", value: totalFailed.toLocaleString() },
      { label: "Success Rate", value: `${successRate}%` },
    ];
  }, [activeTab, connections, files]);

  const handleResync = (id: string) => {
    setConnections((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: "connected", lastSyncedAt: new Date().toISOString() }
          : c
      )
    );
  };

  const handleDisconnect = (id: string) => {
    setConnections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "disconnected" } : c))
    );
  };

  const handleConnected = () => {
    // In a real app this would come back from the server; here we just
    // surface the newest existing "disconnected" entry as reconnected.
    setConnections((prev) => {
      const target = prev.find((c) => c.status === "disconnected");
      if (!target) return prev;
      return prev.map((c) =>
        c.id === target.id
          ? { ...c, status: "connected", lastSyncedAt: new Date().toISOString() }
          : c
      );
    });
  };

  const handleUploaded = (category: IngestFile["category"], fileName: string) => {
    setFiles((prev) => [
      {
        id: `file-${Date.now()}`,
        fileName,
        category,
        status: "processing",
        uploadedAt: new Date().toISOString(),
        uploadedBy: "John Doe",
        totalRecords: 0,
        failedRecords: 0,
      },
      ...prev,
    ]);
    setActiveTab("files");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Data Pipeline & Storage</h1>
          <p className="text-muted-foreground">
            Monitor integration connections and manage data ingestion
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-1.5" onClick={() => setUploadOpen(true)}>
            <Upload className="h-4 w-4" />
            Upload Data
          </Button>
          <Button onClick={() => setConnectOpen(true)}>
            Connect New
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "connections" | "files")}>
        <TabsList>
          <TabsTrigger value="connections">Connections</TabsTrigger>
          <TabsTrigger value="files">Files</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} />
        ))}
      </div>

      {activeTab === "connections" ? (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Last Synced</TableHead>
                  <TableHead className="text-right">Total Records</TableHead>
                  <TableHead className="text-right">Failed Records</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {connections.map((c) => (
                  <TableRow
                    key={c.id}
                    className="cursor-pointer"
                    onClick={() => router.push(`/ingest/${c.id}`)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <ConnectionIcon vendor={c.vendor} />
                        <div>
                          <p className="text-sm font-medium">{c.name}</p>
                          <p className="text-xs text-muted-foreground">{c.maskedAccount}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{c.category}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatRelativeTime(c.lastSyncedAt)}
                      </span>
                    </TableCell>
                    <TableCell className="text-right text-sm">
                      {c.totalRecords.toLocaleString()}
                    </TableCell>
                    <TableCell
                      className={
                        c.failedRecords > 0
                          ? "text-right text-sm font-medium text-red-600"
                          : "text-right text-sm"
                      }
                    >
                      {c.failedRecords.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <ConnectionStatusBadge status={c.status} />
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleResync(c.id)}>
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Resync Now
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              setManageTarget(c);
                              setManageOpen(true);
                            }}
                          >
                            <Settings className="mr-2 h-4 w-4" />
                            Manage
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => handleDisconnect(c.id)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Disconnect
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>File Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Uploaded</TableHead>
                  <TableHead>Uploaded By</TableHead>
                  <TableHead className="text-right">Total Records</TableHead>
                  <TableHead className="text-right">Failed Records</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {files.map((f) => (
                  <TableRow
                    key={f.id}
                    className="cursor-pointer"
                    onClick={() => router.push(`/ingest/${f.id}`)}
                  >
                    <TableCell className="text-sm font-medium">{f.fileName}</TableCell>
                    <TableCell className="text-sm">{f.category}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatRelativeTime(f.uploadedAt)}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm">{f.uploadedBy}</TableCell>
                    <TableCell className="text-right text-sm">
                      {f.totalRecords.toLocaleString()}
                    </TableCell>
                    <TableCell
                      className={
                        f.failedRecords > 0
                          ? "text-right text-sm font-medium text-red-600"
                          : "text-right text-sm"
                      }
                    >
                      {f.failedRecords.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <FileStatusBadge status={f.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Showing {activeTab === "connections" ? connections.length : files.length} of{" "}
          {activeTab === "connections" ? connections.length : files.length} entries
        </span>
        <div className="flex items-center gap-2">
          <span>Rows per page</span>
          <Select value={rowsPerPage} onValueChange={setRowsPerPage}>
            <SelectTrigger className="h-8 w-16">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <ConnectIntegrationDialog
        open={connectOpen}
        onOpenChange={setConnectOpen}
        onConnected={handleConnected}
      />
      <UploadDataDialog
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        onUploaded={handleUploaded}
      />
      <ManageConnectionDialog
        open={manageOpen}
        onOpenChange={setManageOpen}
        connection={manageTarget}
        onDisconnect={() => manageTarget && handleDisconnect(manageTarget.id)}
      />
    </div>
  );
}
