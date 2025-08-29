"use client";

import { useRouter } from "next/navigation";
import type { Tenant } from "@/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Pencil,
  Trash2,
  MoreHorizontal,
  Mail,
  Phone,
  Home,
  Calendar,
  Minus,
  Eye
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { format } from "date-fns";
import { Progress } from "@/components/ui/progress";

interface TenantTableProps {
  tenants: Tenant[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onPreview: (id: string) => void;
}

// Define the 15 fields to track progress
const FIELDS_TO_TRACK: (keyof Tenant)[] = [
  "leaseId", "name", "email", "phone",
  "pps", "contact", "cro", "carReg", "moveReason", "nextOfKin",
  "idFile", "landlordRef", "workRef", "ppsProof", "addressProof",
];

export function TenantTable({
  tenants,
  onEdit,
  onDelete,
  onPreview,
}: TenantTableProps) {
  const router = useRouter();

  const formatDate = (dateString?: string) => {
    if (!dateString) return "-";
    try {
      return format(new Date(dateString), "MMM d, yyyy");
    } catch (error) {
      return dateString;
    }
  };

  const calculateProgress = (tenant: Tenant) => {
    const filled = FIELDS_TO_TRACK.filter((key) => {
      const value = tenant[key];
      return value !== undefined && value !== null && value !== "" && value !== false;
    }).length;
    return Math.round((filled / FIELDS_TO_TRACK.length) * 100);
  };

  return (
    <div className="border rounded-md overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Full Name</TableHead>
            <TableHead className="hidden md:table-cell">Email</TableHead>
            <TableHead className="hidden md:table-cell">Phone</TableHead>
            <TableHead>Unit</TableHead>
            <TableHead className="hidden lg:table-cell">Move-in Date</TableHead>
            <TableHead className="hidden xl:table-cell">Progress</TableHead>
            <TableHead className="w-[80px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tenants.map((tenant) => {
            const progress = calculateProgress(tenant);

            return (
              <TableRow key={tenant.id}>
                <TableCell className="font-medium">{tenant.name}</TableCell>
                <TableCell className="hidden md:table-cell">
                  {tenant.email ? (
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span>{tenant.email}</span>
                    </div>
                  ) : (
                    <Minus className="h-4 w-4 text-muted-foreground" />
                  )}
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {tenant.phone ? (
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span>{tenant.phone}</span>
                    </div>
                  ) : (
                    <Minus className="h-4 w-4 text-muted-foreground" />
                  )}
                </TableCell>
                <TableCell>
                  {tenant.unitNumber ? (
                    <div className="flex items-center">
                      <Home className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span>{tenant.unitNumber}</span>
                    </div>
                  ) : (
                    <Minus className="h-4 w-4 text-muted-foreground" />
                  )}
                </TableCell>
                <TableCell className="hidden lg:table-cell">
                  {tenant.moveInDate ? (
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span>{formatDate(tenant.moveInDate)}</span>
                    </div>
                  ) : (
                    <Minus className="h-4 w-4 text-muted-foreground" />
                  )}
                </TableCell>
                <TableCell className="hidden xl:table-cell">
                  <div className="flex items-center gap-2">
                    <Progress value={progress} className="flex-1" />
                    <span className="text-xs text-muted-foreground w-10 text-right">{progress}%</span>
                  </div>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onPreview(tenant.id)}>
                        <Eye className="h-4 w-4 mr-2" />
                        See More
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onEdit(tenant.id)}>
                        <Pencil className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => onDelete(tenant.id)}
                        className="text-red-600 focus:text-red-600"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
