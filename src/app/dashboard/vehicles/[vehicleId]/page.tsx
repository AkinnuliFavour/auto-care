"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Edit,
  Plus,
  Calendar,
  Car,
  DollarSign,
  Wrench,
  Bell,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatsCard } from "@/components/common/stats-card";
import { EmptyState } from "@/components/common/empty-state";
import {
  getVehicleById,
  getServicesByVehicle,
  getRemindersByVehicle,
} from "@/data/mock-data";

export default function VehicleDetailsPage() {
  const params = useParams();
  const vehicleId = params.vehicleId as string;

  const vehicle = getVehicleById(vehicleId);
  const services = getServicesByVehicle(vehicleId);
  const reminders = getRemindersByVehicle(vehicleId);

  if (!vehicle) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard/vehicles">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <h1 className="text-heading">Vehicle not found</h1>
        </div>
        <EmptyState
          icon={Car}
          title="Vehicle not found"
          description="The vehicle you're looking for doesn't exist."
          action={
            <Button asChild>
              <Link href="/dashboard/vehicles">Back to Vehicles</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const totalSpent = services.reduce((sum, service) => sum + service.cost, 0);
  const activeReminders = reminders.filter(
    (r) => r.status === "pending"
  ).length;
  const overdueReminders = reminders.filter(
    (r) => r.status === "overdue"
  ).length;

  const statusConfig = {
    "up-to-date": { variant: "success" as const, text: "Up to date" },
    "due-soon": { variant: "warning" as const, text: "Service due soon" },
    overdue: { variant: "danger" as const, text: "Overdue service" },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard/vehicles">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-heading">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h1>
            <p className="text-body text-muted-foreground">
              {vehicle.color} • {vehicle.mileage.toLocaleString()} miles
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href={`/vehicles/${vehicle.id}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Vehicle
            </Link>
          </Button>
          <Button asChild>
            <Link href={`/services/add?vehicleId=${vehicle.id}`}>
              <Plus className="mr-2 h-4 w-4" />
              Log Service
            </Link>
          </Button>
        </div>
      </div>

      {/* Vehicle Header Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            <div className="h-24 w-24 bg-muted rounded-lg flex items-center justify-center">
              {vehicle.image ? (
                <Image
                  src={vehicle.image}
                  alt={`${vehicle.make} ${vehicle.model}`}
                  className="h-24 w-24 object-cover rounded-lg"
                  width={96}
                  height={96}
                />
              ) : (
                <Car className="h-12 w-12 text-muted-foreground" />
              )}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-semibold">
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </h2>
                <Badge variant={statusConfig[vehicle.status].variant}>
                  {statusConfig[vehicle.status].text}
                </Badge>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">VIN</p>
                  <p className="font-mono text-xs">{vehicle.vin}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">License Plate</p>
                  <p className="font-medium">{vehicle.licensePlate}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Purchase Date</p>
                  <p>{vehicle.purchaseDate}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Current Mileage</p>
                  <p className="font-medium">
                    {vehicle.mileage.toLocaleString()} miles
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Spent"
          value={`$${totalSpent.toFixed(2)}`}
          icon={DollarSign}
          description="All-time maintenance costs"
        />
        <StatsCard
          title="Services Logged"
          value={services.length}
          icon={Wrench}
          description="Maintenance records"
        />
        <StatsCard
          title="Active Reminders"
          value={activeReminders}
          icon={Bell}
          variant={activeReminders > 0 ? "warning" : "success"}
          description="Upcoming maintenance"
        />
        <StatsCard
          title="Overdue Items"
          value={overdueReminders}
          icon={Calendar}
          variant={overdueReminders > 0 ? "destructive" : "success"}
          description="Needs attention"
        />
      </div>

      {/* Tabs Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="reminders">Reminders</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Recent Services */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Services</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/vehicles/${vehicle.id}?tab=services`}>
                    View All
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                {services.length === 0 ? (
                  <EmptyState
                    icon={Wrench}
                    title="No services yet"
                    description="Start by logging your first service."
                    action={
                      <Button size="sm" asChild>
                        <Link href={`/services/add?vehicleId=${vehicle.id}`}>
                          Log Service
                        </Link>
                      </Button>
                    }
                  />
                ) : (
                  <div className="space-y-3">
                    {services.slice(0, 3).map((service) => (
                      <div
                        key={service.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <h4 className="font-medium">{service.type}</h4>
                          <p className="text-sm text-muted-foreground">
                            {service.date} • {service.provider}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">
                            ${service.cost.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Upcoming Reminders */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Upcoming Reminders</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/vehicles/${vehicle.id}?tab=reminders`}>
                    View All
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                {reminders.length === 0 ? (
                  <EmptyState
                    icon={Bell}
                    title="No reminders set"
                    description="Set reminders to stay on top of maintenance."
                    action={
                      <Button size="sm" asChild>
                        <Link href={`/reminders/add?vehicleId=${vehicle.id}`}>
                          Set Reminder
                        </Link>
                      </Button>
                    }
                  />
                ) : (
                  <div className="space-y-3">
                    {reminders
                      .filter((r) => r.status !== "completed")
                      .slice(0, 3)
                      .map((reminder) => (
                        <div
                          key={reminder.id}
                          className="flex items-center justify-between p-3 border rounded-lg"
                        >
                          <div>
                            <h4 className="font-medium">{reminder.type}</h4>
                            <p className="text-sm text-muted-foreground">
                              Due: {reminder.dueDate}
                            </p>
                          </div>
                          <Badge
                            variant={
                              reminder.status === "overdue"
                                ? "danger"
                                : "warning"
                            }
                          >
                            {reminder.status === "overdue"
                              ? "Overdue"
                              : "Due Soon"}
                          </Badge>
                        </div>
                      ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="services">
          <Card>
            <CardHeader>
              <CardTitle>Service History</CardTitle>
              <CardDescription>
                Complete maintenance history for this vehicle
              </CardDescription>
            </CardHeader>
            <CardContent>
              {services.length === 0 ? (
                <EmptyState
                  icon={Wrench}
                  title="No services logged"
                  description="Start tracking maintenance by logging your first service."
                  action={
                    <Button asChild>
                      <Link href={`/services/add?vehicleId=${vehicle.id}`}>
                        <Plus className="mr-2 h-4 w-4" />
                        Log First Service
                      </Link>
                    </Button>
                  }
                />
              ) : (
                <div className="space-y-4">
                  {services
                    .sort(
                      (a, b) =>
                        new Date(b.date).getTime() - new Date(a.date).getTime()
                    )
                    .map((service) => (
                      <div key={service.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-medium">{service.type}</h3>
                              <Badge variant="outline">{service.date}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {service.description}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span>
                                Mileage: {service.mileage.toLocaleString()}
                              </span>
                              <span>Provider: {service.provider}</span>
                            </div>
                            {service.parts && service.parts.length > 0 && (
                              <div className="mt-2">
                                <p className="text-xs font-medium">Parts:</p>
                                <p className="text-xs text-muted-foreground">
                                  {service.parts.join(", ")}
                                </p>
                              </div>
                            )}
                            {service.notes && (
                              <div className="mt-2">
                                <p className="text-xs font-medium">Notes:</p>
                                <p className="text-xs text-muted-foreground">
                                  {service.notes}
                                </p>
                              </div>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">
                              ${service.cost.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reminders">
          <Card>
            <CardHeader>
              <CardTitle>Maintenance Reminders</CardTitle>
              <CardDescription>
                Track upcoming and completed maintenance reminders
              </CardDescription>
            </CardHeader>
            <CardContent>
              {reminders.length === 0 ? (
                <EmptyState
                  icon={Bell}
                  title="No reminders set"
                  description="Create maintenance reminders to stay on schedule."
                  action={
                    <Button asChild>
                      <Link href={`/reminders/add?vehicleId=${vehicle.id}`}>
                        <Plus className="mr-2 h-4 w-4" />
                        Set First Reminder
                      </Link>
                    </Button>
                  }
                />
              ) : (
                <div className="space-y-4">
                  {reminders
                    .sort(
                      (a, b) =>
                        new Date(a.dueDate).getTime() -
                        new Date(b.dueDate).getTime()
                    )
                    .map((reminder) => (
                      <div key={reminder.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-medium">{reminder.type}</h3>
                              <Badge
                                variant={
                                  reminder.status === "overdue"
                                    ? "danger"
                                    : reminder.status === "completed"
                                      ? "success"
                                      : "warning"
                                }
                              >
                                {reminder.status === "overdue"
                                  ? "Overdue"
                                  : reminder.status === "completed"
                                    ? "Completed"
                                    : "Pending"}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {reminder.description}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span>Due: {reminder.dueDate}</span>
                              {reminder.dueMileage && (
                                <span>
                                  Due at: {reminder.dueMileage.toLocaleString()}{" "}
                                  miles
                                </span>
                              )}
                              <span>Priority: {reminder.priority}</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {reminder.status === "pending" && (
                              <Button size="sm" variant="outline">
                                Mark Complete
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cost Analytics</CardTitle>
                <CardDescription>
                  Spending breakdown and trends for this vehicle
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">
                    Analytics Coming Soon
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Detailed cost analytics and maintenance trends will be
                    available here.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
