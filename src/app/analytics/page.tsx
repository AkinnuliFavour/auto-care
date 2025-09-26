"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { StatsCard } from "@/components/common/stats-card";
import {
  TrendingUp,
  DollarSign,
  Calendar,
  Wrench,
  BarChart3,
  PieChart,
  LineChart,
  Download,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Cell,
  Pie,
  LineChart as RechartsLineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";
import { mockServices, mockVehicles, getVehicleById } from "@/data/mock-data";

// Color palette for charts
const COLORS = {
  primary: "oklch(0.70 0.14 220.38)",
  secondary: "oklch(0.95 0.02 106.42)",
  accent: "oklch(0.76 0.184 34.09)", // Amber
  success: "oklch(0.70 0.14 120)",
  warning: "oklch(0.80 0.12 60)",
  destructive: "oklch(0.65 0.20 20)",
  muted: "oklch(0.85 0.02 106.42)",
};

const PIE_COLORS = [
  COLORS.primary,
  COLORS.accent,
  COLORS.success,
  COLORS.warning,
  COLORS.destructive,
  COLORS.muted,
];

export default function AnalyticsPage() {
  const [timeframe, setTimeframe] = React.useState("12months");
  const [selectedVehicle, setSelectedVehicle] = React.useState("all");

  // Filter data based on timeframe and vehicle
  const filteredServices = React.useMemo(() => {
    let filtered = mockServices;

    // Filter by vehicle
    if (selectedVehicle !== "all") {
      filtered = filtered.filter(
        (service) => service.vehicleId === selectedVehicle
      );
    }

    // Filter by timeframe
    const now = new Date();
    const cutoffDate = new Date();

    switch (timeframe) {
      case "3months":
        cutoffDate.setMonth(now.getMonth() - 3);
        break;
      case "6months":
        cutoffDate.setMonth(now.getMonth() - 6);
        break;
      case "12months":
        cutoffDate.setFullYear(now.getFullYear() - 1);
        break;
      case "24months":
        cutoffDate.setFullYear(now.getFullYear() - 2);
        break;
      default:
        return filtered;
    }

    return filtered.filter((service) => new Date(service.date) >= cutoffDate);
  }, [timeframe, selectedVehicle]);

  // Calculate key metrics
  const totalSpent = filteredServices.reduce(
    (sum, service) => sum + service.cost,
    0
  );
  const totalServices = filteredServices.length;
  const avgCostPerService = totalServices > 0 ? totalSpent / totalServices : 0;

  // Calculate monthly trend
  const currentMonth = new Date().getMonth();
  const thisMonthSpent = filteredServices
    .filter((s) => new Date(s.date).getMonth() === currentMonth)
    .reduce((sum, s) => sum + s.cost, 0);
  const lastMonthSpent = filteredServices
    .filter((s) => new Date(s.date).getMonth() === currentMonth - 1)
    .reduce((sum, s) => sum + s.cost, 0);
  const monthlyChange =
    lastMonthSpent > 0
      ? ((thisMonthSpent - lastMonthSpent) / lastMonthSpent) * 100
      : 0;

  // Monthly spending chart data
  const monthlyData = React.useMemo(() => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const monthlySpending = new Array(12).fill(0);

    filteredServices.forEach((service) => {
      const month = new Date(service.date).getMonth();
      monthlySpending[month] += service.cost;
    });

    return months.map((month, index) => ({
      month,
      amount: monthlySpending[index],
      services: filteredServices.filter(
        (s) => new Date(s.date).getMonth() === index
      ).length,
    }));
  }, [filteredServices]);

  // Service type breakdown
  const serviceTypeData = React.useMemo(() => {
    const typeMap = new Map();

    filteredServices.forEach((service) => {
      const current = typeMap.get(service.type) || { count: 0, cost: 0 };
      typeMap.set(service.type, {
        count: current.count + 1,
        cost: current.cost + service.cost,
      });
    });

    return Array.from(typeMap.entries())
      .map(([type, data]) => ({
        name: type,
        count: data.count,
        cost: data.cost,
        avgCost: data.cost / data.count,
      }))
      .sort((a, b) => b.cost - a.cost);
  }, [filteredServices]);

  // Vehicle comparison data
  const vehicleData = React.useMemo(() => {
    const vehicleMap = new Map();

    filteredServices.forEach((service) => {
      const current = vehicleMap.get(service.vehicleId) || {
        count: 0,
        cost: 0,
      };
      vehicleMap.set(service.vehicleId, {
        count: current.count + 1,
        cost: current.cost + service.cost,
      });
    });

    return Array.from(vehicleMap.entries())
      .map(([vehicleId, data]) => {
        const vehicle = getVehicleById(vehicleId);
        return {
          name: vehicle
            ? `${vehicle.make} ${vehicle.model}`
            : "Unknown Vehicle",
          year: vehicle?.year || 0,
          count: data.count,
          cost: data.cost,
          avgCost: data.cost / data.count,
        };
      })
      .sort((a, b) => b.cost - a.cost);
  }, [filteredServices]);

  // Cost trend over time
  const costTrendData = React.useMemo(() => {
    const sorted = [...filteredServices].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    let runningTotal = 0;

    return sorted.map((service) => {
      runningTotal += service.cost;
      return {
        date: service.date,
        cost: service.cost,
        cumulative: runningTotal,
        type: service.type,
      };
    });
  }, [filteredServices]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-heading">Analytics</h1>
          <p className="text-body text-steel-600 dark:text-steel-400">
            Insights into your vehicle maintenance spending and patterns
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedVehicle} onValueChange={setSelectedVehicle}>
            <SelectTrigger className="w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Vehicles</SelectItem>
              {mockVehicles.map((vehicle) => (
                <SelectItem key={vehicle.id} value={vehicle.id}>
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="12months">Last 12 Months</SelectItem>
              <SelectItem value="24months">Last 24 Months</SelectItem>
              <SelectItem value="all">All Time</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Spent"
          value={`$${totalSpent.toFixed(2)}`}
          icon={DollarSign}
          description={`Across ${totalServices} services`}
        />
        <StatsCard
          title="Average Cost"
          value={`$${avgCostPerService.toFixed(2)}`}
          icon={BarChart3}
          description="Per service"
        />
        <StatsCard
          title="This Month"
          value={`$${thisMonthSpent.toFixed(2)}`}
          icon={Calendar}
          description={
            monthlyChange !== 0
              ? `${monthlyChange > 0 ? "+" : ""}${monthlyChange.toFixed(1)}% vs last month`
              : "No change from last month"
          }
        />
        <StatsCard
          title="Services"
          value={totalServices}
          icon={Wrench}
          description={`${timeframe === "12months" ? "This year" : timeframe.replace("months", " months")}`}
        />
      </div>

      {/* Monthly Spending Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LineChart className="h-5 w-5" />
            Monthly Spending Trend
          </CardTitle>
          <CardDescription>
            Track your maintenance costs over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.muted} />
              <XAxis dataKey="month" stroke={COLORS.muted} fontSize={12} />
              <YAxis
                stroke={COLORS.muted}
                fontSize={12}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  name === "amount" ? `$${value}` : value,
                  name === "amount" ? "Amount" : "Services",
                ]}
                labelStyle={{ color: COLORS.primary }}
                contentStyle={{
                  backgroundColor: "oklch(0.98 0.02 106.42)",
                  border: `1px solid ${COLORS.muted}`,
                  borderRadius: "8px",
                }}
              />
              <Area
                type="monotone"
                dataKey="amount"
                stroke={COLORS.primary}
                fill={COLORS.primary}
                fillOpacity={0.1}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Service Type Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Service Type Breakdown
            </CardTitle>
            <CardDescription>
              Distribution of maintenance costs by service type
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <RechartsPieChart>
                <Pie
                  data={serviceTypeData.slice(0, 6)} // Top 6 service types
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="cost"
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                  labelLine={false}
                >
                  {serviceTypeData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={PIE_COLORS[index % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [`$${value}`, "Total Cost"]}
                  contentStyle={{
                    backgroundColor: "oklch(0.98 0.02 106.42)",
                    border: `1px solid ${COLORS.muted}`,
                    borderRadius: "8px",
                  }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>

            {/* Service type list */}
            <div className="mt-4 space-y-2">
              {serviceTypeData.slice(0, 5).map((service, index) => (
                <div
                  key={service.name}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{
                        backgroundColor: PIE_COLORS[index % PIE_COLORS.length],
                      }}
                    />
                    <span>{service.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">
                      ${service.cost.toFixed(2)}
                    </div>
                    <div className="text-steel-600 dark:text-steel-400">
                      {service.count} services
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Vehicle Comparison */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Vehicle Comparison
            </CardTitle>
            <CardDescription>Maintenance costs by vehicle</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={vehicleData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke={COLORS.muted} />
                <XAxis
                  type="number"
                  stroke={COLORS.muted}
                  fontSize={12}
                  tickFormatter={(value) => `$${value}`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke={COLORS.muted}
                  fontSize={12}
                  width={120}
                />
                <Tooltip
                  formatter={(value: number) => [`$${value}`, "Total Cost"]}
                  contentStyle={{
                    backgroundColor: "oklch(0.98 0.02 106.42)",
                    border: `1px solid ${COLORS.muted}`,
                    borderRadius: "8px",
                  }}
                />
                <Bar
                  dataKey="cost"
                  fill={COLORS.primary}
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Cost Trend Over Time */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Cumulative Cost Trend
          </CardTitle>
          <CardDescription>
            Your total maintenance spending over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <RechartsLineChart data={costTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.muted} />
              <XAxis dataKey="date" stroke={COLORS.muted} fontSize={12} />
              <YAxis
                stroke={COLORS.muted}
                fontSize={12}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  name === "cumulative" ? `$${value}` : `$${value}`,
                  name === "cumulative" ? "Total Spent" : "Service Cost",
                ]}
                labelFormatter={(date: string) => `Date: ${date}`}
                contentStyle={{
                  backgroundColor: "oklch(0.98 0.02 106.42)",
                  border: `1px solid ${COLORS.muted}`,
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="cumulative"
                stroke={COLORS.primary}
                strokeWidth={3}
                dot={{ fill: COLORS.primary, strokeWidth: 2, r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="cost"
                stroke={COLORS.accent}
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: COLORS.accent, strokeWidth: 2, r: 3 }}
              />
            </RechartsLineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Insights Summary */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">💡 Key Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {serviceTypeData.length > 0 && (
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-sm">
                  <strong>{serviceTypeData[0].name}</strong> is your highest
                  expense at{" "}
                  <strong>${serviceTypeData[0].cost.toFixed(2)}</strong>
                </p>
              </div>
            )}
            {vehicleData.length > 1 && (
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-sm">
                  Your <strong>{vehicleData[0].name}</strong> has the highest
                  maintenance costs at{" "}
                  <strong>${vehicleData[0].cost.toFixed(2)}</strong>
                </p>
              </div>
            )}
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="text-sm">
                Your average service cost is{" "}
                <strong>${avgCostPerService.toFixed(2)}</strong>,
                {avgCostPerService > 200
                  ? " which is above typical maintenance costs"
                  : " which is within normal range"}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">📊 Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-steel-600 dark:text-steel-400">
                Most Common Service
              </span>
              <Badge variant="outline">
                {serviceTypeData[0]?.name || "N/A"}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-steel-600 dark:text-steel-400">
                Highest Single Cost
              </span>
              <Badge variant="outline">
                ${Math.max(...filteredServices.map((s) => s.cost)).toFixed(2)}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-steel-600 dark:text-steel-400">
                Services This Month
              </span>
              <Badge variant="outline">
                {
                  filteredServices.filter(
                    (s) => new Date(s.date).getMonth() === new Date().getMonth()
                  ).length
                }
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-steel-600 dark:text-steel-400">
                Avg Days Between
              </span>
              <Badge variant="outline">
                {totalServices > 1
                  ? Math.round(
                      365 / (totalServices / (parseInt(timeframe) / 12 || 1))
                    )
                  : "N/A"}{" "}
                days
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">🎯 Recommendations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
              <p className="text-sm text-success-foreground">
                Consider bundling services to reduce per-visit costs
              </p>
            </div>
            <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
              <p className="text-sm text-warning-foreground">
                Set up reminders for regular maintenance to avoid costly repairs
              </p>
            </div>
            <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
              <p className="text-sm text-primary-foreground">
                Track fuel efficiency to optimize your maintenance schedule
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
