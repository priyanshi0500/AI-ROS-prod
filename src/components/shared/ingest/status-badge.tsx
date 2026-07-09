import { CheckCircle2, AlertTriangle, XCircle, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { IngestFileStatus, IngestStatus } from "@/types";

const connectionStatusConfig: Record<
  IngestStatus,
  { label: string; variant: "success" | "warning" | "destructive"; icon: typeof CheckCircle2 }
> = {
  connected: { label: "Connected", variant: "success", icon: CheckCircle2 },
  degraded: { label: "Degraded", variant: "warning", icon: AlertTriangle },
  disconnected: { label: "Disconnected", variant: "destructive", icon: XCircle },
};

const fileStatusConfig: Record<
  IngestFileStatus,
  { label: string; variant: "success" | "warning" | "destructive"; icon: typeof CheckCircle2 }
> = {
  processed: { label: "Processed", variant: "success", icon: CheckCircle2 },
  processing: { label: "Processing", variant: "warning", icon: Loader2 },
  failed: { label: "Failed", variant: "destructive", icon: XCircle },
};

export function ConnectionStatusBadge({ status }: { status: IngestStatus }) {
  const config = connectionStatusConfig[status];
  const Icon = config.icon;
  return (
    <Badge variant={config.variant} className="gap-1">
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}

export function FileStatusBadge({ status }: { status: IngestFileStatus }) {
  const config = fileStatusConfig[status];
  const Icon = config.icon;
  return (
    <Badge variant={config.variant} className="gap-1">
      <Icon className={cnIf(status === "processing")} />
      {config.label}
    </Badge>
  );
}

function cnIf(spinning: boolean) {
  return spinning ? "h-3 w-3 animate-spin" : "h-3 w-3";
}
