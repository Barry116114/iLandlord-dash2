import React from 'react';

export default function StepAddProperty() {
  return (
    <div className="w-full max-w-2xl mx-auto bg-white shadow-md rounded p-6 space-y-4">
      {/* ✅ Onboarding helper copy */}
      <div className="bg-muted p-4 rounded">
        <p className="text-sm text-muted-foreground">
          Let's add some basic details of the property. You can add more details later.
        </p>
      </div>

      <h2 className="text-xl font-semibold">
        Step 2 of 5: Add Property
      </h2>
      <p className="text-gray-600">
        Please enter the property details below. This helps set the foundation for leases and tenants.
      </p>

      <form className="space-y-4">
        {/* Property Address */}
        <input
          type="text"
          className="w-full border p-2 rounded"
          placeholder="Property Address *"
          defaultValue="123 Main Street, Cork"
        />

        {/* Property Type */}
        <select className="w-full border p-2 rounded" defaultValue="">
          <option value="">Select Property Type</option>
          <option value="apartment">Apartment</option>
          <option value="house">House</option>
          <option value="studio">Studio</option>
          <option value="office">Office</option>
          <option value="retail">Retail</option>
          <option value="other">Other</option>
        </select>

        {/* Floor(s) and Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="number"
            className="w-full border p-2 rounded"
            placeholder="Floor(s)"
          />
          <input
            type="number"
            className="w-full border p-2 rounded"
            placeholder="Area (sqm)"
          />
        </div>

        {/* Description */}
        <textarea
          className="w-full border p-2 rounded"
          placeholder="Property Description"
        ></textarea>
      </form>
    </div>
  );
}
