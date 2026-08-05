"use client";

import { useTable } from "@/hooks/use-table";
import { ColumnDef } from "@tanstack/react-table";

import { CommonTable } from "@/components/common";

import { LanguageFormValues } from "@/lib/schemas/master-management/language/language-schema";

const columns: ColumnDef<LanguageFormValues>[] = [
  {
    accessorKey: "name",
    header: "Language Name",
  },
];

type LanguageListTableProps = {
  languagesData: LanguageFormValues[];
};

export function LanguageListTable({ languagesData }: LanguageListTableProps) {
  const table = useTable<LanguageFormValues>(languagesData, columns);
  return (
    <div className="overflow-hidden rounded-md border">
      <CommonTable table={table} />
    </div>
  );
}
