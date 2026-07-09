"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";
import { IngestDataRecord } from "@/types";

interface IngestVolumeChartProps {
  records: IngestDataRecord[];
}

export function IngestVolumeChart({ records }: IngestVolumeChartProps) {
  const data = [...records]
    .reverse()
    .map((r) => ({
      time: new Date(r.dateTime).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }),
      records: 1,
    }))
    .reduce<{ time: string; records: number }[]>((acc, cur) => {
      const existing = acc.find((a) => a.time === cur.time);
      if (existing) existing.records += 1;
      else acc.push({ ...cur });
      return acc;
    }, []);

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis dataKey="time" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
        <RechartsTooltip
          contentStyle={{ fontSize: 12, borderRadius: 8 }}
          cursor={{ fill: "hsl(220 70% 55% / 0.08)" }}
        />
        <Bar dataKey="records" fill="hsl(220 70% 55%)" radius={[3, 3, 0, 0]} name="Records" />
      </BarChart>
    </ResponsiveContainer>
  );
}
