"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, User, MoreHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { OwnerQuickAddForm } from "@/components/owner-quick-add-form";
import { useRouter } from "next/navigation";

export interface Owner {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  createdAt: number;
}

export default function OwnersPage() {
  const [owners, setOwners] = useState<Owner[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const storedOwners = localStorage.getItem("owners");
    if (storedOwners) setOwners(JSON.parse(storedOwners));
  }, []);

  useEffect(() => {
    localStorage.setItem("owners", JSON.stringify(owners));
  }, [owners]);

  const handleAddOwner = (newOwner: Owner) => {
    setOwners((prev) => [...prev, newOwner]);
    setIsAddModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setOwners((prev) => prev.filter((o) => o.id !== id));
  };

  const filteredOwners = owners.filter((owner) =>
    `${owner.name} ${owner.email} ${owner.phone}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <>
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
        <div className="overflow-x-auto border rounded-lg">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-2 font-semibold">Name</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Phone</th>
                <th className="px-4 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOwners.map((owner) => (
                <tr key={owner.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{owner.name}</td>
                  <td className="px-4 py-3">{owner.email || "-"}</td>
                  <td className="px-4 py-3">{owner.phone || "-"}</td>
                  <td className="px-4 py-3 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => router.push(`/owners/manage/${owner.id}`)}>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(owner.id)} className="text-red-500">
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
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
    </>
  );
}