"use client";

import * as React from "react";
import {
  Car,
  Calendar,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  Plus,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatsCard } from "@/components/common/stats-card";
import { VehicleCard } from "@/components/common/vehicle-card";
import {
  mockVehicles,
  getUpcomingReminders,
  getOverdueReminders,
  getRecentServices,
  getTotalExpenses,
  getVehicleById,
} from "@/data/mock-data";
import Link from "next/link";

export default function DashboardPage() {
  const upcomingReminders = getUpcomingReminders();
  const overdueReminders = getOverdueReminders();
  const recentServices = getRecentServices();
  const totalExpenses = getTotalExpenses();

  const totalUpcoming = upcomingReminders.length;
  const totalOverdue = overdueReminders.length;
  const thisMonthExpenses = getTotalExpenses(1);

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      {/* Page Header */}
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-heading text-steel-900 dark:text-steel-100">
            Dashboard
          </h2>
          <p className="text-steel-600 dark:text-steel-400">
            Welcome back! Here&apos;s what&apos;s happening with your vehicles.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button asChild variant="automotive">
            <Link href="/dashboard/vehicles/add">
              <Plus className="mr-2 h-4 w-4" />
              Add Vehicle
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Vehicles"
          value={mockVehicles.length}
          icon={Car}
          description="Vehicles in your fleet"
          variant="automotive"
        />
        <StatsCard
          title="Upcoming Maintenance"
          value={totalUpcoming}
          icon={Calendar}
          variant={totalUpcoming > 0 ? "warning" : "success"}
          description="Items due soon"
        />
        <StatsCard
          title="This Month's Expenses"
          value={`$${thisMonthExpenses.toFixed(2)}`}
          icon={DollarSign}
          variant="automotive"
          trend={{
            value: 12,
            label: "vs last month",
            isPositive: false,
          }}
        />
        <StatsCard
          title="Overdue Items"
          value={totalOverdue}
          icon={AlertTriangle}
          variant={totalOverdue > 0 ? "destructive" : "success"}
          description={totalOverdue > 0 ? "Needs attention" : "All up to date"}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Recent Services */}
        <Card className="col-span-4" variant="elevated">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-steel-900 dark:text-steel-100">
              Recent Services
            </CardTitle>
            <Button variant="steel" size="sm" asChild>
              <Link href="/dashboard/services">
                View All
                <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentServices.map((service) => {
                const vehicle = getVehicleById(service.vehicleId);
                return (
                  <div
                    key={service.id}
                    className="flex items-center justify-between p-3 border border-steel-200 dark:border-steel-700 rounded-lg bg-steel-50/30 dark:bg-steel-800/30 hover:bg-steel-50 dark:hover:bg-steel-800 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium text-steel-900 dark:text-steel-100">
                          {service.type}
                        </h4>
                        <Badge variant="steel" className="text-xs">
                          {vehicle?.make} {vehicle?.model}
                        </Badge>
                      </div>
                      <p className="text-sm text-steel-600 dark:text-steel-400 mt-1">
                        {service.description} • {service.provider}
                      </p>
                      <div className="flex items-center mt-1 text-xs text-steel-500 dark:text-steel-500">
                        <span>{service.date}</span>
                        <span className="mx-2">•</span>
                        <span>{service.mileage.toLocaleString()} miles</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-sm text-steel-900 dark:text-steel-100">
                        ${service.cost.toFixed(2)}
                      </p>
                    </div>
                  </div>
                );
              })}
              {recentServices.length === 0 && (
                <div className="text-center py-6 text-steel-500 dark:text-steel-500">
                  <Calendar className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>No recent services</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Reminders */}
        <Card className="col-span-3" variant="elevated">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-steel-900 dark:text-steel-100">
              Upcoming Reminders
            </CardTitle>
            <Button variant="steel" size="sm" asChild>
              <Link href="/dashboard/reminders">
                View All
                <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingReminders.map((reminder) => {
                const vehicle = getVehicleById(reminder.vehicleId);
                const isOverdue = reminder.status === "overdue";
                const isDueSoon =
                  new Date(reminder.dueDate) <=
                  new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

                return (
                  <div
                    key={reminder.id}
                    className="flex items-center justify-between p-3 border border-steel-200 dark:border-steel-700 rounded-lg bg-steel-50/30 dark:bg-steel-800/30 hover:bg-steel-50 dark:hover:bg-steel-800 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium text-sm text-steel-900 dark:text-steel-100">
                          {reminder.type}
                        </h4>
                        <Badge
                          variant={
                            isOverdue
                              ? "overdue"
                              : isDueSoon
                                ? "warning"
                                : "completed"
                          }
                          size="sm"
                        >
                          {isOverdue
                            ? "Overdue"
                            : isDueSoon
                              ? "Due Soon"
                              : "Scheduled"}
                        </Badge>
                      </div>
                      <p className="text-xs text-steel-600 dark:text-steel-400">
                        {vehicle?.make} {vehicle?.model} • {reminder.dueDate}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-6 px-2 text-steel-600 hover:text-steel-900 dark:text-steel-400 dark:hover:text-steel-100"
                    >
                      <ChevronRight className="h-3 w-3" />
                    </Button>
                  </div>
                );
              })}
              {upcomingReminders.length === 0 && (
                <div className="text-center py-6 text-steel-500 dark:text-steel-500">
                  <AlertTriangle className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>No upcoming reminders</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vehicles Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-subheading text-steel-900 dark:text-steel-100">
            Your Vehicles
          </h3>
          <Button variant="outline" asChild>
            <Link href="/dashboard/vehicles">
              View All Vehicles
              <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {mockVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <Card variant="branded">
        <CardHeader>
          <CardTitle className="text-steel-900 dark:text-steel-100">
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Button
              asChild
              variant="steel"
              className="justify-start h-auto p-4"
            >
              <Link href="/dashboard/services/add">
                <div className="flex flex-col items-start">
                  <Plus className="h-5 w-5 mb-2" />
                  <span className="font-medium">Log Service</span>
                  <span className="text-xs text-steel-600 dark:text-steel-400">
                    Record maintenance
                  </span>
                </div>
              </Link>
            </Button>
            <Button
              asChild
              variant="steel"
              className="justify-start h-auto p-4"
            >
              <Link href="/dashboard/reminders/add">
                <div className="flex flex-col items-start">
                  <Calendar className="h-5 w-5 mb-2" />
                  <span className="font-medium">Set Reminder</span>
                  <span className="text-xs text-steel-600 dark:text-steel-400">
                    Schedule maintenance
                  </span>
                </div>
              </Link>
            </Button>
            <Button
              asChild
              variant="steel"
              className="justify-start h-auto p-4"
            >
              <Link href="/dashboard/vehicles/add">
                <div className="flex flex-col items-start">
                  <Car className="h-5 w-5 mb-2" />
                  <span className="font-medium">Add Vehicle</span>
                  <span className="text-xs text-steel-600 dark:text-steel-400">
                    Register new car
                  </span>
                </div>
              </Link>
            </Button>
            <Button
              asChild
              variant="steel"
              className="justify-start h-auto p-4"
            >
              <Link href="/dashboard/analytics">
                <div className="flex flex-col items-start">
                  <TrendingUp className="h-5 w-5 mb-2" />
                  <span className="font-medium">View Analytics</span>
                  <span className="text-xs text-steel-600 dark:text-steel-400">
                    Cost insights
                  </span>
                </div>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
