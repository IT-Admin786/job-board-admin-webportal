"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";

import {
  CommonPagination,
  CommonTable,
  TableHeader,
} from "@/components/common";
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
  response: ApiPaginationResponse<BenefitFormValues[]>;
}

export function BenefitList({ response }: BenefitListProps) {
  const { searchParams, setParams } = useQueryParams();
  const [isOpen, setIsOpen] = useState(false);
  const handleClose = () => setIsOpen(false);

  const total = response.total;
  const page = searchParams.get("page");
  const limit = searchParams.get("limit");

  const table = useTable<BenefitFormValues>(response.data || [], columns);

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

      <CommonPagination total={total} page={page} limit={limit} />
    </div>
  );
}
