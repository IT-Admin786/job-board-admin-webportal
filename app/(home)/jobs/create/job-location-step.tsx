"use client";

import { FieldLegend } from "@/components/ui/field";

export function JobLocationStep() {
  return (
    <>
      <FieldLegend>
        Job Location
        <p className="text-muted-foreground text-sm">
          Where is the job located?
        </p>
      </FieldLegend>
    </>
  );
}
