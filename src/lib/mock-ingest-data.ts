import {
  IngestCategory,
  IngestColumn,
  IngestConnection,
  IngestDataRecord,
  IngestFile,
} from "@/types";

// Deterministic PRNG so server-rendered and hydrated output always match.
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

export const ingestConnections: IngestConnection[] = [
  {
    id: "toast",
    name: "Toast",
    vendor: "toast",
    category: "POS",
    maskedAccount: "jo****@doe.com",
    status: "connected",
    lastSyncedAt: "2026-07-08T12:10:00Z",
    syncFrequency: "Every 24 hrs",
    totalRecords: 12321,
    failedRecords: 221,
  },
  {
    id: "harri",
    name: "harri",
    vendor: "harri",
    category: "Labor",
    maskedAccount: "jo****@doe.com",
    status: "connected",
    lastSyncedAt: "2026-07-08T12:10:00Z",
    syncFrequency: "Every 24 hrs",
    totalRecords: 12321,
    failedRecords: 221,
  },
  {
    id: "resy",
    name: "Resy",
    vendor: "resy",
    category: "Reservations",
    maskedAccount: "jo****@doe.com",
    status: "connected",
    lastSyncedAt: "2026-07-08T12:10:00Z",
    syncFrequency: "Every 24 hrs",
    totalRecords: 12321,
    failedRecords: 221,
  },
  {
    id: "sevenrooms",
    name: "SevenRooms",
    vendor: "sevenrooms",
    category: "Reservations",
    maskedAccount: "re****@doe.com",
    status: "connected",
    lastSyncedAt: "2026-07-08T11:25:00Z",
    syncFrequency: "Every 6 hrs",
    totalRecords: 4820,
    failedRecords: 12,
  },
  {
    id: "sage-intacct",
    name: "Sage Intacct",
    vendor: "sage",
    category: "Financial",
    maskedAccount: "fi****@doe.com",
    status: "degraded",
    lastSyncedAt: "2026-07-08T06:00:00Z",
    syncFrequency: "Every 24 hrs",
    totalRecords: 1560,
    failedRecords: 84,
  },
  {
    id: "paylocity",
    name: "Paylocity",
    vendor: "paylocity",
    category: "Payroll",
    maskedAccount: "pa****@doe.com",
    status: "disconnected",
    lastSyncedAt: "2026-07-06T23:00:00Z",
    syncFrequency: "Every 24 hrs",
    totalRecords: 0,
    failedRecords: 1,
  },
];

export const ingestFiles: IngestFile[] = [
  {
    id: "file-toast-main-bar",
    fileName: "Toast - Main Bar.csv",
    category: "POS",
    status: "processed",
    uploadedAt: "2026-07-08T12:10:00Z",
    uploadedBy: "John Doe",
    totalRecords: 12321,
    failedRecords: 221,
  },
  {
    id: "file-labor-week27",
    fileName: "Labor Hours - Week 27.csv",
    category: "Labor",
    status: "processed",
    uploadedAt: "2026-07-07T09:40:00Z",
    uploadedBy: "Sarah Chen",
    totalRecords: 862,
    failedRecords: 4,
  },
  {
    id: "file-reservations-june",
    fileName: "Reservations - June.csv",
    category: "Reservations",
    status: "processing",
    uploadedAt: "2026-07-08T08:05:00Z",
    uploadedBy: "Mike Johnson",
    totalRecords: 3140,
    failedRecords: 0,
  },
  {
    id: "file-payroll-q2",
    fileName: "Payroll Export - Q2.csv",
    category: "Payroll",
    status: "failed",
    uploadedAt: "2026-07-06T23:00:00Z",
    uploadedBy: "System",
    totalRecords: 0,
    failedRecords: 340,
  },
  {
    id: "file-invoices-batch12",
    fileName: "Invoices - Batch 12.csv",
    category: "Financial",
    status: "processed",
    uploadedAt: "2026-07-05T18:00:00Z",
    uploadedBy: "Tom Wilson",
    totalRecords: 214,
    failedRecords: 6,
  },
];

