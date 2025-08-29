"use client";

import React from "react";
import { Button } from "@/components/ui/button";

export default function TenantDetailsModal({
  tenant,
  onClose,
}: {
  tenant: any;
  onClose: () => void;
}) {
  if (!tenant) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-lg shadow max-w-lg w-full p-6">
        <h2 className="text-2xl font-bold mb-6">Tenant Details</h2>

        <div className="grid grid-cols-2 gap-4 text-gray-800">
          <p><strong>Name:</strong> {tenant.name || "-"}</p>
          <p><strong>Email:</strong> {tenant.email || "-"}</p>
          <p><strong>Phone:</strong> {tenant.phone || "-"}</p>
          <p><strong>Unit Number:</strong> {tenant.unitNumber || "-"}</p>
          <p><strong>Move In Date:</strong> {tenant.moveInDate || "-"}</p>
          <p><strong>Notes:</strong> {tenant.notes || "-"}</p>
        </div>

        <div className="mt-6 flex justify-end space-x-2">
          <Button
            variant="outline"
            onClick={() => alert("Export PDF triggered")}
          >
            Export PDF
          </Button>
          <Button
            variant="secondary"
            onClick={() => alert("Send details triggered")}
          >
            Send
          </Button>
          <Button
            variant="destructive"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
