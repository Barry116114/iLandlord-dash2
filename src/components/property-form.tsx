"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Property } from "@/types";
import { X } from "lucide-react";

interface PropertyFormProps {
  property?: Property;
  onSubmit: (property: Omit<Property, "id" | "createdAt">) => void;
  onCancel: () => void;
  title: string;
}

export function PropertyForm({ property, onSubmit, onCancel, title }: PropertyFormProps) {
  const [formValues, setFormValues] = useState({
    owner: property?.owner || "",
    address: property?.address || "",
    type: property?.type || "",
    bedrooms: property?.bedrooms ?? 0,
    bathrooms: property?.bathrooms ?? 0,
    floors: property?.floors ?? 0,
    area: property?.area ?? 0,
    mprn: property?.mprn || "",
  });

  const [ownerQuery, setOwnerQuery] = useState("");
  const [ownerSuggestions, setOwnerSuggestions] = useState<{ name: string; email: string }[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const suggestions = users
      .filter((u: any) =>
        u.name.toLowerCase().includes(ownerQuery.toLowerCase()) ||
        u.email?.toLowerCase().includes(ownerQuery.toLowerCase())
      )
      .map((u: any) => ({ name: u.name, email: u.email }));
    setOwnerSuggestions(suggestions);
  }, [ownerQuery]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formValues.owner.trim()) newErrors.owner = "Owner is required";
    if (!formValues.address.trim()) newErrors.address = "Address is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormValues(prev => ({
      ...prev,
      [name]: type === "number" ? Number.parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    onSubmit({ ...formValues });
  };

  const handleOwnerSelect = (name: string) => {
    setFormValues(prev => ({ ...prev, owner: name }));
    setOwnerQuery("");
    setOwnerSuggestions([]);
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Label htmlFor="owner">Owner</Label>
            <Input
              id="owner"
              name="owner"
              placeholder="Search or type owner name"
              value={formValues.owner}
              autoComplete="name"
              onChange={(e) => {
                setFormValues(prev => ({ ...prev, owner: e.target.value }));
                setOwnerQuery(e.target.value);
              }}
              className={errors.owner ? "border-red-500" : ""}
            />
            {ownerSuggestions.length > 0 && (
              <ul className="absolute w-full z-10 mt-1 bg-white border rounded shadow text-sm max-h-40 overflow-y-auto">
                {ownerSuggestions.map((user, index) => (
                  <li
                    key={index}
                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => handleOwnerSelect(user.name)}
                  >
                    <div className="font-medium">{user.name}</div>
                    <div className="text-xs text-muted-foreground">{user.email}</div>
                  </li>
                ))}
              </ul>
            )}
            {errors.owner && <p className="text-red-500 text-sm mt-1">{errors.owner}</p>}
          </div>

          <div>
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              name="address"
              placeholder="Enter property address"
              value={formValues.address}
              onChange={handleChange}
              className={errors.address ? "border-red-500" : ""}
            />
            {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
          </div>

          <div>
            <Label htmlFor="type">Type</Label>
            <select
              id="type"
              name="type"
              value={formValues.type}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            >
              <option value="">Select type</option>
              <option>Apartment</option>
              <option>House</option>
              <option>Studio</option>
              <option>Office</option>
              <option>Retail</option>
              <option>Restaurant</option>
              <option>Shop</option>
              <option>Car space</option>
              <option>Other</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="bedrooms">Bedrooms</Label>
              <Input
                id="bedrooms"
                name="bedrooms"
                type="number"
                value={formValues.bedrooms}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="bathrooms">Bathrooms</Label>
              <Input
                id="bathrooms"
                name="bathrooms"
                type="number"
                value={formValues.bathrooms}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="floors">Floors</Label>
              <Input
                id="floors"
                name="floors"
                type="number"
                value={formValues.floors}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="area">Area (sqm)</Label>
              <Input
                id="area"
                name="area"
                type="number"
                value={formValues.area}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="mprn">MPRN</Label>
            <Input
              id="mprn"
              name="mprn"
              placeholder="Electric meter ID"
              value={formValues.mprn}
              onChange={handleChange}
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit">
              {property ? "Update" : "Add"} Property
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}