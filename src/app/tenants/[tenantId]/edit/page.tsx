"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function ManageTenantPage() {
  const { tenantId } = useParams();
  const router = useRouter();
  const [form, setForm] = useState<any>(null);
  const totalFields = 15;

  useEffect(() => {
    const tenants = JSON.parse(localStorage.getItem("tenants") || "[]");
    const leases = JSON.parse(localStorage.getItem("leases") || "[]");
    const t = tenants.find((x: any) => x.id === tenantId);
    if (!t) return router.push("/tenants");

    setForm({
      leaseId: t.leaseId || "",
      name: t.name || "",
      email: t.email || "",
      phone: t.phone || "",
      pps: t.pps || "",
      contact: t.contact || "",
      cro: t.cro || "",
      carReg: t.carReg || "",
      moveReason: t.moveReason || "",
      nextOfKin: t.nextOfKin || "",
      rtbCheck: t.rtbCheck || false,
      judgementCheck: t.judgementCheck || false,
      idFile: null,
      landlordRef: null,
      workRef: null,
      ppsProof: null,
      addressProof: null,
      notes: t.notes || "",
      leasesList: leases.map((l: any) => ({ id: l.id, label: `${l.propertyName} / ${l.monthlyRent}€` }))
    });
  }, [tenantId, router]);

  if (!form) return <div className="p-6">Loading...</div>;

  const handleChange = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }));
  const handleFile = (k: string, files: FileList | null) => handleChange(k, files ? files[0] : null);

  const handleSubmit = () => {
    const tenants = JSON.parse(localStorage.getItem("tenants") || "[]");
    const updated = tenants.map((x: any) =>
      x.id === tenantId ? { ...x, ...form } : x
    );
    localStorage.setItem("tenants", JSON.stringify(updated));
    router.back();
  };

  const filled = Object.entries(form)
    .filter(([k, v]) =>
      [
        "leaseId", "name", "email", "phone", "pps", "contact", "cro",
        "carReg", "moveReason", "nextOfKin", "rtbCheck", "judgementCheck",
        "notes"
      ].includes(k) && (v !== "" && v !== false && v !== null)
    ).length;
  const progress = Math.round((filled / totalFields) * 100);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Manage Tenant</h1>
      <div>
        <Label className="text-sm font-medium">Progress: {progress}%</Label>
        <Progress value={progress} className="mt-1" />
      </div>

      {/* Quick Add */}
      <h2 className="text-lg font-semibold">Quick Add</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Lease *</Label>
          <Select value={form.leaseId} onValueChange={v => handleChange("leaseId", v)}>
            <SelectTrigger><SelectValue placeholder="Select lease..." /></SelectTrigger>
            <SelectContent>
              {form.leasesList.map((l: any) => (
                <SelectItem key={l.id} value={l.id}>{l.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Name *</Label>
          <Input value={form.name} onChange={e => handleChange("name", e.target.value)} required />
        </div>
        <div>
          <Label>Email</Label>
          <Input type="email" value={form.email} onChange={e => handleChange("email", e.target.value)} />
        </div>
        <div>
          <Label>Phone</Label>
          <Input value={form.phone} onChange={e => handleChange("phone", e.target.value)} />
        </div>
      </div>

      {/* Personal Details */}
      <h2 className="text-lg font-semibold pt-4">Personal Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><Label>PPS / Tax Number</Label><Input value={form.pps} onChange={e => handleChange("pps", e.target.value)} /></div>
        <div><Label>Principal Contact</Label><Input value={form.contact} onChange={e => handleChange("contact", e.target.value)} /></div>
        <div><Label>CRO Number</Label><Input value={form.cro} onChange={e => handleChange("cro", e.target.value)} /></div>
        <div><Label>Car Reg</Label><Input value={form.carReg} onChange={e => handleChange("carReg", e.target.value)} /></div>
        <div><Label>Reason for Moving</Label><Input value={form.moveReason} onChange={e => handleChange("moveReason", e.target.value)} /></div>
        <div><Label>Next of Kin</Label><Input value={form.nextOfKin} onChange={e => handleChange("nextOfKin", e.target.value)} /></div>
      </div>

      {/* Documents */}
      <h2 className="text-lg font-semibold pt-4">Documents</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { key: "idFile", label: "ID (passport / drivers licence)" },
          { key: "landlordRef", label: "Landlord Reference" },
          { key: "workRef", label: "Work / College Reference" },
          { key: "ppsProof", label: "Proof of PPS" },
          { key: "addressProof", label: "Proof of Address" }
        ].map(({ key, label }) => (
          <div key={key}>
            <Label>{label}</Label>
            <Input type="file" onChange={e => handleFile(key, e.target.files)} />
          </div>
        ))}
      </div>

      {/* Checklist */}
      <h2 className="text-lg font-semibold pt-4">Checklist</h2>
      <div className="space-y-2">
        <div className="flex items-center space-x-3">
          <Switch checked={form.rtbCheck} onCheckedChange={v => handleChange("rtbCheck", v)} />
          <span>RTB background check</span>
        </div>
        <div className="flex items-center space-x-3">
          <Switch checked={form.judgementCheck} onCheckedChange={v => handleChange("judgementCheck", v)} />
          <span>Judgement background check</span>
        </div>
      </div>

      {/* Notes */}
      <h2 className="text-lg font-semibold pt-4">Notes</h2>
      <div>
        <Label>Notes</Label>
        <Textarea value={form.notes} onChange={e => handleChange("notes", e.target.value)} rows={4} />
      </div>

      {/* Actions */}
      <div className="flex justify-end space-x-2 pt-4">
        <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
        <Button onClick={handleSubmit}>Save Tenant</Button>
      </div>
    </div>
  );
}
