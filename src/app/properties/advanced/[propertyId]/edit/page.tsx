'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { EditLeaseForm } from '@/components/ui/edit-lease-form';

interface Lease {
  id: string;
  propertyId: string;
  startDate: string;
  endDate?: string;
  monthlyRent: number;
  deposit?: number;
  frequency?: string;
  termYears?: number;
  termMonths?: number;
  keys?: number;
  fobs?: number;
  clickers?: number;
  electricity?: string;
  gas?: string;
  water?: string;
  rpz?: string;
  rentReviewFreq?: string;
  registered?: boolean;
  rtNumber?: string;
  notes?: string;
  propertyName?: string;
  leaseType?: string;
}

export default function EditLeasePage() {
  const { leaseId } = useParams();
  const [lease, setLease] = useState<Lease | null>(null);

  useEffect(() => {
    if (!leaseId) return;
    const leases = JSON.parse(localStorage.getItem('leases') || '[]');
    const found = leases.find((l: Lease) => l.id === leaseId);
    setLease(found || null);
  }, [leaseId]);

  if (!lease) {
    return <div className="p-6">Loading lease details...</div>;
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Manage Lease</h1>
      <EditLeaseForm lease={lease} />
    </div>
  );
}
