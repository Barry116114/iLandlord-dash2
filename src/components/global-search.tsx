"use client";

import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";

interface GlobalSearchProps {
  onSearch: (query: string) => void;
}

export function GlobalSearch({ onSearch }: GlobalSearchProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(query);
    }, 300); // debounce

    return () => clearTimeout(timeout);
  }, [query, onSearch]);

  return (
    <div className="mb-4">
      <Input
        type="text"
        placeholder="Search by address, owner, lease, MPRN, notes..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
}
