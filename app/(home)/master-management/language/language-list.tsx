"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";

import { CommonTable, TableHeader } from "@/components/common";

import { LanguageFormValues } from "@/lib/schemas/master-management/language/language-schema";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";
import LanguageModal from "./language-modal";

const columns: ColumnDef<LanguageFormValues>[] = [
  {
    accessorKey: "name",
    header: "Language Name",
  },
];

interface LanguageListProps {
  languagesData: LanguageFormValues[];
}

export function LanguageList({ languagesData }: LanguageListProps) {
  const { setParams } = useQueryParams();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleClose = () => setIsOpen(false);

  const table = useTable<LanguageFormValues>(languagesData, columns);

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage supported languages"
        addLabel="Add Language"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      />

      <CommonTable<LanguageFormValues> table={table} />

      <LanguageModal isOpen={isOpen} onClose={handleClose} />
    </div>
  );
}
