"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Plus,
  Search,
  Filter,
  Calendar,
  Bell,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/empty-state";
import { StatsCard } from "@/components/common/stats-card";
import { mockReminders, getVehicleById } from "@/data/mock-data";

const reminderTypes = [
  "All Types",
  "Oil Change",
  "Brake Service",
  "Tire Rotation",
  "Annual Inspection",
  "Transmission Service",
  "Battery Check",
  "Air Filter",
  "Cabin Air Filter",
];

type Reminder = {
  id: string;
  type: string;
  description: string;
  dueDate: string;
  dueMileage?: number;
  status: "pending" | "overdue" | "completed";
  priority: "high" | "medium" | "low";
  vehicleId: string;
  notes?: string;
  title?: string;
};

export default function RemindersPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedType, setSelectedType] = React.useState("All Types");
  const [selectedStatus, setSelectedStatus] = React.useState("All");
  const [selectedVehicle, setSelectedVehicle] = React.useState("All Vehicles");
  const [sortBy, setSortBy] = React.useState("priority");

  // Initialize from URL params on mount
  React.useEffect(() => {
    const q = searchParams.get("q") ?? "";
    const type = searchParams.get("type") ?? "All Types";
    const status = searchParams.get("status") ?? "All";
    const vehicle = searchParams.get("vehicle") ?? "All Vehicles";
    const sort = searchParams.get("sort") ?? "priority";
    setSearchTerm(q);
    setSelectedType(type);
    setSelectedStatus(status);
    setSelectedVehicle(vehicle);
    setSortBy(sort);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Helper to update URL without full reload
  const updateURL = React.useCallback(
    (
      updates: Partial<{
        q: string;
        type: string;
        status: string;
        vehicle: string;
        sort: string;
      }>
    ) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (
          value === undefined ||
          value === null ||
          value === "" ||
          (key === "type" && value === "All Types") ||
          (key === "status" && value === "All") ||
          (key === "vehicle" && value === "All Vehicles") ||
          (key === "sort" && value === "priority")
        ) {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      });
      const qs = params.toString();
      router.replace(`/dashboard/reminders${qs ? `?${qs}` : ""}`);
    },
    [router, searchParams]
  );

  // Sync URL when state changes
  React.useEffect(() => {
    updateURL({
      q: searchTerm,
      type: selectedType,
      status: selectedStatus,
      vehicle: selectedVehicle,
      sort: sortBy,
    });
  }, [
    searchTerm,
    selectedType,
    selectedStatus,
    selectedVehicle,
    sortBy,
    updateURL,
  ]);

  // Filter and sort reminders
  const filteredAndSortedReminders = React.useMemo(() => {
    const filtered = (mockReminders as Reminder[]).filter((reminder) => {
      const vehicle = getVehicleById(reminder.vehicleId);
      const vehicleName = vehicle ? `${vehicle.make} ${vehicle.model}` : "";
      const matchesSearch =
        (reminder.title?.toLowerCase().includes(searchTerm.toLowerCase()) ??
          false) ||
        reminder.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicleName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType =
        selectedType === "All Types" || reminder.type === selectedType;
      const matchesStatus =
        selectedStatus === "All" || reminder.status === selectedStatus;
      const matchesVehicle =
        selectedVehicle === "All Vehicles" ||
        reminder.vehicleId === selectedVehicle;
      return matchesSearch && matchesType && matchesStatus && matchesVehicle;
    });
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "priority": {
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        }
        case "due":
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        default:
          return 0;
      }
    });
    return filtered;
  }, [searchTerm, selectedType, selectedStatus, selectedVehicle, sortBy]);

  const vehicles = React.useMemo(() => {
    const uniqueVehicleIds = [
      ...new Set((mockReminders as Reminder[]).map((r) => r.vehicleId)),
    ];
    return uniqueVehicleIds
      .map((id) => {
        const vehicle = getVehicleById(id);
        return vehicle
          ? { id, name: `${vehicle.make} ${vehicle.model}` }
          : null;
      })
      .filter(Boolean) as { id: string; name: string }[];
  }, []);

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      {/* Page Header */}
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-heading text-steel-900 dark:text-steel-100">
            Reminders
          </h2>
          <p className="text-steel-600 dark:text-steel-400">
            Stay on top of upcoming maintenance and important tasks
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button asChild>
            <Link href="/dashboard/reminders/add">
              <Plus className="mr-2 h-4 w-4" />
              Add Reminder
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Reminders"
          value={mockReminders.length}
          icon={Bell}
          description="All reminders tracked"
        />
        <StatsCard
          title="Pending"
          value={
            mockReminders.filter((r: Reminder) => r.status === "pending").length
          }
          icon={Calendar}
          description="Due soon or scheduled"
        />
        <StatsCard
          title="Overdue"
          value={
            mockReminders.filter((r: Reminder) => r.status === "overdue").length
          }
          icon={AlertTriangle}
          description="Past due date"
        />
        <StatsCard
          title="Completed"
          value={
            mockReminders.filter((r: Reminder) => r.status === "completed")
              .length
          }
          icon={CheckCircle2}
          description="Marked as done"
        />
      </div>
      {/* Filters */}
      <Card className="mt-4">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-steel-600 dark:text-steel-400" />
              <Input
                placeholder="Search reminders, vehicles, or descriptions..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select
                value={selectedType}
                onValueChange={(v) => setSelectedType(v)}
              >
                <SelectTrigger className="w-[140px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {reminderTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={selectedStatus}
                onValueChange={(v) => setSelectedStatus(v)}
              >
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={selectedVehicle}
                onValueChange={(v) => setSelectedVehicle(v)}
              >
                <SelectTrigger className="w-[160px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Vehicles">All Vehicles</SelectItem>
                  {vehicles.map((v) => (
                    <SelectItem key={v.id} value={v.id}>
                      {v.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={(v) => setSortBy(v)}>
                <SelectTrigger className="w-[110px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="priority">Priority</SelectItem>
                  <SelectItem value="due">Due Date</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reminders List */}
      {filteredAndSortedReminders.length === 0 ? (
        <EmptyState
          icon={Bell}
          title={
            searchTerm ||
            selectedType !== "All Types" ||
            selectedStatus !== "All" ||
            selectedVehicle !== "All Vehicles"
              ? "No reminders found"
              : "No reminders yet"
          }
          description={
            searchTerm ||
            selectedType !== "All Types" ||
            selectedStatus !== "All" ||
            selectedVehicle !== "All Vehicles"
              ? "Try adjusting your search or filter criteria."
              : "Start tracking maintenance by adding your first reminder."
          }
          action={
            <Button asChild>
              <Link href="/dashboard/reminders/add">
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Reminder
              </Link>
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {filteredAndSortedReminders.map((reminder: Reminder) => {
            const vehicle = getVehicleById(reminder.vehicleId);
            return (
              <Card key={reminder.id} className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="font-semibold text-lg">
                          {reminder.title ?? reminder.type}
                        </h3>
                        <Badge variant="outline">{reminder.dueDate}</Badge>
                        {vehicle && (
                          <Badge variant="secondary">
                            {vehicle.make} {vehicle.model}
                          </Badge>
                        )}
                        <Badge
                          variant={
                            reminder.status === "overdue"
                              ? "danger"
                              : reminder.status === "completed"
                                ? "success"
                                : "secondary"
                          }
                        >
                          {reminder.status.charAt(0).toUpperCase() +
                            reminder.status.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-steel-600 dark:text-steel-400 mb-3">
                        {reminder.description}
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-steel-600 dark:text-steel-400">
                            Priority
                          </p>
                          <p className="font-medium">{reminder.priority}</p>
                        </div>
                        <div>
                          <p className="text-steel-600 dark:text-steel-400">
                            Type
                          </p>
                          <p className="font-medium">{reminder.type}</p>
                        </div>
                        <div>
                          <p className="text-steel-600 dark:text-steel-400">
                            Actions
                          </p>
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/dashboard/reminders/${reminder.id}`}>
                              View Details
                            </Link>
                          </Button>
                        </div>
                      </div>
                      {reminder.notes && (
                        <div className="mt-3 p-3 bg-muted/30 rounded-md">
                          <p className="text-sm font-medium mb-1">Notes:</p>
                          <p className="text-sm text-steel-600 dark:text-steel-400">
                            {reminder.notes}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Results Summary */}
      {filteredAndSortedReminders.length > 0 && (
        <div className="text-center text-sm text-steel-600 dark:text-steel-400">
          Showing {filteredAndSortedReminders.length} of {mockReminders.length}{" "}
          reminders
          {(searchTerm ||
            selectedType !== "All Types" ||
            selectedStatus !== "All" ||
            selectedVehicle !== "All Vehicles") && (
            <Button
              variant="link"
              className="ml-2 h-auto p-0 text-xs"
              onClick={() => {
                setSearchTerm("");
                setSelectedType("All Types");
                setSelectedStatus("All");
                setSelectedVehicle("All Vehicles");
                setSortBy("priority");
                updateURL({
                  q: "",
                  type: "All Types",
                  status: "All",
                  vehicle: "All Vehicles",
                  sort: "priority",
                });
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
