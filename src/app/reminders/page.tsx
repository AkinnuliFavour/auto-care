"use client";

import * as React from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Filter,
  Calendar,
  Bell,
  CheckCircle,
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
import {
  mockReminders,
  getVehicleById,
  getReminderPriority,
} from "@/data/mock-data";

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
const statusFilters = ["All", "Pending", "Due Soon", "Overdue", "Completed"];

export default function RemindersPage() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedType, setSelectedType] = React.useState("All Types");
  const [selectedStatus, setSelectedStatus] = React.useState("All");
  const [selectedVehicle, setSelectedVehicle] = React.useState("All Vehicles");
  const [sortBy, setSortBy] = React.useState("priority");

  // Filter and sort reminders
  const filteredAndSortedReminders = React.useMemo(() => {
    const filtered = mockReminders.filter((reminder) => {
      const vehicle = getVehicleById(reminder.vehicleId);
      const vehicleName = vehicle ? `${vehicle.make} ${vehicle.model}` : "";

      const matchesSearch =
        reminder.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reminder.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicleName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType =
        selectedType === "All Types" || reminder.type === selectedType;
      const matchesStatus =
        selectedStatus === "All" ||
        reminder.status === selectedStatus.toLowerCase();
      const matchesVehicle =
        selectedVehicle === "All Vehicles" ||
        reminder.vehicleId === selectedVehicle;

      return matchesSearch && matchesType && matchesStatus && matchesVehicle;
    });

    // Sort reminders
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "priority":
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          const aPriority =
            priorityOrder[getReminderPriority(a) as keyof typeof priorityOrder];
          const bPriority =
            priorityOrder[getReminderPriority(b) as keyof typeof priorityOrder];
          return bPriority - aPriority;
        case "date":
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        case "type":
          return a.type.localeCompare(b.type);
        case "mileage":
          if (!a.dueMileage && !b.dueMileage) return 0;
          if (!a.dueMileage) return 1;
          if (!b.dueMileage) return -1;
          return a.dueMileage - b.dueMileage;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedType, selectedStatus, selectedVehicle, sortBy]);

  // Stats calculations
  const totalReminders = mockReminders.length;
  const overdueCount = mockReminders.filter(
    (r) => r.status === "overdue"
  ).length;
  const dueSoonCount = mockReminders.filter(
    (r) => r.status === "pending"
  ).length;
  const completedCount = mockReminders.filter(
    (r) => r.status === "completed"
  ).length;

  // Get unique vehicles for filter
  const vehicles = React.useMemo(() => {
    const uniqueVehicleIds = [
      ...new Set(mockReminders.map((r) => r.vehicleId)),
    ];
    return uniqueVehicleIds
      .map((id) => {
        const vehicle = getVehicleById(id);
        return vehicle
          ? { id, name: `${vehicle.make} ${vehicle.model}` }
          : null;
      })
      .filter(Boolean);
  }, []);

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "overdue":
        return "danger";
      case "due soon":
        return "warning";
      case "completed":
        return "success";
      default:
        return "secondary";
    }
  };

  const getPriorityBadgeVariant = (priority: string) => {
    switch (priority) {
      case "high":
        return "danger";
      case "medium":
        return "warning";
      case "low":
        return "secondary";
      default:
        return "outline";
    }
  };

  const markCompleted = (reminderId: string) => {
    // In a real app, this would update the backend
    console.log("Marking reminder as completed:", reminderId);
    // For demo, we would refresh the data
  };

  const toggleNotifications = (reminderId: string) => {
    // In a real app, this would update notification preferences
    console.log("Toggling notifications for reminder:", reminderId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-heading text-steel-900 dark:text-steel-100">
            Maintenance Reminders
          </h1>
          <p className="text-body text-steel-600 dark:text-steel-400">
            Stay on top of your vehicle maintenance schedule
          </p>
        </div>
        <Button asChild>
          <Link href="/reminders/add">
            <Plus className="mr-2 h-4 w-4" />
            Add Reminder
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Reminders"
          value={totalReminders}
          icon={Calendar}
          description="Active maintenance reminders"
        />
        <StatsCard
          title="Overdue"
          value={overdueCount}
          icon={Bell}
          description="Require immediate attention"
          variant="destructive"
        />
        <StatsCard
          title="Due Soon"
          value={dueSoonCount}
          icon={Bell}
          description="Due within 30 days"
          variant="warning"
        />
        <StatsCard
          title="Completed"
          value={completedCount}
          icon={CheckCircle}
          description="Recently completed"
          variant="success"
        />
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-steel-600 dark:text-steel-400" />
              <Input
                placeholder="Search reminders..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="flex gap-2">
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-[160px]">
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

              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusFilters.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={selectedVehicle}
                onValueChange={setSelectedVehicle}
              >
                <SelectTrigger className="w-[160px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Vehicles">All Vehicles</SelectItem>
                  {vehicles.map((vehicle) => (
                    <SelectItem key={vehicle!.id} value={vehicle!.id}>
                      {vehicle!.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="priority">Priority</SelectItem>
                  <SelectItem value="date">Due Date</SelectItem>
                  <SelectItem value="type">Type</SelectItem>
                  <SelectItem value="mileage">Mileage</SelectItem>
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
              : "Create your first maintenance reminder to stay on schedule."
          }
          action={
            <Button asChild>
              <Link href="/reminders/add">
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Reminder
              </Link>
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {filteredAndSortedReminders.map((reminder) => {
            const vehicle = getVehicleById(reminder.vehicleId);
            const priority = getReminderPriority(reminder);

            return (
              <Card key={reminder.id} className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="font-semibold text-lg">
                          {reminder.type}
                        </h3>
                        <Badge variant={getStatusBadgeVariant(reminder.status)}>
                          {reminder.status.charAt(0).toUpperCase() +
                            reminder.status.slice(1)}
                        </Badge>
                        <Badge variant={getPriorityBadgeVariant(priority)}>
                          {priority.charAt(0).toUpperCase() + priority.slice(1)}{" "}
                          Priority
                        </Badge>
                        {vehicle && (
                          <Badge variant="outline">
                            {vehicle.make} {vehicle.model}
                          </Badge>
                        )}
                      </div>

                      <p className="text-muted-foreground mb-4">
                        <span className="text-steel-600 dark:text-steel-400">
                          {reminder.description}
                        </span>
                      </p>

                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-steel-600 dark:text-steel-400">
                            Due Date
                          </p>
                          <p className="font-medium">{reminder.dueDate}</p>
                        </div>
                        {reminder.dueMileage && (
                          <div>
                            <p className="text-steel-600 dark:text-steel-400">
                              Due Mileage
                            </p>
                            <p className="font-medium">
                              {reminder.dueMileage.toLocaleString()}
                            </p>
                          </div>
                        )}
                        <div>
                          <p className="text-steel-600 dark:text-steel-400">
                            Actions
                          </p>
                          <div className="flex gap-2 mt-1">
                            {reminder.status !== "completed" && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => markCompleted(reminder.id)}
                              >
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Done
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleNotifications(reminder.id)}
                            >
                              <Bell className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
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
