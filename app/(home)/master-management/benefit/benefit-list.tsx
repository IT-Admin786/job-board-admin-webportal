"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";

import { CommonTable, TableHeader } from "@/components/common";
import BenefitModal from "@/app/(home)/master-management/benefit/benefit-modal";

import { BenefitFormValues } from "@/lib/schemas/master-management/benefit/benefit-schema";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

const columns: ColumnDef<BenefitFormValues>[] = [
  {
    accessorKey: "name",
    header: "Benefit Name",
  },
];

interface BenefitListProps {
  benefitsData: BenefitFormValues[];
}

export function BenefitList({ benefitsData }: BenefitListProps) {
  const { setParams } = useQueryParams();
  const [isOpen, setIsOpen] = useState(false);
  const handleClose = () => setIsOpen(false);

  const table = useTable<BenefitFormValues>(benefitsData, columns);

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage benefits"
        addLabel="Add Benefit"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      />

      <CommonTable<BenefitFormValues> table={table} />

      <BenefitModal isOpen={isOpen} onClose={handleClose} />
    </div>
  );
}
