"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

interface LabelProps extends React.ComponentProps<"label"> {
  required?: boolean;
}

function Label({ className, required, children, ...props }: LabelProps) {
  return (
    <label className={cn("text-sm font-medium", className)} {...props}>
      {children}
      {required && <span className="text-red-500"> *</span>}
    </label>
  );
}
export { Label };
