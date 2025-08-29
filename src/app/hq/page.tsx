"use client";

import { DashboardLayout } from "@/components/dashboard-layout";

export default function HQPage() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4">HQ</h1>
        <p className="text-muted-foreground">
          This is a placeholder page for HQ. Navigation remains active so you can safely return to other areas.
        </p>
      </div>
    </DashboardLayout>
  );
}
