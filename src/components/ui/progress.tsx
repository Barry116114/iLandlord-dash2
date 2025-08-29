import * as React from "react";
import { cn } from "@/lib/utils";

export function Progress({ value, max = 100, className }: { value: number; max?: number; className?: string }) {
  return (
    <div className={cn("relative w-full h-3 bg-gray-200 rounded", className)}>
      <div
        className="absolute top-0 left-0 h-3 bg-blue-600 rounded"
        style={{ width: `${(value / max) * 100}%` }}
      />
    </div>
  );
}
