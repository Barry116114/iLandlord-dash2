import * as React from "react";

export function Separator({ className }: { className?: string }) {
  return (
    <div className={`border-t border-zinc-200 my-6 ${className ?? ""}`} />
  );
}
