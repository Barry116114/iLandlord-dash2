"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, User, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { OwnerQuickAddForm } from "@/components/owner-quick-add-form";
import { DashboardLayout } from "@/components/dashboard-layout";

export interface Owner {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  createdAt: number;
  address?: string;
  pps?: string;
  contact?: string;
  cro?: string;
  idDoc?: string;
  proof?: string;
  rentIban?: string;
  clientIban?: string;
  loeStart?: string;
  loeEnd?: string;
  percentFee?: string;
  fixedFee?: string;
  lettingFee?: string;
  subletFee?: string;
  rtbFee?: string;
  hourlyRate?: string;
  rentIncreaseFee?: string;
  adFee?: string;
  specialOffer?: string;
  notes?: string;
}

export default function OwnersPage() {
  const router = useRouter();
  const [owners, setOwners] = useState<Owner[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("owners");
    if (stored) {
      try {
        setOwners(JSON.parse(stored));
      } catch (err) {
        console.error("Failed to parse owners from localStorage", err);
      }
    }
  }, []);

  const handleAddOwner = (newOwner: Owner) => {
    const updated = [...owners, newOwner];
    setOwners(updated);
    localStorage.setItem("owners", JSON.stringify(updated));
    setIsAddModalOpen(false);
  };

  const handleDelete = (id: string) => {
    const updated = owners.filter((o) => o.id !== id);
    setOwners(updated);
    localStorage.setItem("owners", JSON.stringify(updated));
  };

  const filteredOwners = owners.filter((o) =>
    `${o.name} ${o.email} ${o.phone}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Owners</h1>
        <Button onClick={() => setIsAddModalOpen(true)} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Owner
        </Button>
      </div>

      <div className="mb-4">
        <Input
          placeholder="Search owners..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {filteredOwners.length === 0 ? (
        <Card className="border border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="rounded-full bg-zinc-100 p-3 mb-4">
              <User className="h-6 w-6 text-zinc-400" />
            </div>
            <h3 className="text-lg font-medium mb-1">No owners yet</h3>
            <p className="text-muted-foreground text-center max-w-md mb-4">
              Start by adding your first owner.
            </p>
            <Button onClick={() => setIsAddModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Owner
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="border rounded-md overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-zinc-100 text-left">
              <tr className="text-muted-foreground">
                <th className="p-3 font-medium">Name</th>
                <th className="p-3 font-medium">Email</th>
                <th className="p-3 font-medium">Phone</th>
                <th className="p-3 font-medium">Progress</th>
                <th className="p-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOwners.map((owner) => {
                const fieldsToCheck = [
                  owner.name, owner.email, owner.phone, owner.address, owner.pps, owner.contact,
                  owner.cro, owner.idDoc, owner.proof, owner.rentIban, owner.clientIban,
                  owner.loeStart, owner.loeEnd, owner.percentFee, owner.fixedFee,
                  owner.lettingFee, owner.subletFee, owner.rtbFee, owner.hourlyRate,
                  owner.rentIncreaseFee, owner.adFee, owner.specialOffer, owner.notes
                ];
                const filled = fieldsToCheck.filter(f => f && f.toString().trim() !== "").length;
                const progress = Math.round((filled / 20) * 100);

                return (
                  <tr key={owner.id} className="border-t">
                    <td className="p-3 font-medium">{owner.name}</td>
                    <td className="p-3">{owner.email}</td>
                    <td className="p-3">{owner.phone}</td>
                    <td className="p-3 w-40">
                      <div className="text-xs text-muted-foreground mb-1">{progress}%</div>
                      <div className="w-full bg-zinc-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </td>
                    <td className="p-3 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => router.push(`/owners/manage/${owner.id}`)}
                          >
                            <Pencil className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDelete(owner.id)}
                            className="text-red-600 focus:text-red-600"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {isAddModalOpen && (
        <OwnerQuickAddForm
          onCancel={() => setIsAddModalOpen(false)}
          onSubmit={handleAddOwner}
        />
      )}
    </DashboardLayout>
  );
}
