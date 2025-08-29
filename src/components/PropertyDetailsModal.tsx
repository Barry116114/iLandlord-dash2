'use client';

import React from 'react';

export default function PropertyDetailsModal({
  property,
  onClose,
}: {
  property: any;
  onClose: () => void;
}) {
  if (!property) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white p-6 rounded shadow max-w-3xl w-full">
        <h2 className="text-2xl font-bold mb-6">Property Details</h2>

        {/* Quick Details */}
        <h3 className="text-lg font-semibold bg-gray-100 px-3 py-2 rounded mb-4">
          Quick Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-800 mb-8">
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Address:</span>
            <span>{property.address || "-"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Owner:</span>
            <span>{property.owner || "-"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Bedrooms:</span>
            <span>{property.bedrooms ?? "-"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Bathrooms:</span>
            <span>{property.bathrooms ?? "-"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Floors:</span>
            <span>{property.floors ?? "-"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">MPRN:</span>
            <span>{property.mprn || "-"}</span>
          </div>
          <div className="flex justify-between sm:col-span-2">
            <span className="text-gray-600 font-medium">Description:</span>
            <span>{property.description || "-"}</span>
          </div>
        </div>

        <div className="border-t border-gray-200 my-4"></div>

        {/* Advanced Details */}
        <h3 className="text-lg font-semibold bg-gray-100 px-3 py-2 rounded mb-4">
          Advanced Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-800">
          {property.alarmCode && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Alarm Code:</span>
              <span>{property.alarmCode}</span>
            </div>
          )}
          {property.accessCode && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Access Code:</span>
              <span>{property.accessCode}</span>
            </div>
          )}
          {property.keyCode && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Key Code:</span>
              <span>{property.keyCode}</span>
            </div>
          )}
          {property.carSpace !== undefined && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Car Space:</span>
              <span>{property.carSpace}</span>
            </div>
          )}
          {property.ber && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">BER:</span>
              <span>{property.ber}</span>
            </div>
          )}
          {property.lptPropertyId && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">LPT Property ID:</span>
              <span>{property.lptPropertyId}</span>
            </div>
          )}
          {property.yearBuilt && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Year Built:</span>
              <span>{property.yearBuilt}</span>
            </div>
          )}
          {property.binLocation && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Bin Location:</span>
              <span>{property.binLocation}</span>
            </div>
          )}
          {property.gprn && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">GPRN:</span>
              <span>{property.gprn}</span>
            </div>
          )}
          {property.omcName && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">
                OMC Name & Contact:
              </span>
              <span>{property.omcName}</span>
            </div>
          )}
          {property.blockManagementCompany && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">
                Block Management Company:
              </span>
              <span>{property.blockManagementCompany}</span>
            </div>
          )}
          {property.annualServiceCharge && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">
                Annual Service Charge:
              </span>
              <span>{property.annualServiceCharge}</span>
            </div>
          )}
          {property.purchaseDate && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Purchase Date:</span>
              <span>{property.purchaseDate}</span>
            </div>
          )}
          {property.purchasePrice && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Purchase Price:</span>
              <span>{property.purchasePrice}</span>
            </div>
          )}
          {property.purchasingSolicitor && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">
                Purchasing Solicitor:
              </span>
              <span>{property.purchasingSolicitor}</span>
            </div>
          )}
          {property.lender && (
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Lender:</span>
              <span>{property.lender}</span>
            </div>
          )}
          {property.notes && (
            <div className="flex justify-between sm:col-span-2">
              <span className="text-gray-600 font-medium">Notes:</span>
              <span>{property.notes}</span>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end space-x-4">
          <button
            onClick={() => alert('Export PDF triggered')}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            Export PDF
          </button>
          <button
            onClick={() => alert('Send to owner/tenant triggered')}
            className="bg-gray-800 text-white px-4 py-2 rounded"
          >
            Send
          </button>
          <button
            onClick={onClose}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
