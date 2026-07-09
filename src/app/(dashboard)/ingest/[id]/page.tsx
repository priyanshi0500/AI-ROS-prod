"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Filter,
  RefreshCw,
  MoreHorizontal,
  Settings,
  Trash2,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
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
import { StatCard } from "@/components/shared/ingest/stat-card";
import { ConnectionIcon } from "@/components/shared/ingest/connection-icon";
import {
  ConnectionStatusBadge,
  FileStatusBadge,
} from "@/components/shared/ingest/status-badge";
import { ManageConnectionDialog } from "@/components/shared/ingest/manage-connection-dialog";
import { IngestVolumeChart } from "@/components/charts/ingest-volume-chart";
import {
  getConnectionById,
  getFileById,
  generateIngestRecords,
  ingestColumns,
} from "@/lib/mock-ingest-data";
import { IngestConnection } from "@/types";

const ROWS_PER_PAGE = 10;

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
    timeZoneName: "short",
  });
}

export default function IngestDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const connection = getConnectionById(id);
  const file = connection ? undefined : getFileById(id);

  const [view, setView] = useState<"list" | "chart">("list");
  const [page, setPage] = useState(1);
  const [manageOpen, setManageOpen] = useState(false);
  const [connectionState, setConnectionState] = useState<IngestConnection | null>(
    connection ?? null
  );

  const category = connection?.category ?? file?.category;
  const records = useMemo(
    () => (category ? generateIngestRecords(category, 42) : []),
    [category]
  );
  const columns = category ? ingestColumns[category] : [];

  const totalPages = Math.max(1, Math.ceil(records.length / ROWS_PER_PAGE));
  const pageRecords = records.slice(
    (page - 1) * ROWS_PER_PAGE,
    page * ROWS_PER_PAGE
  );

  if (!connection && !file) {
    notFound();
  }

  const title = connection?.name ?? file?.fileName ?? "";

  return (
    <div className="space-y-6">
      {/* Breadcrumb & Back */}
      <div className="flex items-center gap-4">
        <Link href="/ingest">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Data Pipeline & Storage
          </Button>
        </Link>
        <Separator orientation="vertical" className="h-6" />
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/ingest" className="hover:underline">
            Dashboard
          </Link>
          <span>/</span>
          <Link href="/ingest" className="hover:underline">
            Data Pipeline & Storage
          </Link>
          <span>/</span>
          <span className="font-medium text-foreground">{title}</span>
        </div>
      </div>

      {/* Header card */}
      <Card>
        <CardContent className="flex items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-3">
            {connectionState ? (
              <ConnectionIcon vendor={connectionState.vendor} />
            ) : (
              <ConnectionIcon vendor={file?.category.toLowerCase() ?? ""} />
            )}
            <div>
              <p className="text-lg font-semibold">{title}</p>
              <p className="text-sm text-muted-foreground">
                {connectionState ? connectionState.maskedAccount : `Uploaded by ${file?.uploadedBy}`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {connectionState ? (
              <ConnectionStatusBadge status={connectionState.status} />
            ) : (
              file && <FileStatusBadge status={file.status} />
            )}
            {connectionState && (
              <Button size="sm" className="gap-1.5">
                <RefreshCw className="h-3.5 w-3.5" />
                Resync
              </Button>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {connectionState && (
                  <DropdownMenuItem onClick={() => setManageOpen(true)}>
                    <Settings className="mr-2 h-4 w-4" />
                    Manage
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  {connectionState ? "Disconnect" : "Delete File"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardContent>
      </Card>

      {/* Stat row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {connectionState ? (
          <>
            <StatCard
              label="Last Synced"
              value={new Date(connectionState.lastSyncedAt).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
              })}
            />
            <StatCard label="Sync Frequency" value={connectionState.syncFrequency} />
            <StatCard
              label="Total Records Processed"
              value={connectionState.totalRecords.toLocaleString()}
            />
            <StatCard
              label="Total Failed Records"
              value={connectionState.failedRecords.toLocaleString()}
            />
          </>
        ) : (
          file && (
            <>
              <StatCard label="Uploaded On" value={formatDateTime(file.uploadedAt)} />
              <StatCard label="Uploaded By" value={file.uploadedBy} />
              <StatCard
                label="Total Records Processed"
                value={file.totalRecords.toLocaleString()}
              />
              <StatCard
                label="Total Failed Records"
                value={file.failedRecords.toLocaleString()}
              />
            </>
          )
        )}
      </div>

      {/* View controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={view} onValueChange={(v) => setView(v as "list" | "chart")}>
          <TabsList>
            <TabsTrigger value="list">List View</TabsTrigger>
            <TabsTrigger value="chart">Chart View</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            Date Range
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Filter className="h-3.5 w-3.5" />
            All Filters
          </Button>
        </div>
      </div>

      {view === "list" ? (
        <>
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Date/Time</TableHead>
                    {columns.map((col) => (
                      <TableHead
                        key={col.key}
                        className={col.align === "right" ? "text-right" : undefined}
                      >
                        {col.label}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pageRecords.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="text-sm font-mono">{record.id}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatDateTime(record.dateTime)}
                        </span>
                      </TableCell>
                      {columns.map((col) => (
                        <TableCell
                          key={col.key}
                          className={
                            col.align === "right" ? "text-right text-sm" : "text-sm"
                          }
                        >
                          {record.values[col.key]}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              Showing {pageRecords.length} of {records.length} row(s)
            </span>
            <div className="flex items-center gap-3">
              <span>
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        </>
      ) : (
        <Card>
          <CardContent className="pt-6">
            <IngestVolumeChart records={records} />
          </CardContent>
        </Card>
      )}

      <ManageConnectionDialog
        open={manageOpen}
        onOpenChange={setManageOpen}
        connection={connectionState}
        onSave={(updates) =>
          setConnectionState((prev) =>
            prev ? { ...prev, syncFrequency: updates.syncFrequency } : prev
          )
        }
      />
    </div>
  );
}
