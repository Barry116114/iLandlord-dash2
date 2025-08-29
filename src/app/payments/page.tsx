"use client";
import { useState, useEffect } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
// ... existing code ... <other imports>

// ... existing code ... <interface definitions>

export default function PaymentsPage() {
  const [payments, setPayments, isClient] = useLocalStorage<Payment[]>('payments', []);
  const [properties, setProperties] = useLocalStorage<Property[]>('properties', []);
  const [tenants, setTenants] = useLocalStorage<Tenant[]>('tenants', []);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | 'all'>('all');
  const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data from localStorage using custom hook - no need for manual useEffect
  // The custom hook handles client-side loading automatically

  useEffect(() => {
    if (isClient) {
      setIsLoaded(true);
    }
  }, [isClient]);

  // Rest of component logic...
  // Filter payments based on search term and status
  const filteredPayments = payments.filter(payment => {
    const matchesSearch =
      payment.tenantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.propertyAddress.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Get the selected payment for editing
  const selectedPayment = selectedPaymentId
    ? payments.find(payment => payment.id === selectedPaymentId)
    : null;

  // Handle adding a new payment
  const handleAddPayment = (paymentData: Omit<Payment, 'id' | 'createdAt'>) => {
    const newPayment: Payment = {
      ...paymentData,
      id: uuidv4(),
      createdAt: Date.now(),
    };
    setPayments([...payments, newPayment]);
    setIsAddModalOpen(false);
  };

  // Handle editing a payment
  const handleEditPayment = (paymentData: Omit<Payment, 'id' | 'createdAt'>) => {
    setPayments(
      payments.map(payment =>
        payment.id === selectedPaymentId
          ? { ...payment, ...paymentData }
          : payment
      )
    );
    setIsEditModalOpen(false);
    setSelectedPaymentId(null);
  };

  // Handle deleting a payment
  const handleDeletePayment = () => {
    setPayments(payments.filter(payment => payment.id !== selectedPaymentId));
    setIsDeleteDialogOpen(false);
    setSelectedPaymentId(null);
  };

  // Open edit modal for a payment
  const openEditModal = (id: string) => {
    setSelectedPaymentId(id);
    setIsEditModalOpen(true);
  };

  // Open delete confirmation dialog for a payment
  const openDeleteDialog = (id: string) => {
    setSelectedPaymentId(id);
    setIsDeleteDialogOpen(true);
  };

  // Don't render until client-side hydration is complete
  if (!isClient) {
    return (
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Payments</h1>
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Payments</h1>
        <Button onClick={() => setIsAddModalOpen(true)} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Record Payment
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search payments..."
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

        <Select
          value={statusFilter}
          onValueChange={(value) => setStatusFilter(value as PaymentStatus | 'all')}
        >
          <SelectTrigger className="w-full sm:w-[180px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="received">Received</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="overdue">Overdue</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Rest of the component JSX... */}

      {/* Include the rest of the existing JSX structure with modals, tables, etc. */}
    </>
  );
}
