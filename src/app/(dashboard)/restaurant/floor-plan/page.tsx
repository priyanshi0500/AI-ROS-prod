"use client";

import { useState } from "react";
import {
  Plus, Search, Edit2, Trash2, Eye, EyeOff, Tag, ChefHat, DollarSign, MoreHorizontal
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  cost: number;
  status: "active" | "inactive" | "86d";
  tags: string[];
  allergens: string[];
  popularity: "high" | "medium" | "low";
}

const menuItems: MenuItem[] = [
  { id: "m1", name: "Grilled Salmon", description: "Atlantic salmon, lemon butter, seasonal veg", category: "Mains", price: 32, cost: 9.6, status: "active", tags: ["GF", "Signature"], allergens: ["Fish"], popularity: "high" },
  { id: "m2", name: "Truffle Risotto", description: "Arborio rice, black truffle, parmesan, chives", category: "Mains", price: 28, cost: 7.0, status: "active", tags: ["V", "Signature"], allergens: ["Dairy", "Gluten"], popularity: "high" },
  { id: "m3", name: "Caesar Salad", description: "Romaine, house dressing, croutons, anchovies", category: "Starters", price: 14, cost: 3.2, status: "active", tags: [], allergens: ["Gluten", "Fish", "Dairy"], popularity: "medium" },
  { id: "m4", name: "Beef Tartare", description: "Hand-cut tenderloin, capers, egg yolk, toast", category: "Starters", price: 18, cost: 5.4, status: "active", tags: ["Signature"], allergens: ["Egg", "Gluten"], popularity: "medium" },
  { id: "m5", name: "Chocolate Lava Cake", description: "Warm chocolate cake, vanilla gelato, berries", category: "Desserts", price: 12, cost: 2.8, status: "active", tags: ["V"], allergens: ["Dairy", "Egg", "Gluten"], popularity: "high" },
  { id: "m6", name: "Lobster Bisque", description: "Butter-poached lobster, cream, cognac", category: "Starters", price: 22, cost: 8.8, status: "86d", tags: ["Signature"], allergens: ["Shellfish", "Dairy"], popularity: "high" },
  { id: "m7", name: "Vegan Buddha Bowl", description: "Quinoa, roasted veg, tahini, pomegranate", category: "Mains", price: 22, cost: 4.4, status: "active", tags: ["VG", "GF"], allergens: ["Sesame"], popularity: "low" },
  { id: "m8", name: "NY Strip Steak", description: "12oz prime cut, bone marrow butter, fries", category: "Mains", price: 48, cost: 18.0, status: "active", tags: ["GF"], allergens: [], popularity: "high" },
  { id: "m9", name: "Seasonal Sorbet", description: "Three scoops, rotating fruit flavors", category: "Desserts", price: 9, cost: 1.8, status: "inactive", tags: ["VG", "GF"], allergens: [], popularity: "low" },
  { id: "m10", name: "Burrata Caprese", description: "Fresh burrata, heirloom tomato, basil oil", category: "Starters", price: 16, cost: 4.8, status: "active", tags: ["V", "GF"], allergens: ["Dairy"], popularity: "medium" },
  { id: "m11", name: "Espresso Martini", description: "Vodka, cold brew, coffee liqueur, foam", category: "Cocktails", price: 16, cost: 3.5, status: "active", tags: ["Bestseller"], allergens: [], popularity: "high" },
  { id: "m12", name: "Aperol Spritz", description: "Aperol, prosecco, soda, orange slice", category: "Cocktails", price: 14, cost: 2.8, status: "active", tags: [], allergens: ["Sulfites"], popularity: "high" },
];

const categories = ["All", "Starters", "Mains", "Desserts", "Cocktails"];

function marginColor(margin: number) {
  if (margin >= 70) return "text-green-600";
  if (margin >= 55) return "text-amber-600";
  return "text-red-600";
}

function statusBadge(status: MenuItem["status"]) {
  switch (status) {
    case "active": return <Badge variant="success">Active</Badge>;
    case "inactive": return <Badge variant="outline">Inactive</Badge>;
    case "86d": return <Badge variant="destructive">86'd</Badge>;
  }
}

function popularityDot(p: MenuItem["popularity"]) {
  return (
    <span className={cn(
      "inline-block h-2 w-2 rounded-full",
      p === "high" ? "bg-green-500" : p === "medium" ? "bg-amber-400" : "bg-slate-300"
    )} />
  );
}

export default function MenuPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = menuItems.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalItems = menuItems.length;
  const activeItems = menuItems.filter(i => i.status === "active").length;
  const avgMargin = Math.round(menuItems.reduce((sum, i) => sum + ((i.price - i.cost) / i.price) * 100, 0) / menuItems.length);
  const highPerformers = menuItems.filter(i => i.popularity === "high").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Menu Management</h1>
          <p className="text-muted-foreground">Manage items, pricing, and availability</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Item
        </Button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Items", value: totalItems, icon: <ChefHat className="h-4 w-4" />, color: "text-blue-600" },
          { label: "Active Items", value: activeItems, icon: <Eye className="h-4 w-4" />, color: "text-green-600" },
          { label: "Avg Margin", value: `${avgMargin}%`, icon: <DollarSign className="h-4 w-4" />, color: "text-purple-600" },
          { label: "High Performers", value: highPerformers, icon: <Tag className="h-4 w-4" />, color: "text-amber-600" },
        ].map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="p-5 flex items-center gap-4">
              <div className={cn("rounded-lg p-2 bg-muted", kpi.color)}>{kpi.icon}</div>
              <div>
                <p className="text-xs text-muted-foreground">{kpi.label}</p>
                <p className="text-2xl font-bold">{kpi.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search + Category Tabs */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search items..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList>
            {categories.map((c) => (
              <TabsTrigger key={c} value={c}>{c}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Menu Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Item</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Category</th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">Price</th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">Cost</th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">Margin</th>
                  <th className="text-center px-4 py-3 font-medium text-muted-foreground">Pop.</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Tags</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => {
                  const margin = Math.round(((item.price - item.cost) / item.price) * 100);
                  return (
                    <tr key={item.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-xs text-muted-foreground line-clamp-1">{item.description}</p>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{item.category}</td>
                      <td className="px-4 py-3 text-right font-medium">${item.price}</td>
                      <td className="px-4 py-3 text-right text-muted-foreground">${item.cost.toFixed(2)}</td>
                      <td className={cn("px-4 py-3 text-right font-semibold", marginColor(margin))}>{margin}%</td>
                      <td className="px-4 py-3 text-center">{popularityDot(item.popularity)}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {item.tags.map((t) => (
                            <span key={t} className="text-xs bg-primary/10 text-primary rounded px-1.5 py-0.5">{t}</span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3">{statusBadge(item.status)}</td>
                      <td className="px-4 py-3">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem><Edit2 className="mr-2 h-4 w-4" />Edit</DropdownMenuItem>
                            <DropdownMenuItem>
                              {item.status === "active"
                                ? <><EyeOff className="mr-2 h-4 w-4" />Deactivate</>
                                : <><Eye className="mr-2 h-4 w-4" />Activate</>
                              }
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="mr-2 h-4 w-4" />Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">No items found.</div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