export const ingestColumns: Record<IngestCategory, IngestColumn[]> = {
  POS: [
    { key: "posSource", label: "POS Source" },
    { key: "netSales", label: "Net Sales", align: "right" },
    { key: "totalGuests", label: "Total Guests", align: "right" },
  ],
  Labor: [
    { key: "scheduledHrs", label: "Scheduled Hrs", align: "right" },
    { key: "actualHrs", label: "Actual Hrs", align: "right" },
    { key: "overtime", label: "Overtime", align: "right" },
    { key: "laborCost", label: "Labor Cost", align: "right" },
    { key: "laborPct", label: "Labor %", align: "right" },
  ],
  Reservations: [
    { key: "reservations", label: "Reservations", align: "right" },
    { key: "covers", label: "Covers", align: "right" },
    { key: "cancellations", label: "Cancellations", align: "right" },
    { key: "reservationRev", label: "Reservation Rev", align: "right" },
    { key: "avgPartySize", label: "Avg Party Size", align: "right" },
  ],
  Financial: [
    { key: "vendor", label: "Vendor" },
    { key: "invoiceAmount", label: "Invoice Amount", align: "right" },
    { key: "glCode", label: "GL Code" },
    { key: "status", label: "Status" },
  ],
  Payroll: [
    { key: "employeeCount", label: "Employee Count", align: "right" },
    { key: "grossPay", label: "Gross Pay", align: "right" },
    { key: "deductions", label: "Deductions", align: "right" },
    { key: "netPay", label: "Net Pay", align: "right" },
  ],
};

function randomRowValues(
  category: IngestCategory,
  rand: () => number
): Record<string, string | number> {
  switch (category) {
    case "POS": {
      const sources = ["Toast - Main Bar", "Toast - Patio", "Toast - Kitchen"];
      return {
        posSource: sources[Math.floor(rand() * sources.length)],
        netSales: `USD ${(150 + rand() * 400).toFixed(2)}`,
        totalGuests: Math.round(2 + rand() * 12),
      };
    }
    case "Labor": {
      const scheduled = Math.round(6 + rand() * 8);
      const actual = scheduled + Math.round(rand() * 3);
      return {
        scheduledHrs: scheduled,
        actualHrs: actual,
        overtime: Math.max(0, actual - scheduled),
        laborCost: `${(actual * (18 + rand() * 12)).toFixed(0)}$`,
        laborPct: `${(10 + rand() * 15).toFixed(0)}%`,
      };
    }
    case "Reservations": {
      const reservations = Math.round(4 + rand() * 20);
      return {
        reservations,
        covers: reservations + Math.round(rand() * 10),
        cancellations: Math.round(rand() * 3),
        reservationRev: `${(reservations * (40 + rand() * 60)).toFixed(0)}$`,
        avgPartySize: (2 + rand() * 3).toFixed(1),
      };
    }
    case "Financial": {
      const vendors = ["Sysco Foods", "US Foods", "Republic National", "Ecolab"];
      const statuses = ["Posted", "Pending", "Review"];
      return {
        vendor: vendors[Math.floor(rand() * vendors.length)],
        invoiceAmount: `$${(200 + rand() * 4000).toFixed(2)}`,
        glCode: `50${Math.floor(rand() * 90)}`,
        status: statuses[Math.floor(rand() * statuses.length)],
      };
    }
    case "Payroll": {
      const employeeCount = Math.round(20 + rand() * 40);
      const gross = employeeCount * (400 + rand() * 300);
      const deductions = gross * 0.22;
      return {
        employeeCount,
        grossPay: `$${gross.toFixed(2)}`,
        deductions: `$${deductions.toFixed(2)}`,
        netPay: `$${(gross - deductions).toFixed(2)}`,
      };
    }
  }
}

export function generateIngestRecords(
  category: IngestCategory,
  count: number,
  seed = 42
): IngestDataRecord[] {
  const rand = seededRandom(seed);
  const records: IngestDataRecord[] = [];
  const baseDate = new Date("2026-07-08T12:10:00Z");
  for (let i = 0; i < count; i++) {
    const d = new Date(baseDate.getTime() - i * 45 * 60 * 1000);
    records.push({
      id: String(12312 + i),
      dateTime: d.toISOString(),
      values: randomRowValues(category, rand),
    });
  }
  return records;
}

export function getConnectionById(id: string): IngestConnection | undefined {
  return ingestConnections.find((c) => c.id === id);
}

export function getFileById(id: string): IngestFile | undefined {
  return ingestFiles.find((f) => f.id === id);
}
