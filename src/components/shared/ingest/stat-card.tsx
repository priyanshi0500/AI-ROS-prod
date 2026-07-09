import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  changeLabel?: string;
  changeVariant?: "success" | "warning" | "destructive";
  helpText?: string;
  className?: string;
}

export function StatCard({
  label,
  value,
  changeLabel,
  changeVariant = "success",
  helpText,
  className,
}: StatCardProps) {
  return (
    <Card className={cn(className)}>
      <CardContent className="p-5">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 text-2xl font-semibold tracking-tight">{value}</p>
        {(changeLabel || helpText) && (
          <div className="mt-2 flex items-center gap-2">
            {changeLabel && (
              <Badge variant={changeVariant} className="px-1.5 py-0 text-[11px]">
                {changeLabel}
              </Badge>
            )}
            {helpText && (
              <span className="text-xs text-muted-foreground">{helpText}</span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
