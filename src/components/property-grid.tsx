import type { Property } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import {
  Home,
  Bed,
  Bath,
  Castle,
  Zap,
  MapPin,
  MoreHorizontal,
  Trash2,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

interface PropertyGridProps {
  properties: Property[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onSeeMore: (id: string) => void; // ✅ NEW
}

export function PropertyGrid({
  properties,
  onEdit,
  onDelete,
  onSeeMore,
}: PropertyGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {properties.map((property) => {
        const progress = property.progress ?? 0;

        return (
          <Card key={property.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-0">
              <div className="bg-gray-100 p-4 border-b">
                <div className="flex justify-between items-start">
                  <div className="flex items-center">
                    <div className="bg-primary/10 rounded-full p-2 mr-3">
                      <Home className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-medium truncate" title={property.name}>
                      {property.name}
                    </h3>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="-m-2">
                        <MoreHorizontal className="h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {/* ✅ NEW - See More */}
                      <DropdownMenuItem
                        onClick={() => onSeeMore(property.id)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        See More
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <Link href={`/properties/advanced/${property.id}`} passHref>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                      </Link>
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
                </div>

                {/* Address + Owner */}
                <div className="mt-3 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="truncate" title={property.address}>
                      {property.address}
                    </span>
                  </div>
                  {property.owner && (
                    <div className="ml-5 text-xs truncate text-muted-foreground">
                      Owner: {property.owner}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 pb-2">
                <div className="grid grid-cols-2 gap-4">
                  {property.bedrooms !== undefined && (
                    <div className="flex items-center">
                      <Bed className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="text-sm">
                        {property.bedrooms} Bedrooms
                      </span>
                    </div>
                  )}
                  {property.bathrooms !== undefined && (
                    <div className="flex items-center">
                      <Bath className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="text-sm">
                        {property.bathrooms} Bathrooms
                      </span>
                    </div>
                  )}
                  {property.floors !== undefined && (
                    <div className="flex items-center">
                      <Castle className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="text-sm">
                        {property.floors}{" "}
                        {property.floors === 1 ? "Floor" : "Floors"}
                      </span>
                    </div>
                  )}
                  {property.mprn && (
                    <div className="flex items-center">
                      <Zap className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="text-sm truncate" title={property.mprn}>
                        MPRN: {property.mprn}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="p-4 pt-2">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-muted-foreground">
                    Setup Progress
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    {progress}%
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full">
                  <div
                    className="h-2 bg-blue-500 rounded-full"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
