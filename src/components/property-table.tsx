import type { Property } from "@/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, MoreHorizontal, Minus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";

interface PropertyTableProps {
  properties: Property[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function PropertyTable({ properties, onEdit, onDelete }: PropertyTableProps) {
  const router = useRouter();

  return (
    <div className="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Address</TableHead>
            <TableHead>Owner</TableHead> {/* NEW COLUMN */}
            <TableHead className="hidden md:table-cell">Bedrooms</TableHead>
            <TableHead className="hidden md:table-cell">Bathrooms</TableHead>
            <TableHead className="hidden lg:table-cell">Floors</TableHead>
            <TableHead className="hidden lg:table-cell">MPRN</TableHead>
            <TableHead className="hidden md:table-cell">Progress</TableHead>
            <TableHead className="w-[80px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {properties.map((property) => (
            <TableRow key={property.id}>
              <TableCell>{property.address}</TableCell>
              <TableCell>{property.owner || <Minus className="h-4 w-4 text-muted-foreground" />}</TableCell> {/* NEW CELL */}
              <TableCell className="hidden md:table-cell">
                {property.bedrooms !== undefined ? property.bedrooms : <Minus className="h-4 w-4 text-muted-foreground" />}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {property.bathrooms !== undefined ? property.bathrooms : <Minus className="h-4 w-4 text-muted-foreground" />}
              </TableCell>
              <TableCell className="hidden lg:table-cell">
                {property.floors !== undefined ? property.floors : <Minus className="h-4 w-4 text-muted-foreground" />}
              </TableCell>
              <TableCell className="hidden lg:table-cell">
                {property.mprn ? property.mprn : <Minus className="h-4 w-4 text-muted-foreground" />}
              </TableCell>
              <TableCell className="hidden md:table-cell w-[140px]">
                <div className="flex items-center gap-2">
                  <div className="w-full bg-gray-200 rounded h-2 overflow-hidden">
                    <div
                      className="bg-blue-500 h-full"
                      style={{ width: `${property.progress ?? 0}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600">
                    {property.progress ?? 0}%
                  </span>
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
                    <DropdownMenuItem onClick={() => router.push(`/properties/advanced/${property.id}`)}>
                      <Pencil className="h-4 w-4 mr-2" />
                      Manage
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => onDelete(property.id)}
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
