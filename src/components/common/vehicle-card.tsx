import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Gauge, AlertTriangle, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface VehicleCardProps {
  vehicle: {
    id: string;
    make: string;
    model: string;
    year: number;
    image?: string;
    mileage: number;
    lastService?: string;
    nextService?: string;
    status: "up-to-date" | "due-soon" | "overdue";
    upcomingCount: number;
  };
  className?: string;
}

export function VehicleCard({ vehicle, className }: VehicleCardProps) {
  const statusConfig = {
    "up-to-date": {
      variant: "completed" as const,
      icon: CheckCircle,
      text: "Up to date",
    },
    "due-soon": {
      variant: "warning" as const,
      icon: Calendar,
      text: "Service due soon",
    },
    overdue: {
      variant: "overdue" as const,
      icon: AlertTriangle,
      text: "Overdue service",
    },
  };

  const status = statusConfig[vehicle.status];
  const StatusIcon = status.icon;

  return (
    <Card
      variant="automotive"
      className={cn(
        "overflow-hidden hover:shadow-xl transition-all duration-300",
        className
      )}
    >
      <div className="relative h-48 bg-steel-100 dark:bg-steel-800">
        {vehicle.image ? (
          <Image
            src={vehicle.image}
            alt={`${vehicle.make} ${vehicle.model}`}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-steel-500 dark:text-steel-400">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-2 bg-steel-200/50 dark:bg-steel-700/50 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <span className="text-2xl">🚗</span>
              </div>
              <p className="text-sm font-medium">No photo</p>
            </div>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <Badge
            variant={status.variant}
            className="shadow-md backdrop-blur-sm"
          >
            <StatusIcon className="w-3 h-3 mr-1" />
            {status.text}
          </Badge>
        </div>
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg leading-tight text-steel-900 dark:text-steel-100">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h3>
            <div className="flex items-center mt-1 text-sm text-steel-600 dark:text-steel-400">
              <Gauge className="w-4 h-4 mr-1" />
              {vehicle.mileage.toLocaleString()} miles
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-2 text-sm">
          {vehicle.lastService && (
            <div className="flex justify-between">
              <span className="text-steel-600 dark:text-steel-400">
                Last service:
              </span>
              <span className="font-medium text-steel-800 dark:text-steel-200">
                {vehicle.lastService}
              </span>
            </div>
          )}
          {vehicle.nextService && (
            <div className="flex justify-between">
              <span className="text-steel-600 dark:text-steel-400">
                Next service:
              </span>
              <span className="font-medium text-steel-800 dark:text-steel-200">
                {vehicle.nextService}
              </span>
            </div>
          )}
          {vehicle.upcomingCount > 0 && (
            <div className="flex justify-between">
              <span className="text-steel-600 dark:text-steel-400">
                Upcoming:
              </span>
              <span className="font-semibold text-orange-600 dark:text-orange-400">
                {" "}
                {/* Deep orange instead of warning */}
                {vehicle.upcomingCount} reminder
                {vehicle.upcomingCount !== 1 ? "s" : ""}
              </span>
            </div>
          )}
        </div>

        <div className="flex gap-2 mt-4 pt-4 border-t border-steel-200 dark:border-steel-700">
          <Button asChild variant="outline" size="sm" className="flex-1">
            <Link href={`/vehicles/${vehicle.id}`}>View Details</Link>
          </Button>
          <Button asChild variant="automotive" size="sm" className="flex-1">
            <Link href={`/services/add?vehicleId=${vehicle.id}`}>
              Log Service
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
