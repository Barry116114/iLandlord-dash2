"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { X } from "lucide-react";

interface TenantFormProps {
  tenant?: any;
  onSubmit: (tenant: any) => void;
  onCancel: () => void;
  title: string;
}

export function TenantForm({ tenant, onSubmit, onCancel, title }: TenantFormProps) {
  const [formValues, setFormValues] = useState({
    leaseId: tenant?.leaseId || "",
    name: tenant?.name || "",
    email: tenant?.email || "",
    phone: tenant?.phone || "",
  });

  const [leases, setLeases] = useState<{ id: string; label: string }[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("leases") || "[]");
    const mapped = stored.map((l: any) => ({
      id: l.id,
      label: `${l.propertyName || "Unknown Property"} – ${l.tenantName || "Unnamed"}`
    }));
    setLeases(mapped);
  }, []);

  const handleChange = (field: string, value: any) => {
    setFormValues(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formValues);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6 relative overflow-y-auto max-h-[90vh]">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">{title}</h2>
          <Button variant="ghost" size="icon" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Quick Add */}
          <div>
            <h3 className="font-semibold mb-2">Quick Add</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Lease *</Label>
                <Select
                  value={formValues.leaseId}
                  onValueChange={(val) => handleChange("leaseId", val)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select lease..." />
                  </SelectTrigger>
                  <SelectContent>
                    {leases.map((l) => (
                      <SelectItem key={l.id} value={l.id}>
                        {l.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Name *</Label>
                <Input
                  value={formValues.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  required
                />
              </div>

              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={formValues.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                />
              </div>

              <div>
                <Label>Phone</Label>
                <Input
                  value={formValues.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
            <Button type="submit">{tenant ? "Update" : "Add"} Tenant</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
