"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Plus, Search, Filter, Grid, List, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { VehicleCard } from "@/components/common/vehicle-card";
import { EmptyState } from "@/components/common/empty-state";
import { mockVehicles, Vehicle } from "@/data/mock-data";
import { cn } from "@/lib/utils";

type ViewMode = "grid" | "list";
type SortOption = "name" | "year" | "mileage" | "status";
type FilterOption = "all" | "up-to-date" | "due-soon" | "overdue";

export default function VehiclesPage() {
  // ...existing code for state, filtering, sorting, VehicleListItem...
  const router = useRouter();
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = React.useState<ViewMode>("grid");
  const [searchTerm, setSearchTerm] = React.useState("");
  const [sortBy, setSortBy] = React.useState<SortOption>("name");
  const [filterBy, setFilterBy] = React.useState<FilterOption>("all");

  // Initialize from URL params
  React.useEffect(() => {
    const q = searchParams.get("q") ?? "";
    const filter = (searchParams.get("filter") as FilterOption) ?? "all";
    const sort = (searchParams.get("sort") as SortOption) ?? "name";
    const view = (searchParams.get("view") as ViewMode) ?? "grid";
    setSearchTerm(q);
    if (["all", "up-to-date", "due-soon", "overdue"].includes(filter)) {
      setFilterBy(filter);
    }
    if (["name", "year", "mileage", "status"].includes(sort)) {
      setSortBy(sort);
    }
    setViewMode(view === "list" ? "list" : "grid");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateURL = React.useCallback(
    (
      state?: Partial<{
        q: string;
        filter: FilterOption;
        sort: SortOption;
        view: ViewMode;
      }>
    ) => {
      const params = new URLSearchParams();
      const q = state?.q ?? searchTerm;
      const filter = state?.filter ?? filterBy;
      const sort = state?.sort ?? sortBy;
      const view = state?.view ?? viewMode;
      if (q) params.set("q", q);
      if (filter !== "all") params.set("filter", filter);
      if (sort !== "name") params.set("sort", sort);
      if (view === "list") params.set("view", view);
      const qs = params.toString();
      router.replace(`/dashboard/vehicles${qs ? `?${qs}` : ""}`);
    },
    [router, searchTerm, filterBy, sortBy, viewMode]
  );

  React.useEffect(() => {
    updateURL();
  }, [searchTerm, filterBy, sortBy, viewMode, updateURL]);

  const filteredAndSortedVehicles = React.useMemo(() => {
    const filtered = mockVehicles.filter((vehicle) => {
      const matchesSearch =
        vehicle.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicle.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        `${vehicle.year}`.includes(searchTerm);
      const matchesFilter = filterBy === "all" || vehicle.status === filterBy;
      return matchesSearch && matchesFilter;
    });
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return `${a.make} ${a.model}`.localeCompare(`${b.make} ${b.model}`);
        case "year":
          return b.year - a.year;
        case "mileage":
          return a.mileage - b.mileage;
        case "status":
          const statusOrder = { overdue: 0, "due-soon": 1, "up-to-date": 2 };
          return statusOrder[a.status] - statusOrder[b.status];
        default:
          return 0;
      }
    });
    return filtered;
  }, [searchTerm, sortBy, filterBy]);

  const statusCounts = React.useMemo(() => {
    return mockVehicles.reduce(
      (acc, vehicle) => {
        acc[vehicle.status] = (acc[vehicle.status] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );
  }, []);

  const VehicleListItem = ({ vehicle }: { vehicle: Vehicle }) => (
    <Card className="card-hover">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="h-16 w-16 bg-muted rounded-lg flex items-center justify-center">
              {vehicle.image ? (
                <Image
                  src={vehicle.image}
                  alt={`${vehicle.make} ${vehicle.model}`}
                  width={64}
                  height={64}
                  className="object-cover rounded-lg"
                />
              ) : (
                <Car className="h-8 w-8 text-muted-foreground" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-lg">
                {vehicle.year} {vehicle.make} {vehicle.model}
              </h3>
              <p className="text-sm text-muted-foreground">
                {vehicle.color}  {vehicle.mileage.toLocaleString()} miles
              </p>
              <div className="flex items-center gap-2 mt-1">
                <Badge
                  variant={
                    vehicle.status === "overdue"
                      ? "danger"
                      : vehicle.status === "due-soon"
                        ? "warning"
                        : "success"
                  }
                  className="text-xs"
                >
                  {vehicle.status === "up-to-date"
                    ? "Up to date"
                    : vehicle.status === "due-soon"
                      ? "Due soon"
                      : "Overdue"}
                </Badge>
                {vehicle.upcomingCount > 0 && (
                  <span className="text-xs text-muted-foreground">
                    {vehicle.upcomingCount} upcoming
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="text-right space-y-2">
            <div className="text-sm text-muted-foreground">
              Last service: {vehicle.lastService || "Never"}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link href={`/dashboard/vehicles/${vehicle.id}`}>
                  View Details
                </Link>
              </Button>
              <Button size="sm" asChild>
                <Link href={`/dashboard/services/add?vehicleId=${vehicle.id}`}>
                  Log Service
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      {/* Page Header */}
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-heading text-steel-900 dark:text-steel-100">
            Vehicles
          </h2>
          <p className="text-steel-600 dark:text-steel-400">
            Manage your vehicle fleet and maintenance schedules
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button asChild>
            <Link href="/dashboard/vehicles/add">
              <Plus className="mr-2 h-4 w-4" />
              Add Vehicle
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Vehicles
            </CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockVehicles.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Up to Date</CardTitle>
            <div className="h-3 w-3 rounded-full bg-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {statusCounts["up-to-date"] || 0}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Due Soon</CardTitle>
            <div className="h-3 w-3 rounded-full bg-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {statusCounts["due-soon"] || 0}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <div className="h-3 w-3 rounded-full bg-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {statusCounts["overdue"] || 0}
            </div>
          </CardContent>
        </Card>
      </div>
      {/* Controls */}
      <Card className="mt-4">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-steel-600 dark:text-steel-400" />
              <Input
                placeholder="Search vehicles..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select
                value={filterBy}
                onValueChange={(value) => setFilterBy(value as FilterOption)}
              >
                <SelectTrigger className="w-[140px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="up-to-date">Up to Date</SelectItem>
                  <SelectItem value="due-soon">Due Soon</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={sortBy}
                onValueChange={(value) => setSortBy(value as SortOption)}
              >
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="year">Year</SelectItem>
                  <SelectItem value="mileage">Mileage</SelectItem>
                  <SelectItem value="status">Status</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex border rounded-md">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  className="rounded-r-none"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  className="rounded-l-none"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      {/* Vehicles Display */}
      {filteredAndSortedVehicles.length === 0 ? (
        <EmptyState
          icon={Car}
          title={
            searchTerm || filterBy !== "all"
              ? "No vehicles found"
              : "No vehicles yet"
          }
          description={
            searchTerm || filterBy !== "all"
              ? "Try adjusting your search or filter criteria."
              : "Add your first vehicle to start tracking maintenance schedules."
          }
          action={
            <Button asChild>
              <Link href="/dashboard/vehicles/add">
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Vehicle
              </Link>
            </Button>
          }
        />
      ) : (
        <div
          className={cn(
            viewMode === "grid"
              ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              : "space-y-4"
          )}
        >
          {filteredAndSortedVehicles.map((vehicle) =>
            viewMode === "grid" ? (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ) : (
              <VehicleListItem key={vehicle.id} vehicle={vehicle} />
            )
          )}
        </div>
      )}
      {/* Results Summary */}
      {filteredAndSortedVehicles.length > 0 && (
        <div className="text-center text-sm text-muted-foreground">
          Showing {filteredAndSortedVehicles.length} of {mockVehicles.length}{" "}
          vehicles
          {(searchTerm || filterBy !== "all") && (
            <Button
              variant="link"
              className="ml-2 h-auto p-0 text-xs"
              onClick={() => {
                setSearchTerm("");
                setFilterBy("all");
                setSortBy("name");
                updateURL({ q: "", filter: "all", sort: "name" });
              }}
            >
              Clear filters
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
