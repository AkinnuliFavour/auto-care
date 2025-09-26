"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Plus, Calendar, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockVehicles } from "@/data/mock-data";

const reminderTypes = [
  "Oil Change",
  "Brake Service",
  "Tire Rotation",
  "Annual Inspection",
  "Transmission Service",
  "Battery Check",
  "Air Filter",
  "Cabin Air Filter",
  "Coolant Service",
  "Spark Plugs",
  "Timing Belt",
  "Other",
];

const intervalTypes = [
  { value: "miles", label: "Miles" },
  { value: "months", label: "Months" },
  { value: "both", label: "Miles & Months" },
];

export default function AddReminderPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  // Form state
  const [formData, setFormData] = React.useState({
    vehicleId: "",
    type: "",
    description: "",
    intervalType: "both",
    intervalMiles: "",
    intervalMonths: "",
    currentMileage: "",
    lastServiceDate: "",
    notificationsEnabled: true,
    notes: "",
  });

  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.vehicleId) newErrors.vehicleId = "Please select a vehicle";
    if (!formData.type) newErrors.type = "Please select a reminder type";
    if (!formData.description.trim())
      newErrors.description = "Description is required";

    // Validate interval based on type
    if (formData.intervalType === "miles" || formData.intervalType === "both") {
      if (
        !formData.intervalMiles ||
        isNaN(Number(formData.intervalMiles)) ||
        Number(formData.intervalMiles) <= 0
      ) {
        newErrors.intervalMiles = "Please enter valid mileage interval";
      }
    }

    if (
      formData.intervalType === "months" ||
      formData.intervalType === "both"
    ) {
      if (
        !formData.intervalMonths ||
        isNaN(Number(formData.intervalMonths)) ||
        Number(formData.intervalMonths) <= 0
      ) {
        newErrors.intervalMonths = "Please enter valid month interval";
      }
    }

    if (
      formData.currentMileage &&
      (isNaN(Number(formData.currentMileage)) ||
        Number(formData.currentMileage) < 0)
    ) {
      newErrors.currentMileage = "Please enter valid current mileage";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateDueDate = () => {
    if (!formData.lastServiceDate || !formData.intervalMonths) return null;

    const lastDate = new Date(formData.lastServiceDate);
    const months = Number(formData.intervalMonths);
    const dueDate = new Date(lastDate);
    dueDate.setMonth(dueDate.getMonth() + months);

    return dueDate.toISOString().split("T")[0];
  };

  const calculateDueMileage = () => {
    if (!formData.currentMileage || !formData.intervalMiles) return null;

    const current = Number(formData.currentMileage);
    const interval = Number(formData.intervalMiles);

    return current + interval;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const reminderData = {
      ...formData,
      intervalMiles: formData.intervalMiles
        ? Number(formData.intervalMiles)
        : null,
      intervalMonths: formData.intervalMonths
        ? Number(formData.intervalMonths)
        : null,
      currentMileage: formData.currentMileage
        ? Number(formData.currentMileage)
        : null,
      dueDate: calculateDueDate(),
      dueMileage: calculateDueMileage(),
      status: "pending",
      id: Date.now().toString(), // In real app, this would come from the API
    };

    console.log("Reminder created:", reminderData);

    setIsSubmitting(false);
    router.push("/reminders");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-heading">Add Reminder</h1>
          <p className="text-body text-muted-foreground">
            Set up a new maintenance reminder to stay on schedule
          </p>
        </div>
      </div>

      {/* Form */}
      <Card>
        <CardHeader>
          <CardTitle>Reminder Details</CardTitle>
          <CardDescription>
            Configure when and how you want to be reminded about maintenance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Vehicle Selection */}
              <div className="space-y-2">
                <Label htmlFor="vehicle">Vehicle *</Label>
                <Select
                  value={formData.vehicleId}
                  onValueChange={(value) =>
                    handleInputChange("vehicleId", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockVehicles.map((vehicle) => (
                      <SelectItem key={vehicle.id} value={vehicle.id}>
                        {vehicle.year} {vehicle.make} {vehicle.model}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.vehicleId && (
                  <p className="text-sm text-destructive">{errors.vehicleId}</p>
                )}
              </div>

              {/* Reminder Type */}
              <div className="space-y-2">
                <Label htmlFor="type">Maintenance Type *</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => handleInputChange("type", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select maintenance type" />
                  </SelectTrigger>
                  <SelectContent>
                    {reminderTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.type && (
                  <p className="text-sm text-destructive">{errors.type}</p>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Brief description of the maintenance task..."
                rows={3}
                value={formData.description}
                onChange={(e) =>
                  handleInputChange("description", e.target.value)
                }
              />
              {errors.description && (
                <p className="text-sm text-destructive">{errors.description}</p>
              )}
            </div>

            {/* Interval Configuration */}
            <div className="space-y-4">
              <Label>Reminder Interval</Label>

              <div className="space-y-4">
                <Select
                  value={formData.intervalType}
                  onValueChange={(value) =>
                    handleInputChange("intervalType", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {intervalTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="grid gap-4 md:grid-cols-2">
                  {(formData.intervalType === "miles" ||
                    formData.intervalType === "both") && (
                    <div className="space-y-2">
                      <Label htmlFor="intervalMiles">Every (Miles) *</Label>
                      <Input
                        id="intervalMiles"
                        type="number"
                        min="1"
                        placeholder="e.g., 5000"
                        value={formData.intervalMiles}
                        onChange={(e) =>
                          handleInputChange("intervalMiles", e.target.value)
                        }
                      />
                      {errors.intervalMiles && (
                        <p className="text-sm text-destructive">
                          {errors.intervalMiles}
                        </p>
                      )}
                    </div>
                  )}

                  {(formData.intervalType === "months" ||
                    formData.intervalType === "both") && (
                    <div className="space-y-2">
                      <Label htmlFor="intervalMonths">Every (Months) *</Label>
                      <Input
                        id="intervalMonths"
                        type="number"
                        min="1"
                        placeholder="e.g., 6"
                        value={formData.intervalMonths}
                        onChange={(e) =>
                          handleInputChange("intervalMonths", e.target.value)
                        }
                      />
                      {errors.intervalMonths && (
                        <p className="text-sm text-destructive">
                          {errors.intervalMonths}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Current Status */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="currentMileage">Current Mileage</Label>
                <Input
                  id="currentMileage"
                  type="number"
                  min="0"
                  placeholder="e.g., 25000"
                  value={formData.currentMileage}
                  onChange={(e) =>
                    handleInputChange("currentMileage", e.target.value)
                  }
                />
                {errors.currentMileage && (
                  <p className="text-sm text-destructive">
                    {errors.currentMileage}
                  </p>
                )}
                <p className="text-sm text-muted-foreground">
                  Used to calculate mileage-based reminders
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastServiceDate">Last Service Date</Label>
                <Input
                  id="lastServiceDate"
                  type="date"
                  value={formData.lastServiceDate}
                  onChange={(e) =>
                    handleInputChange("lastServiceDate", e.target.value)
                  }
                />
                <p className="text-sm text-muted-foreground">
                  Used to calculate time-based reminders
                </p>
              </div>
            </div>

            {/* Preview of calculated dates */}
            {formData.lastServiceDate &&
              formData.intervalMonths &&
              calculateDueDate() && (
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-medium mb-2 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Calculated Due Date
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Based on your settings, this maintenance will be due on:{" "}
                    <strong>{calculateDueDate()}</strong>
                  </p>
                  {formData.currentMileage && formData.intervalMiles && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Or at mileage:{" "}
                      <strong>{calculateDueMileage()?.toLocaleString()}</strong>
                    </p>
                  )}
                </div>
              )}

            {/* Notifications */}
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5">
                <Label className="text-base font-medium flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  Enable Notifications
                </Label>
                <p className="text-sm text-muted-foreground">
                  Get notified when this maintenance is due
                </p>
              </div>
              <Switch
                checked={formData.notificationsEnabled}
                onCheckedChange={(value) =>
                  handleInputChange("notificationsEnabled", value)
                }
              />
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Any additional notes about this maintenance..."
                rows={3}
                value={formData.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Creating Reminder...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Create Reminder
                  </div>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
