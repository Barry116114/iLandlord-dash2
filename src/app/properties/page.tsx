"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Plus,
  Home as HomeIcon,
  LayoutGrid,
  List,
  Search,
  X,
} from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { PropertyGrid } from "@/components/property-grid";
import { PropertyTable } from "@/components/property-table";
import { PropertyForm } from "@/components/property-form";
import { Input } from "@/components/ui/input";
import PropertyDetailsModal from "@/components/PropertyDetailsModal";

// ... existing code ... <Property interface and other types>

export default function PropertiesPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [properties, setProperties] = useState<Property[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(
    null
  );
  const [isClient, setIsClient] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Client-side only mounting
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Load properties from localStorage (client-side only)
  useEffect(() => {
    if (!isClient) return;

    try {
      const storedProperties = localStorage.getItem("properties");
      if (storedProperties) {
        setProperties(JSON.parse(storedProperties));
      }
    } catch (error) {
      console.error("Error loading properties from localStorage:", error);
    }
  }, [isClient]);

  // Save properties to localStorage when they change (client-side only)
  useEffect(() => {
    if (!isClient) return;

    try {
      localStorage.setItem("properties", JSON.stringify(properties));
    } catch (error) {
      console.error("Error saving properties to localStorage:", error);
    }
  }, [properties, isClient]);

  const filteredProperties = properties.filter((property) =>
    `${property.address} ${property.owner} ${property.mprn} ${
      property.notes ?? ""
    }`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const selectedProperty = selectedPropertyId
    ? properties.find((p) => p.id === selectedPropertyId)
    : null;

  const suggestions = properties
    .map((p) => `${p.address} ${p.owner}`.trim())
    .filter((val, idx, self) => self.indexOf(val) === idx)
    .filter((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
    .slice(0, 6);

  const handleAddProperty = (propertyData: Omit<Property, "id" | "createdAt">) => {
    const newProperty: Property = {
      ...propertyData,
      id: uuidv4(),
      createdAt: Date.now(),
      progress: 0,
    };
    setProperties([...properties, newProperty]);
    setIsAddModalOpen(false);
  };

  const handleEditProperty = (propertyData: Omit<Property, "id" | "createdAt">) => {
    setProperties(
      properties.map((property) =>
        property.id === selectedPropertyId
          ? { ...property, ...propertyData }
          : property
      )
    );
    setIsEditModalOpen(false);
    setSelectedPropertyId(null);
  };

  const handleDeleteProperty = () => {
    setProperties(
      properties.filter((property) => property.id !== selectedPropertyId)
    );
    setIsDeleteDialogOpen(false);
    setSelectedPropertyId(null);
  };

  const openEditModal = (id: string) => {
    setSelectedPropertyId(id);
    setIsEditModalOpen(true);
  };

  const openDeleteDialog = (id: string) => {
    setSelectedPropertyId(id);
    setIsDeleteDialogOpen(true);
  };

  const handleSeeMore = (id: string) => {
    setSelectedPropertyId(id);
    setIsDetailsModalOpen(true);
  };

  // Don't render until client-side hydration is complete
  if (!isClient) {
    return (
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Properties</h1>
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Properties</h1>
        <Button onClick={() => setIsAddModalOpen(true)} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Property
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 relative">
        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by address, owner..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          />
          {searchQuery && (
            <button
              className="absolute right-2.5 top-2.5"
              onClick={() => setSearchQuery("")}
            >
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
          {showSuggestions && suggestions.length > 0 && (
            <ul className="absolute z-10 bg-white border border-gray-200 rounded shadow mt-1 w-full max-h-48 overflow-auto text-sm">
              {suggestions.map((s, i) => (
                <li
                  key={i}
                  className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                  onClick={() => {
                    setSearchQuery(s);
                    setShowSuggestions(false);
                  }}
                >
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* View toggle */}
        <div className="flex space-x-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("grid")}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "table" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("table")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mb-8">
        {filteredProperties.length === 0 ? (
          <Card className="border border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <div className="rounded-full bg-zinc-100 p-3 mb-4">
                <HomeIcon className="h-6 w-6 text-zinc-400" />
              </div>
              <h3 className="text-lg font-medium mb-1">No properties yet</h3>
              <p className="text-muted-foreground text-center max-w-md mb-4">
                {searchQuery
                  ? "No properties match your search criteria. Try a different search term."
                  : "Get started by adding your first property. Properties you add will appear here."}
              </p>
              {!searchQuery && (
                <Button onClick={() => setIsAddModalOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Property
                </Button>
              )}
            </CardContent>
          </Card>
        ) : viewMode === "grid" ? (
          <PropertyGrid
            properties={filteredProperties}
            onEdit={openEditModal}
            onDelete={openDeleteDialog}
            onSeeMore={handleSeeMore}
          />
        ) : (
          <PropertyTable
            properties={filteredProperties}
            onEdit={openEditModal}
            onDelete={openDeleteDialog}
          />
        )}
      </div>

      {isAddModalOpen && (
        <PropertyForm
          title="Add New Property"
          onCancel={() => setIsAddModalOpen(false)}
          onSubmit={handleAddProperty}
        />
      )}

      {isEditModalOpen && selectedProperty && (
        <PropertyForm
          title="Edit Property"
          property={selectedProperty}
          onCancel={() => {
            setIsEditModalOpen(false);
            setSelectedPropertyId(null);
          }}
          onSubmit={handleEditProperty}
        />
      )}

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        title="Delete Property"
        description="Are you sure you want to delete this property? This action cannot be undone."
        onConfirm={handleDeleteProperty}
        onCancel={() => {
          setIsDeleteDialogOpen(false);
          setSelectedPropertyId(null);
        }}
      />

      {isDetailsModalOpen && selectedProperty && (
        <PropertyDetailsModal
          property={selectedProperty}
          onClose={() => {
            setIsDetailsModalOpen(false);
            setSelectedPropertyId(null);
          }}
        />
      )}
    </>
  );
}
