"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { DashboardLayout } from "@/components/dashboard-layout";

interface Owner {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  createdAt: number;
  address?: string;
  pps?: string;
  contact?: string;
  cro?: string;
  idDoc?: string;
  proof?: string;
  rentIban?: string;
  clientIban?: string;
  loeStart?: string;
  loeEnd?: string;
  percentFee?: string;
  fixedFee?: string;
  lettingFee?: string;
  subletFee?: string;
  rtbFee?: string;
  hourlyRate?: string;
  rentIncreaseFee?: string;
  adFee?: string;
  specialOffer?: string;
  notes?: string;
}

const FIELD_KEYS: (keyof Owner)[] = [
  "name", "email", "phone", "address", "pps", "contact", "cro", "idDoc", "proof",
  "rentIban", "clientIban", "loeStart", "loeEnd", "percentFee", "fixedFee",
  "lettingFee", "subletFee", "rtbFee", "hourlyRate", "rentIncreaseFee",
  "adFee", "specialOffer", "notes"
];

export default function ManageOwnerPage() {
  const router = useRouter();
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const [owner, setOwner] = useState<Owner | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem("owners");
    if (stored && id) {
      const allOwners: Owner[] = JSON.parse(stored);
      const found = allOwners.find((o) => o.id === id);
      if (found) setOwner({ ...found });
    }
  }, [id]);

  useEffect(() => {
    if (!owner) return;
    const filled = FIELD_KEYS.filter((key) => owner[key]?.toString().trim());
    setProgress(Math.round((filled.length / FIELD_KEYS.length) * 100));
  }, [owner]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setOwner((prev) => (prev ? { ...prev, [name]: value } : prev));
  };

  const handleSave = () => {
    if (!owner) return;
    const stored = localStorage.getItem("owners");
    if (stored) {
      const allOwners: Owner[] = JSON.parse(stored);
      const updated = allOwners.map((o) => (o.id === owner.id ? owner : o));
      localStorage.setItem("owners", JSON.stringify(updated));
      router.push("/owners");
    }
  };

  if (!owner) {
    return (
      <DashboardLayout>
        <p className="text-muted-foreground mt-12">Loading or owner not found.</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Manage Owner</h1>
        <Button variant="outline" onClick={() => router.push("/owners")}>Back</Button>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <Progress value={progress} className="flex-1" />
        <span className="text-sm text-muted-foreground w-24 text-right">{progress}% complete</span>
      </div>

      {/* Quick Add Fields */}
      <div className="grid md:grid-cols-3 gap-6 mb-8 border p-4 rounded-md bg-zinc-50">
        <div><Label>Name *</Label><Input name="name" value={owner.name} onChange={handleChange} /></div>
        <div><Label>Email</Label><Input name="email" type="email" value={owner.email || ""} onChange={handleChange} /></div>
        <div><Label>Phone</Label><Input name="phone" value={owner.phone || ""} onChange={handleChange} /></div>
      </div>

      {/* Personal Details */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-4">Personal Details</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div><Label>Address</Label><Input name="address" value={owner.address || ""} onChange={handleChange} /></div>
          <div><Label>PPS / Tax Number</Label><Input name="pps" value={owner.pps || ""} onChange={handleChange} /></div>
          <div><Label>Principal Contact</Label><Input name="contact" value={owner.contact || ""} onChange={handleChange} /></div>
          <div><Label>CRO Number</Label><Input name="cro" value={owner.cro || ""} onChange={handleChange} /></div>
        </div>
      </div>

      {/* Documents */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-4">Documents</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div><Label>ID</Label><Input name="idDoc" value={owner.idDoc || ""} onChange={handleChange} /></div>
          <div><Label>Proof of Address</Label><Input name="proof" value={owner.proof || ""} onChange={handleChange} /></div>
        </div>
      </div>

      {/* Bank Details */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-4">Bank Details</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div><Label>Rent IBAN</Label><Input name="rentIban" value={owner.rentIban || ""} onChange={handleChange} /></div>
          <div><Label>Client IBAN</Label><Input name="clientIban" value={owner.clientIban || ""} onChange={handleChange} /></div>
        </div>
      </div>

      {/* Fees */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-4">Management Fees</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div><Label>LoE Start Date</Label><Input name="loeStart" type="date" value={owner.loeStart || ""} onChange={handleChange} /></div>
          <div><Label>LoE End Date</Label><Input name="loeEnd" type="date" value={owner.loeEnd || ""} onChange={handleChange} /></div>
          <div><Label>% of Rent</Label><Input name="percentFee" value={owner.percentFee || ""} onChange={handleChange} /></div>
          <div><Label>Fixed Monthly Fee (€)</Label><Input name="fixedFee" value={owner.fixedFee || ""} onChange={handleChange} /></div>
          <div><Label>Letting Fee (€)</Label><Input name="lettingFee" value={owner.lettingFee || ""} onChange={handleChange} /></div>
          <div><Label>Sublet Fee (€)</Label><Input name="subletFee" value={owner.subletFee || ""} onChange={handleChange} /></div>
          <div><Label>RTB Fee (€)</Label><Input name="rtbFee" value={owner.rtbFee || ""} onChange={handleChange} /></div>
          <div><Label>Hourly Rate</Label><Input name="hourlyRate" value={owner.hourlyRate || ""} onChange={handleChange} /></div>
          <div><Label>Rent Increase Fee</Label><Input name="rentIncreaseFee" value={owner.rentIncreaseFee || ""} onChange={handleChange} /></div>
          <div><Label>Ad Fee</Label><Input name="adFee" value={owner.adFee || ""} onChange={handleChange} /></div>
          <div className="md:col-span-2"><Label>Special Offer</Label><Input name="specialOffer" value={owner.specialOffer || ""} onChange={handleChange} /></div>
        </div>
      </div>

      {/* Notes */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Notes</h2>
        <textarea
          name="notes"
          rows={4}
          className="w-full border rounded-md p-2"
          value={owner.notes || ""}
          onChange={handleChange}
        />
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSave}>Save Changes</Button>
      </div>
    </DashboardLayout>
  );
}
