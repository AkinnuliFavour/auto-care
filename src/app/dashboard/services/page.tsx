"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Plus,
  Search,
  Filter,
  Calendar,
  DollarSign,
  Wrench,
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
import { mockServices, getVehicleById } from "@/data/mock-data";

const serviceTypes = [
  "All Types",
  "Oil Change",
  "Brake Service",
  "Tire Rotation",
  "Annual Inspection",
  "Transmission Service",
  "Battery Replacement",
  "Air Filter",
  "Cabin Air Filter",
];

export default function ServicesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedType, setSelectedType] = React.useState("All Types");
  const [selectedVehicle, setSelectedVehicle] = React.useState("All Vehicles");
  const [sortBy, setSortBy] = React.useState("date");

  // Initialize from URL params
  React.useEffect(() => {
    const q = searchParams.get("q") ?? "";
    const type = searchParams.get("type") ?? "All Types";
    const vehicle = searchParams.get("vehicle") ?? "All Vehicles";
    const sort = searchParams.get("sort") ?? "date";
    setSearchTerm(q);
    setSelectedType(type);
    setSelectedVehicle(vehicle);
    setSortBy(sort);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateURL = React.useCallback(
    (
      state?: Partial<{
        q: string;
        type: string;
        vehicle: string;
        sort: string;
      }>
    ) => {
      const params = new URLSearchParams();
      const q = state?.q ?? searchTerm;
      const type = state?.type ?? selectedType;
      const vehicle = state?.vehicle ?? selectedVehicle;
      const sort = state?.sort ?? sortBy;
      if (q) params.set("q", q);
      if (type !== "All Types") params.set("type", type);
      if (vehicle !== "All Vehicles") params.set("vehicle", vehicle);
      if (sort !== "date") params.set("sort", sort);
      const qs = params.toString();
      router.replace(`/dashboard/services${qs ? `?${qs}` : ""}`);
    },
    [router, searchTerm, selectedType, selectedVehicle, sortBy]
  );

  React.useEffect(() => {
    updateURL();
  }, [searchTerm, selectedType, selectedVehicle, sortBy, updateURL]);

  const filteredServices = React.useMemo(() => {
    const filtered = mockServices.filter((service) => {
      const vehicle = getVehicleById(service.vehicleId);
      const vehicleName = vehicle ? `${vehicle.make} ${vehicle.model}` : "";
      const matchesSearch =
        service.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicleName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType =
        selectedType === "All Types" || service.type === selectedType;
      const matchesVehicle =
        selectedVehicle === "All Vehicles" ||
        service.vehicleId === selectedVehicle;
      return matchesSearch && matchesType && matchesVehicle;
    });
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "date":
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case "cost":
          return b.cost - a.cost;
        case "type":
          return a.type.localeCompare(b.type);
        case "mileage":
          return b.mileage - a.mileage;
        default:
          return 0;
      }
    });
    return filtered;
  }, [searchTerm, selectedType, selectedVehicle, sortBy]);

  const totalServices = mockServices.length;
  const totalSpent = mockServices.reduce(
    (sum, service) => sum + service.cost,
    0
  );
  const thisMonthSpent = mockServices
    .filter((service) => {
      const serviceDate = new Date(service.date);
      const currentDate = new Date();
      return (
        serviceDate.getMonth() === currentDate.getMonth() &&
        serviceDate.getFullYear() === currentDate.getFullYear()
      );
    })
    .reduce((sum, service) => sum + service.cost, 0);

  const avgCost = totalServices > 0 ? totalSpent / totalServices : 0;

  const vehicles = React.useMemo(() => {
    const uniqueVehicleIds = [...new Set(mockServices.map((s) => s.vehicleId))];
    return uniqueVehicleIds
      .map((id) => {
        const vehicle = getVehicleById(id);
        return vehicle
          ? { id, name: `${vehicle.make} ${vehicle.model}` }
          : null;
      })
      .filter(Boolean);
  }, []);

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      {/* Page Header */}
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-heading text-steel-900 dark:text-steel-100">
            Service History
          </h2>
          <p className="text-steel-600 dark:text-steel-400">
            Track and manage all your vehicle maintenance records
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button asChild>
            <Link href="/dashboard/services/add">
              <Plus className="mr-2 h-4 w-4" />
              Log Service
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Services"
          value={totalServices}
          icon={Wrench}
          description="All maintenance records"
        />
        <StatsCard
          title="Total Spent"
          value={`$${totalSpent.toFixed(2)}`}
          icon={DollarSign}
          description="Lifetime maintenance costs"
        />
        <StatsCard
          title="This Month"
          value={`$${thisMonthSpent.toFixed(2)}`}
          icon={Calendar}
          description="Current month spending"
        />
        <StatsCard
          title="Average Cost"
          value={`$${avgCost.toFixed(2)}`}
          icon={DollarSign}
          description="Per service average"
        />
      </div>
      {/* Filters */}
      <Card className="mt-4">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-steel-600 dark:text-steel-400" />
              <Input
                placeholder="Search services, providers, or descriptions..."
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
                  {serviceTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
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
                  <SelectItem value="date">Date</SelectItem>
                  <SelectItem value="cost">Cost</SelectItem>
                  <SelectItem value="type">Type</SelectItem>
                  <SelectItem value="mileage">Mileage</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
      {/* Services List */}
      {filteredServices.length === 0 ? (
        <EmptyState
          icon={Wrench}
          title={
            searchTerm ||
            selectedType !== "All Types" ||
            selectedVehicle !== "All Vehicles"
              ? "No services found"
              : "No services yet"
          }
          description={
            searchTerm ||
            selectedType !== "All Types" ||
            selectedVehicle !== "All Vehicles"
              ? "Try adjusting your search or filter criteria."
              : "Start tracking maintenance by logging your first service."
          }
          action={
            <Button asChild>
              <Link href="/dashboard/services/add">
                <Plus className="mr-2 h-4 w-4" />
                Log Your First Service
              </Link>
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {filteredServices.map((service) => {
            const vehicle = getVehicleById(service.vehicleId);
            return (
              <Card key={service.id} className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="font-semibold text-lg">
                          {service.type}
                        </h3>
                        <Badge variant="outline">{service.date}</Badge>
                        {vehicle && (
                          <Badge variant="secondary">
                            {vehicle.make} {vehicle.model}
                          </Badge>
                        )}
                      </div>
                      <p className="text-steel-600 dark:text-steel-400 mb-3">
                        {service.description}
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-steel-600 dark:text-steel-400">
                            Provider
                          </p>
                          <p className="font-medium">{service.provider}</p>
                        </div>
                        <div>
                          <p className="text-steel-600 dark:text-steel-400">
                            Mileage
                          </p>
                          <p className="font-medium">
                            {service.mileage.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-steel-600 dark:text-steel-400">
                            Cost
                          </p>
                          <p className="font-bold text-lg">
                            ${service.cost.toFixed(2)}
                          </p>
                        </div>
                        <div>
                          <p className="text-steel-600 dark:text-steel-400">
                            Actions
                          </p>
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/dashboard/services/${service.id}`}>
                              View Details
                            </Link>
                          </Button>
                        </div>
                      </div>
                      {service.parts && service.parts.length > 0 && (
                        <div className="mt-4 p-3 bg-muted/50 rounded-md">
                          <p className="text-sm font-medium mb-1">
                            Parts Used:
                          </p>
                          <p className="text-sm text-steel-600 dark:text-steel-400">
                            {service.parts.join(", ")}
                          </p>
                        </div>
                      )}
                      {service.notes && (
                        <div className="mt-3 p-3 bg-muted/30 rounded-md">
                          <p className="text-sm font-medium mb-1">Notes:</p>
                          <p className="text-sm text-steel-600 dark:text-steel-400">
                            {service.notes}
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
      {filteredServices.length > 0 && (
        <div className="text-center text-sm text-steel-600 dark:text-steel-400">
          Showing {filteredServices.length} of {mockServices.length} services
          {(searchTerm ||
            selectedType !== "All Types" ||
            selectedVehicle !== "All Vehicles") && (
            <Button
              variant="link"
              className="ml-2 h-auto p-0 text-xs"
              onClick={() => {
                setSearchTerm("");
                setSelectedType("All Types");
                setSelectedVehicle("All Vehicles");
                setSortBy("date");
                updateURL({
                  q: "",
                  type: "All Types",
                  vehicle: "All Vehicles",
                  sort: "date",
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
