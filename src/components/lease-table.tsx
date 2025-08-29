import type { Lease, Property, Tenant } from "@/types";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Pencil,
  Trash2,
  MoreHorizontal,
  Home,
  User,
  Calendar,
  Euro,
  FileText,
  Minus
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { format } from 'date-fns';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface LeaseTableProps {
  leases: Lease[];
  properties: Property[];
  tenants: Tenant[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function LeaseTable({ leases, properties, tenants, onEdit, onDelete }: LeaseTableProps) {
  const formatDate = (dateString?: string) => {
    if (!dateString) return "-";
    try {
      return format(new Date(dateString), 'MMM d, yyyy');
    } catch (error) {
      return dateString;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(amount);
  };

  const getProperty = (propertyId: string) => {
    return properties.find(p => p.id === propertyId) || { name: 'Unknown Property', id: propertyId };
  };

  const getTenant = (tenantId: string) => {
    return tenants.find(t => t.id === tenantId) || { name: 'Unknown Tenant', id: tenantId };
  };

  return (
    <div className="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Property</TableHead>
            <TableHead>Tenant</TableHead>
            <TableHead>Start Date</TableHead>
            <TableHead className="hidden md:table-cell">End Date</TableHead>
            <TableHead className="text-right">Monthly Rent</TableHead>
            <TableHead className="hidden lg:table-cell">Notes</TableHead>
            <TableHead className="w-[80px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leases.map((lease) => (
            <TableRow key={lease.id}>
              <TableCell>
                <div className="flex items-center">
                  <Home className="h-4 w-4 mr-2 text-primary" />
                  <span className="font-medium">{getProperty(lease.propertyId).name}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-2 text-primary" />
                  <span>{getTenant(lease.tenantId).name}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span>{formatDate(lease.startDate)}</span>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {lease.endDate ? (
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>{formatDate(lease.endDate)}</span>
                  </div>
                ) : (
                  <span className="text-muted-foreground">Ongoing</span>
                )}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                <div className="flex items-center justify-end">
                  <Euro className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="font-medium">{formatCurrency(lease.monthlyRent)}</span>
                </div>
              </TableCell>
              <TableCell className="hidden lg:table-cell max-w-[200px]">
                {lease.notes ? (
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="flex items-center">
                          <FileText className="h-4 w-4 mr-2 text-muted-foreground" />
                          <span className="truncate">{lease.notes}</span>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">{lease.notes}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                ) : (
                  <Minus className="h-4 w-4 text-muted-foreground" />
                )}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <a href={`/leases/${lease.id}/edit`} className="flex items-center">
                        <Pencil className="h-4 w-4 mr-2" />
                        Edit
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => onDelete(lease.id)}
                      className="text-red-600 focus:text-red-600"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
