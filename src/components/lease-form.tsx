"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { X } from "lucide-react";
import type { Lease, Property } from "@/types";

interface LeaseFormProps {
  lease?: Lease;
  properties: Property[];
  onSubmit: (lease: Omit<Lease, "id" | "createdAt">) => void;
  onCancel: () => void;
  title: string;
}

export function LeaseForm({
  lease,
  properties,
  onSubmit,
  onCancel,
  title,
}: LeaseFormProps) {
  const [formValues, setFormValues] = useState({
    propertyId: lease?.propertyId || "",
    type: lease?.leaseType || "",
    monthlyRent: lease?.monthlyRent?.toString() || "",
    deposit: lease?.deposit?.toString() || "",
    frequency: lease?.frequency || "",
    startDate: lease?.startDate || "",
    termYears: lease?.termYears?.toString() || "",
    termMonths: lease?.termMonths?.toString() || "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (name: string, value: string) => {
    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formValues.propertyId) newErrors.propertyId = "Property is required.";
    if (!formValues.type) newErrors.type = "Type is required.";
    if (!formValues.monthlyRent || Number(formValues.monthlyRent) <= 0) newErrors.monthlyRent = "Rent must be positive.";
    if (!formValues.startDate) newErrors.startDate = "Start date is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const leaseData: Omit<Lease, "id" | "createdAt"> = {
      propertyId: formValues.propertyId,
      leaseType: formValues.type,
      monthlyRent: Number.parseFloat(formValues.monthlyRent),
      deposit: Number.parseFloat(formValues.deposit || "0"),
      frequency: formValues.frequency,
      startDate: formValues.startDate,
      termYears: Number.parseInt(formValues.termYears || "0", 10),
      termMonths: Number.parseInt(formValues.termMonths || "0", 10),
      notes: "",
    };

    onSubmit(leaseData);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6 relative">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">{title}</h2>
          <Button variant="ghost" size="icon" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Property dropdown */}
          <div>
            <Label htmlFor="propertyId">Property *</Label>
            <Select
              value={formValues.propertyId}
              onValueChange={(val) => handleChange("propertyId", val)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select property" />
              </SelectTrigger>
              <SelectContent>
                {properties.map((prop) => (
                  <SelectItem key={prop.id} value={prop.id}>
                    {prop.name || prop.address}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.propertyId && (
              <p className="text-red-500 text-xs mt-1">{errors.propertyId}</p>
            )}
          </div>

          {/* Type */}
          <div>
            <Label htmlFor="type">Type *</Label>
            <Select
              value={formValues.type}
              onValueChange={(val) => handleChange("type", val)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Residential">Residential</SelectItem>
                <SelectItem value="Commercial">Commercial</SelectItem>
              </SelectContent>
            </Select>
            {errors.type && (
              <p className="text-red-500 text-xs mt-1">{errors.type}</p>
            )}
          </div>

          {/* Monthly Rent */}
          <div>
            <Label htmlFor="monthlyRent">Rent (€) *</Label>
            <Input
              id="monthlyRent"
              name="monthlyRent"
              type="number"
              placeholder="0.00"
              value={formValues.monthlyRent}
              onChange={(e) => handleChange("monthlyRent", e.target.value)}
              className={errors.monthlyRent ? "border-red-500" : ""}
            />
            {errors.monthlyRent && (
              <p className="text-red-500 text-xs mt-1">{errors.monthlyRent}</p>
            )}
          </div>

          {/* Deposit */}
          <div>
            <Label htmlFor="deposit">Deposit (€)</Label>
            <Input
              id="deposit"
              name="deposit"
              type="number"
              placeholder="0.00"
              value={formValues.deposit}
              onChange={(e) => handleChange("deposit", e.target.value)}
            />
          </div>

          {/* Frequency */}
          <div>
            <Label htmlFor="frequency">Frequency</Label>
            <Select
              value={formValues.frequency}
              onValueChange={(val) => handleChange("frequency", val)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent>
                {["Monthly", "Annually", "Quarterly", "Weekly", "Bi‑Annual"].map((freq) => (
                  <SelectItem key={freq} value={freq}>
                    {freq}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Start Date */}
          <div>
            <Label htmlFor="startDate">Start Date *</Label>
            <Input
              id="startDate"
              name="startDate"
              type="date"
              value={formValues.startDate}
              onChange={(e) => handleChange("startDate", e.target.value)}
              className={errors.startDate ? "border-red-500" : ""}
            />
            {errors.startDate && (
              <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>
            )}
          </div>

          {/* Term */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="termYears">Term (Years)</Label>
              <Input
                id="termYears"
                name="termYears"
                type="number"
                value={formValues.termYears}
                onChange={(e) => handleChange("termYears", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="termMonths">Term (Months)</Label>
              <Input
                id="termMonths"
                name="termMonths"
                type="number"
                value={formValues.termMonths}
                onChange={(e) => handleChange("termMonths", e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit">{lease ? "Update" : "Add"} Lease</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
