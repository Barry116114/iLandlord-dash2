"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Label } from "../../../../components/ui/label";
import { Progress } from "../../../../components/ui/progress";
import EditLeaseForm from "../../../../components/ui/edit-lease-form"; // ✅ Import the form

export default function EditLeasePage() {
  const router = useRouter();
  const { leaseId } = useParams();
  const [form, setForm] = useState<any>(null);

  useEffect(() => {
    const leases = JSON.parse(localStorage.getItem("leases") || "[]");
    const lease = leases.find((l: any) => l.id === leaseId);
    if (!lease) {
      router.push("/leases");
      return;
    }

    setForm({
      ...lease,
      deposit: lease.deposit || "",
      frequency: lease.frequency || "",
      termYears: lease.termYears ?? "",
      termMonths: lease.termMonths ?? "",
      keys: lease.keys ?? "",
      fobs: lease.fobs ?? "",
      clickers: lease.clickers ?? "",
      electricity: lease.electricity || "",
      gas: lease.gas || "",
      water: lease.water || "",
      rpz: lease.rpz || "No",
      rentReviewFreq: lease.rentReviewFreq || "",
      registered: lease.registered ?? false,
      rtNumber: lease.rtNumber || "",
      signedLease: null,
      otherDocs: null,
      photos: null,
      notes: lease.notes || "",
    });
  }, [leaseId, router]);

  const totalFields = 19;
  const filled = Object.values({
    rent: form?.monthlyRent,
    deposit: form?.deposit,
    frequency: form?.frequency,
    startDate: form?.startDate,
    termYears: form?.termYears,
    termMonths: form?.termMonths,
    keys: form?.keys,
    fobs: form?.fobs,
    clickers: form?.clickers,
    electricity: form?.electricity,
    gas: form?.gas,
    water: form?.water,
    rpz: form?.rpz,
    rentReviewFreq: form?.rentReviewFreq,
    registered: form?.registered,
    rtNumber: form?.rtNumber,
    signedLease: form?.signedLease,
    otherDocs: form?.otherDocs,
    notes: form?.notes,
  }).filter((v) => v !== "" && v !== null && v !== undefined).length;
  const progress = Math.round((filled / totalFields) * 100);

  if (!form) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto p-6 mb-10 space-y-8">
      <h1 className="text-2xl font-bold">Manage Lease</h1>
      <div>
        <Label className="text-sm font-medium">Progress: {progress}%</Label>
        <Progress value={progress} className="mt-1" />
      </div>

      {/* ✅ Render the form */}
      <EditLeaseForm lease={form} />
    </div>
  );
}
