"use client";

import { FieldLegend } from "@/components/ui/field";

export function JobDescriptionStep() {
  return (
    <>
      <FieldLegend>
        Job Description
        <p className="text-muted-foreground text-sm">
          Describe the responsibilities, benefits, requirements,etc.
        </p>
      </FieldLegend>
    </>
  );
}
