"use client";

import { Label as LabelPrimitive } from "radix-ui";
import * as React from "react";

import { LabelProps } from "@/lib/types/common";
import { cn } from "@/lib/utils/index";

function Label({ className, children, required, ...props }: LabelProps) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
      {required && <span className="text-red-500"> *</span>}
    </LabelPrimitive.Root>
  );
}

export { Label };
