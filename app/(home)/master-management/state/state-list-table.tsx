"use client";

import { useTable } from "@/hooks/use-table";
import { ColumnDef } from "@tanstack/react-table";

import { CommonTable } from "@/components/common";

import { State, StatesData } from "@/lib/schemas/master-management";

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

  return (
    <div className="overflow-hidden rounded-md border mx-2">
      <CommonTable<State> table={table} />
    </div>
  );
}
