"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Plus } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockVehicles } from "@/data/mock-data";

const serviceTypes = [
  "Oil Change",
  "Brake Service",
  "Tire Rotation",
  "Annual Inspection",
  "Transmission Service",
  "Battery Replacement",
  "Air Filter",
  "Cabin Air Filter",
  "Coolant Service",
  "Spark Plugs",
  "Timing Belt",
  "Other",
];

export default function AddServicePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  // Form state
  const [formData, setFormData] = React.useState({
    vehicleId: "",
    type: "",
    provider: "",
    cost: "",
    date: new Date().toISOString().split("T")[0], // Today's date
    mileage: "",
    description: "",
    parts: "",
    notes: "",
  });

  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const handleInputChange = (field: string, value: string) => {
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
    if (!formData.type) newErrors.type = "Please select a service type";
    if (!formData.provider.trim()) newErrors.provider = "Provider is required";
    if (
      !formData.cost ||
      isNaN(Number(formData.cost)) ||
      Number(formData.cost) <= 0
    ) {
      newErrors.cost = "Please enter a valid cost";
    }
    if (!formData.date) newErrors.date = "Date is required";
    if (
      !formData.mileage ||
      isNaN(Number(formData.mileage)) ||
      Number(formData.mileage) < 0
    ) {
      newErrors.mileage = "Please enter valid mileage";
    }
    if (!formData.description.trim())
      newErrors.description = "Description is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Service logged:", {
      ...formData,
      cost: Number(formData.cost),
      mileage: Number(formData.mileage),
      parts: formData.parts
        ? formData.parts
            .split(",")
            .map((p) => p.trim())
            .filter(Boolean)
        : [],
      id: Date.now().toString(), // In real app, this would come from the API
    });

    setIsSubmitting(false);
    router.push("/services");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-heading">Log Service</h1>
          <p className="text-body text-muted-foreground">
            Add a new maintenance record to your service history
          </p>
        </div>
      </div>

      {/* Form */}
      <Card>
        <CardHeader>
          <CardTitle>Service Details</CardTitle>
          <CardDescription>
            Fill in the details of the maintenance service performed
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

              {/* Service Type */}
              <div className="space-y-2">
                <Label htmlFor="type">Service Type *</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => handleInputChange("type", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select service type" />
                  </SelectTrigger>
                  <SelectContent>
                    {serviceTypes.map((type) => (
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

              {/* Provider */}
              <div className="space-y-2">
                <Label htmlFor="provider">Service Provider *</Label>
                <Input
                  id="provider"
                  placeholder="e.g., Quick Lube Plus, AutoZone, etc."
                  value={formData.provider}
                  onChange={(e) =>
                    handleInputChange("provider", e.target.value)
                  }
                />
                {errors.provider && (
                  <p className="text-sm text-destructive">{errors.provider}</p>
                )}
              </div>

              {/* Cost */}
              <div className="space-y-2">
                <Label htmlFor="cost">Cost *</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                    $
                  </span>
                  <Input
                    id="cost"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    className="pl-8"
                    value={formData.cost}
                    onChange={(e) => handleInputChange("cost", e.target.value)}
                  />
                </div>
                {errors.cost && (
                  <p className="text-sm text-destructive">{errors.cost}</p>
                )}
              </div>

              {/* Date */}
              <div className="space-y-2">
                <Label htmlFor="date">Service Date *</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange("date", e.target.value)}
                />
                {errors.date && (
                  <p className="text-sm text-destructive">{errors.date}</p>
                )}
              </div>

              {/* Mileage */}
              <div className="space-y-2">
                <Label htmlFor="mileage">Mileage *</Label>
                <Input
                  id="mileage"
                  type="number"
                  min="0"
                  placeholder="e.g., 25000"
                  value={formData.mileage}
                  onChange={(e) => handleInputChange("mileage", e.target.value)}
                />
                {errors.mileage && (
                  <p className="text-sm text-destructive">{errors.mileage}</p>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Brief description of the service performed..."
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

            {/* Parts */}
            <div className="space-y-2">
              <Label htmlFor="parts">Parts Used (Optional)</Label>
              <Input
                id="parts"
                placeholder="e.g., Oil filter, Air filter, Brake pads (comma-separated)"
                value={formData.parts}
                onChange={(e) => handleInputChange("parts", e.target.value)}
              />
              <p className="text-sm text-muted-foreground">
                Separate multiple parts with commas
              </p>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Any additional notes about the service..."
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
                    Logging Service...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Log Service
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
