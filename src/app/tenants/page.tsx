"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Plus,
  Search,
  X,
  UserRound
} from "lucide-react";
import { v4 as uuidv4 } from 'uuid';
import { ConfirmDialog } from "@/components/confirm-dialog";
import { TenantForm } from "@/components/tenant-form";
import { TenantTable } from "@/components/tenant-table";
import TenantDetailsModal from "@/components/tenant-details-modal";

// ... existing code ... <Tenant interface>

export default function TenantsPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTenantId, setSelectedTenantId] = useState<string | null>(null);
  const [previewTenantId, setPreviewTenantId] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  // Client-side only mounting
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Load tenants from localStorage (client-side only)
  useEffect(() => {
    if (!isClient) return;

    try {
      const storedTenants = localStorage.getItem('tenants');
      if (storedTenants) {
        setTenants(JSON.parse(storedTenants));
      }
    } catch (error) {
      console.error("Error loading tenants from localStorage:", error);
    }
  }, [isClient]);

  // Save tenants to localStorage when they change (client-side only)
  useEffect(() => {
    if (!isClient) return;

    try {
      localStorage.setItem('tenants', JSON.stringify(tenants));
    } catch (error) {
      console.error("Error saving tenants to localStorage:", error);
    }
  }, [tenants, isClient]);

  // Filter tenants based on search term
  const filteredTenants = tenants.filter(tenant =>
    tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.unitNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get the selected tenant for editing
  const selectedTenant = selectedTenantId
    ? tenants.find(tenant => tenant.id === selectedTenantId)
    : null;

  // Get the tenant to preview
  const previewTenant = previewTenantId
    ? tenants.find(tenant => tenant.id === previewTenantId)
    : null;

  // Handle adding a new tenant
  const handleAddTenant = (tenantData: Omit<Tenant, 'id' | 'createdAt'>) => {
    const newTenant: Tenant = {
      ...tenantData,
      id: uuidv4(),
      createdAt: Date.now(),
    };
    setTenants([...tenants, newTenant]);
    setIsAddModalOpen(false);
  };

  // Handle editing a tenant
  const handleEditTenant = (tenantData: Omit<Tenant, 'id' | 'createdAt'>) => {
    setTenants(
      tenants.map(tenant =>
        tenant.id === selectedTenantId
          ? { ...tenant, ...tenantData }
          : tenant
      )
    );
    setIsEditModalOpen(false);
    setSelectedTenantId(null);
  };

  // Handle deleting a tenant
  const handleDeleteTenant = () => {
    setTenants(tenants.filter(tenant => tenant.id !== selectedTenantId));
    setIsDeleteDialogOpen(false);
    setSelectedTenantId(null);
  };

  // Open edit modal for a tenant
  const openEditModal = (id: string) => {
    setSelectedTenantId(id);
    setIsEditModalOpen(true);
  };

  // Open delete confirmation dialog for a tenant
  const openDeleteDialog = (id: string) => {
    setSelectedTenantId(id);
    setIsDeleteDialogOpen(true);
  };

  // Open preview modal for a tenant
  const openPreviewModal = (id: string) => {
    setPreviewTenantId(id);
  };

  // Don't render until client-side hydration is complete
  if (!isClient) {
    return (
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Tenants</h1>
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Tenants</h1>
        <Button onClick={() => setIsAddModalOpen(true)} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Tenant
        </Button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tenants..."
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

      {/* Tenants List */}
      <div className="mb-8">
        {filteredTenants.length === 0 ? (
          <Card className="border border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <div className="rounded-full bg-zinc-100 p-3 mb-4">
                <UserRound className="h-6 w-6 text-zinc-400" />
              </div>
              <h3 className="text-lg font-medium mb-1">No tenants yet</h3>
              <p className="text-muted-foreground text-center max-w-md mb-4">
                {searchTerm
                  ? "No tenants match your search criteria. Try a different search term."
                  : "Get started by adding your first tenant. Tenants you add will appear here."}
              </p>
              {!searchTerm && (
                <Button onClick={() => setIsAddModalOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Tenant
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <TenantTable
            tenants={filteredTenants}
            onEdit={openEditModal}
            onDelete={openDeleteDialog}
            onPreview={openPreviewModal}
          />
        )}
      </div>

      {/* Add Tenant Modal */}
      {isAddModalOpen && (
        <TenantForm
          title="Add New Tenant"
          onCancel={() => setIsAddModalOpen(false)}
          onSubmit={handleAddTenant}
        />
      )}

      {/* Edit Tenant Modal */}
      {isEditModalOpen && selectedTenant && (
        <TenantForm
          title="Edit Tenant"
          tenant={selectedTenant}
          onCancel={() => {
            setIsEditModalOpen(false);
            setSelectedTenantId(null);
          }}
          onSubmit={handleEditTenant}
        />
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        title="Delete Tenant"
        description="Are you sure you want to delete this tenant? This action cannot be undone."
        onConfirm={handleDeleteTenant}
        onCancel={() => {
          setIsDeleteDialogOpen(false);
          setSelectedTenantId(null);
        }}
      />

      {/* Preview Tenant Modal */}
      {previewTenant && (
        <TenantDetailsModal
          tenant={previewTenant}
          onClose={() => setPreviewTenantId(null)}
        />
      )}
    </>
  );
}
