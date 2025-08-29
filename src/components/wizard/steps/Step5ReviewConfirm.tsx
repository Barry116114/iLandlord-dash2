'use client';
import React, { useEffect, useState } from 'react';

export default function Step5ReviewConfirm() {
  const [property, setProperty] = useState<any>(null);
  const [lease, setLease] = useState<any>(null);
  const [tenant, setTenant] = useState<any>(null);
  const [owner, setOwner] = useState<any>(null);
  const [isOwner, setIsOwner] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setProperty(JSON.parse(localStorage.getItem('property') || '{}'));
      setLease(JSON.parse(localStorage.getItem('lease') || '{}'));
      setTenant(JSON.parse(localStorage.getItem('tenant') || '{}'));
      setOwner(JSON.parse(localStorage.getItem('owner') || '{}'));
      setIsOwner(localStorage.getItem('isOwner') === 'true');
    }
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-center">Step 5 of 6: Review & Confirm</h2>
      <p className="text-gray-600 text-center">
        You’re almost done! Review the details below to make sure everything is accurate. 
        This final step ensures your iLandlord setup is clean, connected, and ready to help you manage your properties effortlessly.
      </p>

      <div className="bg-muted p-4 rounded text-sm text-muted-foreground">
        📋 iLandlord brings everything together — property details, lease terms, tenants, and owners — into one smart dashboard. 
        Confirming your setup helps unlock rent tracking, reminders, tenant profiles, and more. You can always make changes later.
      </div>

      <section className="border rounded p-4">
        <h3 className="font-semibold mb-2">🏠 Property</h3>
        <ul className="text-sm space-y-1">
          <li><strong>Address:</strong> {property?.address}</li>
          <li><strong>Type:</strong> {property?.type}</li>
          <li><strong>Bedrooms:</strong> {property?.bedrooms}</li>
          <li><strong>Bathrooms:</strong> {property?.bathrooms}</li>
          <li><strong>Rent:</strong> €{property?.rent}</li>
        </ul>
      </section>

      <section className="border rounded p-4">
        <h3 className="font-semibold mb-2">📄 Lease</h3>
        <ul className="text-sm space-y-1">
          <li><strong>Start Date:</strong> {lease?.startDate}</li>
          <li><strong>Duration:</strong> {lease?.duration} months</li>
          <li><strong>Deposit:</strong> €{lease?.deposit}</li>
        </ul>
      </section>

      <section className="border rounded p-4">
        <h3 className="font-semibold mb-2">👤 Tenant</h3>
        <ul className="text-sm space-y-1">
          <li><strong>Name:</strong> {tenant?.name}</li>
          <li><strong>Email:</strong> {tenant?.email}</li>
          <li><strong>Phone:</strong> {tenant?.phone}</li>
        </ul>
      </section>

      {!isOwner && (
        <section className="border rounded p-4">
          <h3 className="font-semibold mb-2">👥 Owner</h3>
          <ul className="text-sm space-y-1">
            <li><strong>Name:</strong> {owner?.name}</li>
            <li><strong>Email:</strong> {owner?.email}</li>
            <li><strong>Phone:</strong> {owner?.phone}</li>
          </ul>
        </section>
      )}

      <div className="text-center mt-6">
        <p className="text-muted-foreground">
          Everything looks good. Click <strong>Finish</strong> to continue to your dashboard.
        </p>
      </div>
    </div>
  );
}
