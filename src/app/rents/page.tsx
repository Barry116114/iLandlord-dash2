"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import {
  Plus,
  Search,
  X,
  MoreHorizontal,
  Pencil,
  Trash2,
  Euro,
  TrendingUp,
  Calendar,
  Users,
  Settings
} from "lucide-react";
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';
import { ConfirmDialog } from "@/components/confirm-dialog";
import type { Property, Tenant } from "@/types";

// Define interfaces
interface Rent {
  id: string;
  propertyId: string;
  tenantId?: string;
  date: string;
  amount: number;
  paymentMethod: "Cash" | "Bank Transfer" | "Stripe" | "Cheque" | "Revolut" | "Other";
  paymentStatus: "Paid" | "Partial" | "Outstanding";
  paymentReference?: string;
  paidTo?: string;
  notes?: string;
  attachments?: File[];
  createdAt: number;
}

interface Owner {
  id: string;
  name: string;
}

const STORAGE_KEY = "rents";

export default function RentsPage() {
  const [rents, setRents] = useState<Rent[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [owners, setOwners] = useState<Owner[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<"all" | "Paid" | "Partial" | "Outstanding">("all");

  // Modal states
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [isAdvancedModalOpen, setIsAdvancedModalOpen] = useState(false);
  const [editingRent, setEditingRent] = useState<Rent | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Rent | null>(null);

  // Form states
  const [quickFormData, setQuickFormData] = useState({
    propertyId: "",
    date: format(new Date(), 'yyyy-MM-dd'),
    amount: "",
    notes: ""
  });

  const [advancedFormData, setAdvancedFormData] = useState<Partial<Rent>>({
    propertyId: "",
    date: format(new Date(), 'yyyy-MM-dd'),
    amount: 0,
    paymentMethod: "Bank Transfer" as const,
    paymentStatus: "Paid" as const,
    paymentReference: "",
    paidTo: "",
    notes: "",
  });

  // Load data on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    // Load existing data from localStorage
    const storedRents = localStorage.getItem(STORAGE_KEY);
    const storedProperties = localStorage.getItem('properties');
    const storedTenants = localStorage.getItem('tenants');

    // Load properties
    if (storedProperties) {
      try {
        setProperties(JSON.parse(storedProperties));
      } catch (e) {
        console.error('Error loading properties:', e);
      }
    }

    // Load tenants
    if (storedTenants) {
      try {
        setTenants(JSON.parse(storedTenants));
      } catch (e) {
        console.error('Error loading tenants:', e);
      }
    }

    // Sample owners
    const sampleOwners: Owner[] = [
      { id: "owner-1", name: "John Smith Properties" },
      { id: "owner-2", name: "Sarah Johnson Estates" },
      { id: "owner-3", name: "Michael Brown Holdings" },
      { id: "owner-4", name: "Emma Davis Real Estate" },
    ];
    setOwners(sampleOwners);

    // Load or generate rents
    if (storedRents) {
      try {
        setRents(JSON.parse(storedRents));
      } catch (e) {
        console.error('Error loading rents:', e);
        generateDemoData();
      }
    } else {
      generateDemoData();
    }
  };

  const generateDemoData = () => {
    const demoRents: Rent[] = [
      {
        id: uuidv4(),
        propertyId: "demo-prop-1",
        tenantId: "demo-tenant-1",
        date: "2024-02-01",
        amount: 1500,
        paymentMethod: "Bank Transfer",
        paymentStatus: "Paid",
        paymentReference: "TXN-20240201-001",
        paidTo: "owner-1",
        notes: "Monthly rent payment - February",
        createdAt: Date.now(),
      },
      {
        id: uuidv4(),
        propertyId: "demo-prop-2",
        tenantId: "demo-tenant-2",
        date: "2024-02-01",
        amount: 1200,
        paymentMethod: "Stripe",
        paymentStatus: "Paid",
        paymentReference: "pi_3OxExample123",
        paidTo: "owner-2",
        notes: "Online payment via tenant portal",
        createdAt: Date.now(),
      },
      {
        id: uuidv4(),
        propertyId: "demo-prop-3",
        tenantId: "demo-tenant-3",
        date: "2024-02-01",
        amount: 1800,
        paymentMethod: "Bank Transfer",
        paymentStatus: "Partial",
        paymentReference: "TXN-20240201-002",
        paidTo: "owner-1",
        notes: "Partial payment - balance outstanding",
        createdAt: Date.now(),
      },
      {
        id: uuidv4(),
        propertyId: "demo-prop-4",
        tenantId: "demo-tenant-4",
        date: "2024-01-28",
        amount: 2200,
        paymentMethod: "Cash",
        paymentStatus: "Outstanding",
        paymentReference: "",
        paidTo: "owner-3",
        notes: "Payment overdue - tenant contacted",
        createdAt: Date.now(),
      },
      {
        id: uuidv4(),
        propertyId: "demo-prop-5",
        tenantId: "demo-tenant-5",
        date: "2024-02-02",
        amount: 950,
        paymentMethod: "Revolut",
        paymentStatus: "Paid",
        paymentReference: "REV-20240202-001",
        paidTo: "owner-4",
        notes: "Quick payment via Revolut",
        createdAt: Date.now(),
      },
    ];

    setRents(demoRents);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demoRents));
  };

  // Save rents to localStorage
  const saveRents = (updatedRents: Rent[]) => {
    setRents(updatedRents);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRents));
  };

  // Quick Add handlers
  const handleQuickAdd = () => {
    if (!quickFormData.propertyId || !quickFormData.amount) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const newRent: Rent = {
      id: uuidv4(),
      propertyId: quickFormData.propertyId,
      date: quickFormData.date,
      amount: Number(quickFormData.amount),
      paymentMethod: "Bank Transfer",
      paymentStatus: "Paid",
      notes: quickFormData.notes,
      createdAt: Date.now(),
    };

    const updatedRents = [...rents, newRent];
    saveRents(updatedRents);

    // Reset form
    setQuickFormData({
      propertyId: "",
      date: format(new Date(), 'yyyy-MM-dd'),
      amount: "",
      notes: ""
    });

    setIsQuickAddOpen(false);
    toast({
      title: "Success",
      description: "Rent payment added successfully.",
    });
  };

  // Advanced Add/Edit handlers
  const handleAdvancedSubmit = () => {
    if (!advancedFormData.propertyId || !advancedFormData.amount) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    if (editingRent) {
      // Update existing rent
      const updatedRents = rents.map(rent =>
        rent.id === editingRent.id
          ? { ...rent, ...advancedFormData } as Rent
          : rent
      );
      saveRents(updatedRents);
      toast({
        title: "Success",
        description: "Rent payment updated successfully.",
      });
    } else {
      // Add new rent
      const newRent: Rent = {
        id: uuidv4(),
        ...advancedFormData,
        createdAt: Date.now(),
      } as Rent;

      const updatedRents = [...rents, newRent];
      saveRents(updatedRents);
      toast({
        title: "Success",
        description: "Rent payment added successfully.",
      });
    }

    closeAdvancedModal();
  };

  const openAdvancedModal = (rent?: Rent) => {
    if (rent) {
      setEditingRent(rent);
      setAdvancedFormData(rent);
    } else {
      setEditingRent(null);
      setAdvancedFormData({
        propertyId: "",
        date: format(new Date(), 'yyyy-MM-dd'),
        amount: 0,
        paymentMethod: "Bank Transfer",
        paymentStatus: "Paid",
        paymentReference: "",
        paidTo: "",
        notes: "",
      });
    }
    setIsAdvancedModalOpen(true);
  };

  const closeAdvancedModal = () => {
    setIsAdvancedModalOpen(false);
    setEditingRent(null);
  };

  // Delete handler
  const handleDelete = () => {
    if (deleteConfirm) {
      const updatedRents = rents.filter(rent => rent.id !== deleteConfirm.id);
      saveRents(updatedRents);
      setDeleteConfirm(null);
      toast({
        title: "Success",
        description: "Rent payment deleted successfully.",
      });
    }
  };

  // Helper functions
  const getPropertyName = (propertyId: string) => {
    const property = properties.find(p => p.id === propertyId);
    if (property) return property.address;

    // Demo property names
    const demoProperties: Record<string, string> = {
      "demo-prop-1": "Sunset Apartments #12A",
      "demo-prop-2": "Ocean View Townhouse",
      "demo-prop-3": "City Center Studio",
      "demo-prop-4": "Garden District House",
      "demo-prop-5": "Riverside Loft #3B",
    };
    return demoProperties[propertyId] || `Property ${propertyId.slice(-4)}`;
  };

  const getTenantName = (tenantId?: string) => {
    if (!tenantId) return "N/A";
    const tenant = tenants.find(t => t.id === tenantId);
    if (tenant) return tenant.name;

    // Demo tenant names
    const demoTenants: Record<string, string> = {
      "demo-tenant-1": "Alice Johnson",
      "demo-tenant-2": "Bob Smith",
      "demo-tenant-3": "Carol Williams",
      "demo-tenant-4": "David Brown",
      "demo-tenant-5": "Emma Davis",
    };
    return demoTenants[tenantId] || `Tenant ${tenantId.slice(-4)}`;
  };

  const getOwnerName = (ownerId?: string) => {
    if (!ownerId) return "N/A";
    const owner = owners.find(o => o.id === ownerId);
    return owner ? owner.name : `Owner ${ownerId.slice(-4)}`;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Paid":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Paid</Badge>;
      case "Partial":
        return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">Partial</Badge>;
      case "Outstanding":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Outstanding</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  // Calculate summary metrics
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const currentMonthRents = rents.filter(rent => {
    if (!rent.date) return false;
    const rentDate = new Date(rent.date);
    if (isNaN(rentDate.getTime())) return false;
    return rentDate.getMonth() === currentMonth && rentDate.getFullYear() === currentYear;
  });

  const totalCollected = currentMonthRents
    .filter(rent => rent.paymentStatus === "Paid")
    .reduce((sum, rent) => sum + (rent.amount || 0), 0);

  const totalOutstanding = rents
    .filter(rent => rent.paymentStatus === "Outstanding")
    .reduce((sum, rent) => sum + (rent.amount || 0), 0);

  const averageRent = rents.length > 0
    ? Math.round(rents.reduce((sum, rent) => sum + (rent.amount || 0), 0) / rents.length)
    : 0;

  const paymentsThisMonth = currentMonthRents.length;

  // Filter rents
  const filteredRents = rents.filter(rent => {
    const propertyName = getPropertyName(rent.propertyId).toLowerCase();
    const tenantName = getTenantName(rent.tenantId).toLowerCase();
    const searchTermLower = searchTerm.toLowerCase();

    const matchesSearch =
      propertyName.includes(searchTermLower) ||
      tenantName.includes(searchTermLower) ||
      rent.paymentReference?.toLowerCase().includes(searchTermLower) ||
      (rent.amount || 0).toString().includes(searchTermLower);

    const matchesStatus = statusFilter === "all" || rent.paymentStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Sort by date (most recent first)
  const sortedRents = [...filteredRents].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold">Rents</h1>
          <p className="text-muted-foreground mt-1">
            Track and manage rent payments
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Collected This Month</CardTitle>
            <Euro className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{(totalCollected || 0).toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding Rent</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{(totalOutstanding || 0).toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Monthly Rent</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{(averageRent || 0).toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Payments This Month</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{paymentsThisMonth || 0}</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <div className="relative w-full sm:w-auto flex-1 max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by property, tenant, reference..."
            className="pl-8"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-9"
              onClick={() => setSearchTerm('')}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        <div className="flex gap-2">
          <Select value={statusFilter} onValueChange={(value: any) => setStatusFilter(value)}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Paid">Paid</SelectItem>
              <SelectItem value="Partial">Partial</SelectItem>
              <SelectItem value="Outstanding">Outstanding</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" onClick={() => setIsQuickAddOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Rent
          </Button>

          <Button onClick={() => openAdvancedModal()}>
            <Settings className="mr-2 h-4 w-4" />
            Advanced Add
          </Button>
        </div>
      </div>

      {/* Rents Table */}
      <Card>
        <CardContent className="p-0">
          {sortedRents.length === 0 ? (
            <div className="text-center py-12">
              <Euro className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No rent payments found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm || statusFilter !== "all"
                  ? "No payments match your search criteria."
                  : "Get started by adding your first rent payment."}
              </p>
              {!searchTerm && statusFilter === "all" && (
                <Button onClick={() => setIsQuickAddOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Rent
                </Button>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Property</TableHead>
                  <TableHead>Tenant Name</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount Paid</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Payment Status</TableHead>
                  <TableHead>Payment Reference</TableHead>
                  <TableHead>Paid To</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead className="w-[50px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedRents.map((rent) => (
                  <TableRow key={rent.id}>
                    <TableCell className="font-medium">{getPropertyName(rent.propertyId)}</TableCell>
                    <TableCell>{getTenantName(rent.tenantId)}</TableCell>
                    <TableCell>{rent.date && !isNaN(new Date(rent.date).getTime()) ? format(new Date(rent.date), 'MMM dd, yyyy') : '—'}</TableCell>
                    <TableCell>€{(rent.amount || 0).toLocaleString()}</TableCell>
                    <TableCell>{rent.paymentMethod}</TableCell>
                    <TableCell>{getStatusBadge(rent.paymentStatus)}</TableCell>
                    <TableCell>{rent.paymentReference || "—"}</TableCell>
                    <TableCell>{getOwnerName(rent.paidTo)}</TableCell>
                    <TableCell className="max-w-[200px] truncate">
                      {rent.notes || "—"}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => openAdvancedModal(rent)}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => setDeleteConfirm(rent)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Quick Add Modal */}
      <Dialog open={isQuickAddOpen} onOpenChange={setIsQuickAddOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Quick Add Rent</DialogTitle>
            <DialogDescription>
              Add a rent payment quickly with basic information.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="quick-property">Property *</Label>
              <Select
                value={quickFormData.propertyId}
                onValueChange={(value) => setQuickFormData(prev => ({ ...prev, propertyId: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select property" />
                </SelectTrigger>
                <SelectContent>
                  {properties.map(property => (
                    <SelectItem key={property.id} value={property.id}>
                      {property.name}
                    </SelectItem>
                  ))}
                  {/* Demo properties */}
                  <SelectItem value="demo-prop-1">Sunset Apartments #12A</SelectItem>
                  <SelectItem value="demo-prop-2">Ocean View Townhouse</SelectItem>
                  <SelectItem value="demo-prop-3">City Center Studio</SelectItem>
                  <SelectItem value="demo-prop-4">Garden District House</SelectItem>
                  <SelectItem value="demo-prop-5">Riverside Loft #3B</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="quick-date">Date *</Label>
              <Input
                id="quick-date"
                type="date"
                value={quickFormData.date}
                onChange={(e) => setQuickFormData(prev => ({ ...prev, date: e.target.value }))}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="quick-amount">Amount (€) *</Label>
              <Input
                id="quick-amount"
                type="number"
                placeholder="e.g. 1500"
                value={quickFormData.amount}
                onChange={(e) => setQuickFormData(prev => ({ ...prev, amount: e.target.value }))}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="quick-notes">Note (Optional)</Label>
              <Textarea
                id="quick-notes"
                placeholder="Add any notes about this payment..."
                value={quickFormData.notes}
                onChange={(e) => setQuickFormData(prev => ({ ...prev, notes: e.target.value }))}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsQuickAddOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleQuickAdd}>Save Payment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Advanced Add/Edit Modal */}
      <Dialog open={isAdvancedModalOpen} onOpenChange={setIsAdvancedModalOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingRent ? "Edit Rent Payment" : "Advanced Add Rent"}</DialogTitle>
            <DialogDescription>
              {editingRent ? "Update the rent payment details." : "Add a rent payment with detailed information."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="adv-property">Property *</Label>
                <Select
                  value={advancedFormData.propertyId}
                  onValueChange={(value) => setAdvancedFormData(prev => ({ ...prev, propertyId: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select property" />
                  </SelectTrigger>
                  <SelectContent>
                    {properties.map(property => (
                      <SelectItem key={property.id} value={property.id}>
                        {property.name}
                      </SelectItem>
                    ))}
                    {/* Demo properties */}
                    <SelectItem value="demo-prop-1">Sunset Apartments #12A</SelectItem>
                    <SelectItem value="demo-prop-2">Ocean View Townhouse</SelectItem>
                    <SelectItem value="demo-prop-3">City Center Studio</SelectItem>
                    <SelectItem value="demo-prop-4">Garden District House</SelectItem>
                    <SelectItem value="demo-prop-5">Riverside Loft #3B</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="adv-date">Date *</Label>
                <Input
                  id="adv-date"
                  type="date"
                  value={advancedFormData.date}
                  onChange={(e) => setAdvancedFormData(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="adv-amount">Amount (€) *</Label>
                <Input
                  id="adv-amount"
                  type="number"
                  placeholder="e.g. 1500"
                  value={advancedFormData.amount || ""}
                  onChange={(e) => setAdvancedFormData(prev => ({ ...prev, amount: Number(e.target.value) }))}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="adv-method">Payment Method</Label>
                <Select
                  value={advancedFormData.paymentMethod}
                  onValueChange={(value: any) => setAdvancedFormData(prev => ({ ...prev, paymentMethod: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cash">Cash</SelectItem>
                    <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                    <SelectItem value="Stripe">Stripe</SelectItem>
                    <SelectItem value="Cheque">Cheque</SelectItem>
                    <SelectItem value="Revolut">Revolut</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="adv-status">Payment Status</Label>
                <Select
                  value={advancedFormData.paymentStatus}
                  onValueChange={(value: any) => setAdvancedFormData(prev => ({ ...prev, paymentStatus: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Paid">Paid</SelectItem>
                    <SelectItem value="Partial">Partial</SelectItem>
                    <SelectItem value="Outstanding">Outstanding</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="adv-reference">Payment Reference</Label>
                <Input
                  id="adv-reference"
                  placeholder="e.g. TXN-20240101-001"
                  value={advancedFormData.paymentReference || ""}
                  onChange={(e) => setAdvancedFormData(prev => ({ ...prev, paymentReference: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="adv-paidto">Paid To</Label>
              <Select
                value={advancedFormData.paidTo}
                onValueChange={(value) => setAdvancedFormData(prev => ({ ...prev, paidTo: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select owner/agency" />
                </SelectTrigger>
                <SelectContent>
                  {owners.map(owner => (
                    <SelectItem key={owner.id} value={owner.id}>
                      {owner.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="adv-notes">Notes</Label>
              <Textarea
                id="adv-notes"
                placeholder="Add any notes about this payment..."
                value={advancedFormData.notes || ""}
                onChange={(e) => setAdvancedFormData(prev => ({ ...prev, notes: e.target.value }))}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="adv-attachments">Attachments (Optional)</Label>
              <Input
                id="adv-attachments"
                type="file"
                multiple
                accept="image/*,.pdf"
                onChange={(e) => {
                  const files = e.target.files ? Array.from(e.target.files) : [];
                  setAdvancedFormData(prev => ({ ...prev, attachments: files }));
                }}
              />
              <p className="text-xs text-muted-foreground">Upload images or PDF documents</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={closeAdvancedModal}>
              Cancel
            </Button>
            <Button onClick={handleAdvancedSubmit}>
              {editingRent ? "Update Payment" : "Save Payment"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteConfirm}
        title="Delete Rent Payment"
        description="Are you sure you want to delete this rent payment? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteConfirm(null)}
      />
    </>
  );
}
