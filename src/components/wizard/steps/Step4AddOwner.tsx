'use client';

import React from 'react';

export default function StepAddOwner() {
  return (
    <div className="w-full max-w-2xl mx-auto bg-white shadow-md rounded p-6 space-y-6">
      {/* Updated heading */}
      <h2 className="text-2xl font-bold mb-2">
        Step 1 of 5: Add Owner
      </h2>

      {/* Intro text unchanged */}
      <p className="text-gray-700">
        Please enter the property owner’s details below. This ensures the owner’s information is correctly recorded for communication and property records.
      </p>

      <form className="space-y-4">
        {/* Owner Full Name */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Owner Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="ownerFullName"
            className="w-full border border-gray-300 p-2 rounded"
            placeholder="Enter owner's full name"
          />
        </div>

        {/* Owner Email */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Owner Email
          </label>
          <input
            type="email"
            name="ownerEmail"
            className="w-full border border-gray-300 p-2 rounded"
            placeholder="Enter owner's email"
          />
        </div>

        {/* Owner Phone */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Owner Phone
          </label>
          <input
            type="tel"
            name="ownerPhone"
            className="w-full border border-gray-300 p-2 rounded"
            placeholder="Enter owner's phone number"
          />
        </div>

        {/* Owner Notes */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Notes
          </label>
          <textarea
            name="ownerNotes"
            className="w-full border border-gray-300 p-2 rounded"
            placeholder="Enter any notes about the owner"
          ></textarea>
          <p className="text-sm text-gray-500 mt-1">
            Owner prefers to be contacted by email.
          </p>
        </div>
      </form>
    </div>
  );
}
