// Property type
export interface Property {
  id: string;
  owner: string;         // NEW: owner dropdown value
  address: string;       // Already exists
  type?: string;         // NEW: property type (optional)
  bedrooms?: number;     // Made optional for flexibility
  bathrooms?: number;
  floors?: number;
  area?: number;         // NEW: sqm area (optional)
  mprn?: string;
  createdAt: number;
  created_at?: string; // For backward compatibility
}

// Tenant type
export interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  unitNumber: string;
  moveInDate: string;
  createdAt: number;
  created_at?: string; // For backward compatibility
}

// Lease type
export interface Lease {
  id: string;
  propertyId: string;
  tenantId: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  notes: string;
  createdAt: number;
  created_at?: string; // For backward compatibility
}

