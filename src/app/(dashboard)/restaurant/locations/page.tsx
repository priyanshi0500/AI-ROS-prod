"use client";

import { Fragment, useState } from "react";
import {
  Building2,
  ChevronDown,
  ChevronRight,
  MapPin,
  Star,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { mockLocations } from "@/lib/mock-data";
import { useSelectedLocation } from "@/lib/location-context";

type LocationStatus = "healthy" | "watch" | "new";

interface Review {
  author: string;
  rating: number;
  comment: string;
}

interface RestaurantLocation {
  id: string;
  code: string;
  name: string;
  city: string;
  region: string;
  manager: string;
  storeType: "Flagship" | "Express" | "Neighborhood" | "Mall";
  seats: number;
  reservationsToday: number;
  reservationsUpcoming: number;
  avgDailySales: number;
  weeklySales: number;
  laborPct: number;
  guestSatisfaction: number;
  status: LocationStatus;
  recentReviews: Review[];
}

const locations: RestaurantLocation[] = [
  {
    id: "loc-nyc-01",
    code: "NYC-01",
    name: "Downtown Flagship",
    city: "New York",
    region: "East",
    manager: "Sarah Chen",
    storeType: "Flagship",
    seats: 148,
    reservationsToday: 126,
    reservationsUpcoming: 214,
    avgDailySales: 18450,
    weeklySales: 129150,
    laborPct: 27.8,
    guestSatisfaction: 4.7,
    status: "healthy",
    recentReviews: [
      { author: "Jordan M.", rating: 5, comment: "Best flagship location in the city, service was fast and friendly." },
      { author: "Priya K.", rating: 4, comment: "Great food, a bit of a wait during peak hours." },
    ],
  },
  {
    id: "loc-nyc-02",
    code: "NYC-02",
    name: "Midtown Express",
    city: "New York",
    region: "East",
    manager: "Mike Johnson",
    storeType: "Express",
    seats: 74,
    reservationsToday: 52,
    reservationsUpcoming: 88,
    avgDailySales: 9850,
    weeklySales: 68950,
    laborPct: 31.2,
    guestSatisfaction: 4.2,
    status: "watch",
    recentReviews: [
      { author: "Alex T.", rating: 4, comment: "Quick service, good for a lunch break." },
      { author: "Sam R.", rating: 3, comment: "Order was slightly off but staff fixed it quickly." },
    ],
  },
  {
    id: "loc-bkn-01",
    code: "BKN-01",
    name: "Brooklyn Heights",
    city: "Brooklyn",
    region: "East",
    manager: "Tom Wilson",
    storeType: "Neighborhood",
    seats: 96,
    reservationsToday: 68,
    reservationsUpcoming: 112,
    avgDailySales: 12100,
    weeklySales: 84700,
    laborPct: 28.4,
    guestSatisfaction: 4.5,
    status: "healthy",
    recentReviews: [
      { author: "Casey L.", rating: 5, comment: "Cozy neighborhood spot with consistently great food." },
      { author: "Morgan D.", rating: 4, comment: "Friendly staff, would come back again." },
    ],
  },
  {
    id: "loc-chi-01",
    code: "CHI-01",
    name: "Magnificent Mile",
    city: "Chicago",
    region: "Central",
    manager: "Lisa Park",
    storeType: "Mall",
    seats: 88,
    reservationsToday: 61,
    reservationsUpcoming: 97,
    avgDailySales: 10980,
    weeklySales: 76860,
    laborPct: 29.1,
    guestSatisfaction: 4.4,
    status: "healthy",
    recentReviews: [
      { author: "Riley P.", rating: 4, comment: "Convenient mall location, food came out fast." },
      { author: "Taylor S.", rating: 5, comment: "Surprisingly good for a mall restaurant." },
    ],
  },
  {
    id: "loc-atl-01",
    code: "ATL-01",
    name: "Buckhead Garden",
    city: "Atlanta",
    region: "South",
    manager: "David Kim",
    storeType: "Flagship",
    seats: 132,
    reservationsToday: 83,
    reservationsUpcoming: 145,
    avgDailySales: 14320,
    weeklySales: 100240,
    laborPct: 26.9,
    guestSatisfaction: 4.8,
    status: "healthy",
    recentReviews: [
      { author: "Jamie F.", rating: 5, comment: "Beautiful garden patio, wonderful service." },
      { author: "Drew H.", rating: 5, comment: "Our go-to spot for special occasions." },
    ],
  },
  {
    id: "loc-aus-01",
    code: "AUS-01",
    name: "South Congress",
    city: "Austin",
    region: "South",
    manager: "Amy Rodriguez",
    storeType: "Neighborhood",
    seats: 90,
    reservationsToday: 49,
    reservationsUpcoming: 79,
    avgDailySales: 8740,
    weeklySales: 61180,
    laborPct: 30.4,
    guestSatisfaction: 4.3,
    status: "new",
    recentReviews: [
      { author: "Skyler B.", rating: 4, comment: "New spot, already has great energy and food." },
      { author: "Reese N.", rating: 4, comment: "Solid menu, looking forward to seeing it grow." },
    ],
  },
];

function getStatusBadge(status: LocationStatus) {
  switch (status) {
    case "healthy":
      return <Badge variant="success">Healthy</Badge>;
    case "watch":
      return <Badge variant="warning">Watch</Badge>;
    case "new":
      return <Badge variant="secondary">New</Badge>;
  }
}

function getLaborColor(laborPct: number) {
  if (laborPct <= 28) return "text-green-600";
  if (laborPct <= 30) return "text-amber-600";
  return "text-red-600";
}

export default function RestaurantLocationsPage() {
  const { selectedLocationId } = useSelectedLocation();
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const selectedLocationName = mockLocations.find(
    (loc) => loc.id === selectedLocationId
  )?.name;
  const filteredLocations = locations.filter(
    (location) => location.name === selectedLocationName
  );

  function toggleExpanded(id: string) {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  const totalLocations = filteredLocations.length;
  const totalSeats = filteredLocations.reduce((sum, location) => sum + location.seats, 0);
  const averageSales = totalLocations
    ? Math.round(
        filteredLocations.reduce((sum, location) => sum + location.avgDailySales, 0) /
          totalLocations
      )
    : 0;
  const averageSatisfaction = totalLocations
    ? filteredLocations.reduce((sum, location) => sum + location.guestSatisfaction, 0) /
      totalLocations
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Restaurant Management
        </h1>
        <p className="text-muted-foreground">
          {selectedLocationName
            ? `Restaurant data for ${selectedLocationName}`
            : "Restaurant data for the selected location"}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Locations</p>
              <p className="text-2xl font-bold">{totalLocations}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-emerald-100 p-2 text-emerald-600">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Seats</p>
              <p className="text-2xl font-bold">{totalSeats}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-amber-100 p-2 text-amber-600">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Avg Daily Sales</p>
              <p className="text-2xl font-bold">
                ${averageSales.toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-violet-100 p-2 text-violet-600">
              <Star className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Guest Rating</p>
              <p className="text-2xl font-bold">
                {averageSatisfaction.toFixed(1)}/5
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8" />
                <TableHead>Location</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>Manager</TableHead>
                <TableHead>Format</TableHead>
                <TableHead className="text-right">Seats</TableHead>
                <TableHead className="text-right">Reservations</TableHead>
                <TableHead className="text-right">Avg Sales</TableHead>
                <TableHead className="text-right">Labor %</TableHead>
                <TableHead className="text-right">Rating</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLocations.map((location) => {
                const expanded = expandedIds.has(location.id);
                return (
                  <Fragment key={location.id}>
                    <TableRow
                      className="cursor-pointer"
                      onClick={() => toggleExpanded(location.id)}
                    >
                      <TableCell>
                        {expanded ? (
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div>
                            <p className="font-medium">{location.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {location.code} • {location.city}
                            </p>
                          </div>
                          {getStatusBadge(location.status)}
                        </div>
                      </TableCell>
                      <TableCell>{location.region}</TableCell>
                      <TableCell>{location.manager}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{location.storeType}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {location.seats}
                      </TableCell>
                      <TableCell className="text-right">
                        {location.reservationsToday}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        ${location.avgDailySales.toLocaleString()}
                      </TableCell>
                      <TableCell
                        className={cn(
                          "text-right font-medium",
                          getLaborColor(location.laborPct)
                        )}
                      >
                        {location.laborPct.toFixed(1)}%
                      </TableCell>
                      <TableCell className="text-right">
                        {location.guestSatisfaction.toFixed(1)}
                      </TableCell>
                    </TableRow>
                    {expanded && (
                      <TableRow className="bg-muted/30 hover:bg-muted/30">
                        <TableCell />
                        <TableCell colSpan={9}>
                          <div className="grid gap-6 py-2 md:grid-cols-3">
                            <div>
                              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Reservations
                              </p>
                              <p className="text-sm">
                                Today:{" "}
                                <span className="font-medium">
                                  {location.reservationsToday}
                                </span>
                              </p>
                              <p className="text-sm">
                                Upcoming:{" "}
                                <span className="font-medium">
                                  {location.reservationsUpcoming}
                                </span>
                              </p>
                            </div>
                            <div>
                              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Sales
                              </p>
                              <p className="text-sm">
                                Avg Daily:{" "}
                                <span className="font-medium">
                                  ${location.avgDailySales.toLocaleString()}
                                </span>
                              </p>
                              <p className="text-sm">
                                Weekly:{" "}
                                <span className="font-medium">
                                  ${location.weeklySales.toLocaleString()}
                                </span>
                              </p>
                            </div>
                            <div>
                              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Recent Reviews
                              </p>
                              <div className="space-y-2">
                                {location.recentReviews.map((review, idx) => (
                                  <div key={idx} className="text-sm">
                                    <div className="flex items-center gap-1">
                                      <span className="font-medium">
                                        {review.author}
                                      </span>
                                      <span className="flex items-center text-amber-500">
                                        <Star className="h-3 w-3 fill-current" />
                                        {review.rating}
                                      </span>
                                    </div>
                                    <p className="text-muted-foreground">
                                      {review.comment}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </Fragment>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
