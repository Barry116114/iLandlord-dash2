import React from 'react';

export default function StepAddLease() {
  return (
    <div className="w-full max-w-2xl mx-auto bg-white shadow-md rounded p-6 space-y-4">
      {/* ✅ Onboarding helper copy */}
      <div className="bg-muted p-4 rounded">
        <p className="text-sm text-muted-foreground">
          Link a lease to this property to keep track of rents. You can add more details later. We'll add tenants in the next step. Skip this step if the property is vacant.
        </p>
      </div>

      <h2 className="text-xl font-semibold">
        Step 3 of 5: Add Lease
      </h2>

      <form className="space-y-4">
        {/* Monthly Rent */}
        <input
          type="number"
          className="w-full border p-2 rounded"
          placeholder="Monthly Rent (€) *"
          defaultValue={1350}
        />

        {/* Deposit */}
        <input
          type="number"
          className="w-full border p-2 rounded"
          placeholder="Deposit"
        />

        {/* Frequency */}
        <select className="w-full border p-2 rounded" defaultValue="">
          <option value="">Select Frequency</option>
          <option value="monthly">Monthly</option>
          <option value="weekly">Weekly</option>
          <option value="quarterly">Quarterly</option>
          <option value="annually">Annually</option>
        </select>

        {/* Start Date */}
        <input
          type="date"
          className="w-full border p-2 rounded"
          placeholder="Start Date"
        />

        {/* Notes */}
        <textarea
          className="w-full border p-2 rounded"
          placeholder="Lease Notes"
        ></textarea>
      </form>
    </div>
  );
}
