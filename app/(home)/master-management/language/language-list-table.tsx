"use client";

import { ColumnDef } from "@tanstack/react-table";

import { CommonTable } from "@/components/common";

import { LanguageFormValues } from "@/lib/schemas/master-management/language/language-schema";
import { useTable } from "@/hooks/use-table";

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

  return <CommonTable<LanguageFormValues> table={table} />;
}
