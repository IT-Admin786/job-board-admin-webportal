"use client";

import { FieldLegend } from "@/components/ui/field";

export function JobCompensationStep() {
  return (
    <>
      <FieldLegend>
        Job Compensation
        <p className="text-muted-foreground text-sm">
          What is the compensation for the job?
        </p>
      </FieldLegend>
    </>
  );
}
