import React from 'react';

export default function StepAddTenant() {
  return (
    <div className="w-full max-w-2xl mx-auto bg-white shadow-md rounded p-6 space-y-4">
      {/* ✅ Onboarding helper copy */}
      <div className="bg-muted p-4 rounded">
        <p className="text-sm text-muted-foreground">
          Keep all tenant details in one place. Communication, references, and rental history are easier to manage when it’s all connected.
        </p>
      </div>

      <h2 className="text-xl font-semibold">
        Step 4 of 5: Add Tenant
      </h2>

      <form className="space-y-4">
        {/* Tenant Full Name */}
        <input
          type="text"
          className="w-full border p-2 rounded"
          placeholder="Tenant Full Name *"
          defaultValue="Sarah McGrath"
        />

        {/* Tenant Email */}
        <input
          type="email"
          className="w-full border p-2 rounded"
          placeholder="Tenant Email"
          defaultValue="sarah@example.com"
        />

        {/* Tenant Phone */}
        <input
          type="tel"
          className="w-full border p-2 rounded"
          placeholder="Tenant Phone"
          defaultValue="0871234567"
        />

        {/* Notes */}
        <textarea
          className="w-full border p-2 rounded"
          placeholder="Tenant Notes"
          defaultValue="Quiet tenant, long-term lease preferred."
        ></textarea>
      </form>
    </div>
  );
}
