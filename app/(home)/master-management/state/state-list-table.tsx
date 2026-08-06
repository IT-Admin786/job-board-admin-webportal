"use client";

import { ColumnDef } from "@tanstack/react-table";

import { CommonTable } from "@/components/common";

import { State, StatesData } from "@/lib/schemas/master-management";
import { useTable } from "@/hooks/use-table";

const columns: ColumnDef<State>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "code",
    header: "Code",
  },
  {
    accessorKey: "countryId",
    header: "Country ID",
  },
];

interface StateListTableProps {
  statesData: StatesData;
}

export function StateListTable({ statesData }: StateListTableProps) {
  const table = useTable<State>(statesData, columns);

  return <CommonTable<State> table={table} />;
}
