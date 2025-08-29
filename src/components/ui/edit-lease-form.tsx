"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

interface Lease {
  id: string;
  propertyId: string;
  leaseType?: string;
  propertyName?: string;
  startDate: string;
  endDate?: string;
  rent?: string;
  monthlyRent?: string;
  deposit?: string;
  frequency?: string;
  termYears?: string;
  termMonths?: string;
  keys?: string;
  fobs?: string;
  clickers?: string;
  electricity?: string;
  gas?: string;
  water?: string;
  rpz?: string;
  rentReviewFreq?: string;
  registered?: boolean;
  rtNumber?: string;
  signedLease?: File | null;
  otherDocs?: File | null;
  photos?: FileList | null;
  notes?: string;
}

export default function EditLeaseForm({ lease }: { lease: Lease }) {
  const [form, setForm] = useState<Lease>({ ...lease });

  useEffect(() => {
    setForm({ ...lease });
  }, [lease]);

  const handleChange = (field: string, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFile = (field: string, files: FileList | null) => {
    setForm((prev) => ({
      ...prev,
      [field]: files ? (field === "photos" ? files : files[0]) : null,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Save lease manage form:", form);
    // TODO: persist logic (e.g., localStorage or call a save handler)
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <form onSubmit={handleSubmit} className="space-y-8">

        {/* Quick Add */}
        <div>
          <h2 className="font-semibold text-lg mb-2">Quick Add</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><Label>Property *</Label><Input value={form.propertyName || ""} disabled /></div>
            <div><Label>Lease Type</Label><Input value={form.leaseType || ""} disabled /></div>
            <div><Label>Monthly Rent (€) *</Label><Input type="number" value={form.monthlyRent || ""} onChange={(e) => handleChange("monthlyRent", e.target.value)} /></div>
            <div><Label>Deposit (€)</Label><Input type="number" value={form.deposit || ""} onChange={(e) => handleChange("deposit", e.target.value)} /></div>
            <div>
              <Label>Frequency</Label>
              <Select value={form.frequency} onValueChange={(v) => handleChange("frequency", v)}>
                <SelectTrigger><SelectValue placeholder="Select frequency" /></SelectTrigger>
                <SelectContent>
                  {["Monthly", "Quarterly", "Annually", "Weekly", "Bi‑Annual"].map((opt) => (
                    <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div><Label>Start Date *</Label><Input type="date" value={form.startDate || ""} onChange={(e) => handleChange("startDate", e.target.value)} /></div>
            <div><Label>Term (Years)</Label><Input type="number" value={form.termYears || ""} onChange={(e) => handleChange("termYears", e.target.value)} /></div>
            <div><Label>Term (Months)</Label><Input type="number" value={form.termMonths || ""} onChange={(e) => handleChange("termMonths", e.target.value)} /></div>
          </div>
        </div>

        {/* Advanced */}
        <div>
          <h2 className="font-semibold text-lg mb-2">Advanced</h2>
          <div className="space-y-6">

            {/* Keys */}
            <div>
              <h3 className="font-medium mb-1">Keys</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {["keys", "fobs", "clickers"].map((f) => (
                  <div key={f}>
                    <Label>Number of {f.charAt(0).toUpperCase() + f.slice(1)}</Label>
                    <Input type="number" value={(form as any)[f] || ""} onChange={(e) => handleChange(f, e.target.value)} />
                  </div>
                ))}
              </div>
            </div>

            {/* Meters */}
            <div>
              <h3 className="font-medium mb-1">Meter Readings</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {["electricity", "gas", "water"].map((f) => (
                  <div key={f}>
                    <Label>{f.charAt(0).toUpperCase() + f.slice(1)}</Label>
                    <Input value={(form as any)[f] || ""} onChange={(e) => handleChange(f, e.target.value)} />
                  </div>
                ))}
              </div>
            </div>

            {/* Rent Review */}
            <div>
              <h3 className="font-medium mb-1">Rent Review</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>RPZ</Label>
                  <Select value={form.rpz} onValueChange={(v) => handleChange("rpz", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yes">Yes</SelectItem>
                      <SelectItem value="No">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Review Frequency</Label>
                  <Select value={form.rentReviewFreq} onValueChange={(v) => handleChange("rentReviewFreq", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["Annual", "5 Years", "Monthly"].map((opt) => (
                        <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Checklist */}
            <div>
              <h3 className="font-medium mb-1">Checklist</h3>
              <div className="flex items-center space-x-2">
                <Switch checked={form.registered || false} onCheckedChange={(v) => handleChange("registered", v)} />
                <Label>Registered with RTB / DPS</Label>
              </div>
              <div className="mt-2">
                <Label>RT Number</Label>
                <Input value={form.rtNumber || ""} onChange={(e) => handleChange("rtNumber", e.target.value)} />
              </div>
            </div>

            {/* Docs */}
            <div>
              <h3 className="font-medium mb-1">Documents</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><Label>Signed Lease</Label><Input type="file" onChange={(e) => handleFile("signedLease", e.target.files)} /></div>
                <div><Label>Other Documents</Label><Input type="file" onChange={(e) => handleFile("otherDocs", e.target.files)} /></div>
              </div>
            </div>

            {/* Photos & Notes */}
            <div>
              <h3 className="font-medium mb-1">Photos</h3>
              <Input type="file" multiple onChange={(e) => handleFile("photos", e.target.files)} />
            </div>
            <div>
              <h3 className="font-medium mb-1">Notes</h3>
              <Textarea value={form.notes || ""} onChange={(e) => handleChange("notes", e.target.value)} rows={4} />
            </div>
          </div>
        </div>

        {/* Save / Cancel */}
        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="outline">Cancel</Button>
          <Button type="submit">Save Lease</Button>
        </div>
      </form>
    </div>
  );
}
