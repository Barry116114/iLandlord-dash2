"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Plus,
  Search,
  X,
  FileClock
} from "lucide-react";
import Link from "next/link";
import { v4 as uuidv4 } from 'uuid';
import { ConfirmDialog } from "@/components/confirm-dialog";
import type { Property, Tenant } from "@/types";
import { LeaseTable } from "@/components/lease-table";
import { LeaseForm } from "@/components/lease-form";

// Define the lease interface
export interface Lease {
  id: string;
  propertyId: string;
  tenantId: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  notes: string;
  createdAt: number;
}

export default function LeasesPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [leases, setLeases] = useState<Lease[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLeaseId, setSelectedLeaseId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const storedLeases = localStorage.getItem('leases');
    const storedProperties = localStorage.getItem('properties');
    const storedTenants = localStorage.getItem('tenants');

    if (storedLeases) {
      setLeases(JSON.parse(storedLeases));
    }
    if (storedProperties) {
      setProperties(JSON.parse(storedProperties));
    }
    if (storedTenants) {
      setTenants(JSON.parse(storedTenants));
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('leases', JSON.stringify(leases));
    }
  }, [leases, isLoaded]);

  const selectedLease = selectedLeaseId
    ? leases.find(lease => lease.id === selectedLeaseId)
    : null;

  const getPropertyName = (propertyId: string) => {
    const property = properties.find(p => p.id === propertyId);
    return property ? property.name : '';
  };

  const getTenantName = (tenantId: string) => {
    const tenant = tenants.find(t => t.id === tenantId);
    return tenant ? tenant.name : '';
  };

  const filteredLeases = leases.filter(lease => {
    const propertyName = getPropertyName(lease.propertyId) || '';
    const tenantName = getTenantName(lease.tenantId) || '';
    const searchLower = searchTerm.toLowerCase();

    return propertyName.toLowerCase().includes(searchLower) ||
           tenantName.toLowerCase().includes(searchLower);
  });

  const handleAddLease = (leaseData: Omit<Lease, 'id' | 'createdAt'>) => {
    const isDuplicate = leases.some(lease => {
      if (lease.propertyId === leaseData.propertyId && lease.tenantId === leaseData.tenantId) {
        const existingStart = new Date(lease.startDate).getTime();
        const existingEnd = lease.endDate ? new Date(lease.endDate).getTime() : Number.POSITIVE_INFINITY;
        const newStart = new Date(leaseData.startDate).getTime();
        const newEnd = leaseData.endDate ? new Date(leaseData.endDate).getTime() : Number.POSITIVE_INFINITY;

        return (newStart >= existingStart && newStart <= existingEnd) ||
               (newEnd >= existingStart && newEnd <= existingEnd) ||
               (newStart <= existingStart && newEnd >= existingEnd);
      }
      return false;
    });

    if (isDuplicate) {
      alert("A lease already exists for this property and tenant with overlapping dates.");
      return;
    }

    const newLease: Lease = {
      ...leaseData,
      id: uuidv4(),
      createdAt: Date.now(),
    };
    setLeases([...leases, newLease]);
    setIsAddModalOpen(false);
  };

  const handleEditLease = (leaseData: Omit<Lease, 'id' | 'createdAt'>) => {
    const isDuplicate = leases.some(lease => {
      if (lease.id === selectedLeaseId) return false;

      if (lease.propertyId === leaseData.propertyId && lease.tenantId === leaseData.tenantId) {
        const existingStart = new Date(lease.startDate).getTime();
        const existingEnd = lease.endDate ? new Date(lease.endDate).getTime() : Number.POSITIVE_INFINITY;
        const newStart = new Date(leaseData.startDate).getTime();
        const newEnd = leaseData.endDate ? new Date(leaseData.endDate).getTime() : Number.POSITIVE_INFINITY;

        return (newStart >= existingStart && newStart <= existingEnd) ||
               (newEnd >= existingStart && newEnd <= existingEnd) ||
               (newStart <= existingStart && newEnd >= existingEnd);
      }
      return false;
    });

    if (isDuplicate) {
      alert("A lease already exists for this property and tenant with overlapping dates.");
      return;
    }

    setLeases(
      leases.map(lease =>
        lease.id === selectedLeaseId
          ? { ...lease, ...leaseData }
          : lease
      )
    );
    setIsEditModalOpen(false);
    setSelectedLeaseId(null);
  };

  const handleDeleteLease = () => {
    setLeases(leases.filter(lease => lease.id !== selectedLeaseId));
    setIsDeleteDialogOpen(false);
    setSelectedLeaseId(null);
  };

  const openEditModal = (id: string) => {
    setSelectedLeaseId(id);
    setIsEditModalOpen(true);
  };

  const openDeleteDialog = (id: string) => {
    setSelectedLeaseId(id);
    setIsDeleteDialogOpen(true);
  };

  const canAddLease = properties.length > 0 && tenants.length > 0;

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Leases</h1>
        <Button
          onClick={() => setIsAddModalOpen(true)}
          size="sm"
          disabled={!canAddLease}
          title={!canAddLease ? "Add properties and tenants first" : "Add a new lease"}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Lease
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by property or tenant..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              className="absolute right-2.5 top-2.5"
              onClick={() => setSearchTerm('')}
            >
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      <div className="mb-8">
        {filteredLeases.length === 0 ? (
          <Card className="border border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <div className="rounded-full bg-zinc-100 p-3 mb-4">
                <FileClock className="h-6 w-6 text-zinc-400" />
              </div>
              <h3 className="text-lg font-medium mb-1">No leases yet</h3>
              <p className="text-muted-foreground text-center max-w-md mb-4">
                {searchTerm
                  ? "No leases match your search criteria. Try a different search term."
                  : properties.length === 0 || tenants.length === 0
                    ? "You need to add properties and tenants before you can create leases."
                    : "Get started by adding your first lease. Leases you add will appear here."}
              </p>
              {!searchTerm && properties.length > 0 && tenants.length > 0 && (
                <Button onClick={() => setIsAddModalOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Lease
                </Button>
              )}
              {(properties.length === 0 || tenants.length === 0) && (
                <div className="flex gap-2">
                  {properties.length === 0 && (
                    <Button asChild variant="outline">
                      <Link href="/properties">Add Properties</Link>
                    </Button>
                  )}
                  {tenants.length === 0 && (
                    <Button asChild variant="outline">
                      <Link href="/tenants">Add Tenants</Link>
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          <LeaseTable
            leases={filteredLeases}
            properties={properties}
            tenants={tenants}
            onEdit={openEditModal}
            onDelete={openDeleteDialog}
          />
        )}
      </div>

      {isAddModalOpen && (
        <LeaseForm
          title="Add New Lease"
          properties={properties}
          tenants={tenants}
          onCancel={() => setIsAddModalOpen(false)}
          onSubmit={handleAddLease}
        />
      )}

      {isEditModalOpen && selectedLease && (
        <LeaseForm
          title="Edit Lease"
          lease={selectedLease}
          properties={properties}
          tenants={tenants}
          onCancel={() => {
            setIsEditModalOpen(false);
            setSelectedLeaseId(null);
          }}
          onSubmit={handleEditLease}
        />
      )}

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        title="Delete Lease"
        description="Are you sure you want to delete this lease? This action cannot be undone."
        onConfirm={handleDeleteLease}
        onCancel={() => {
          setIsDeleteDialogOpen(false);
          setSelectedLeaseId(null);
        }}
      />
    </>
  );
}
