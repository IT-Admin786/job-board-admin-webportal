"use client";

import { useTable } from "@/hooks/use-table";
import { ColumnDef } from "@tanstack/react-table";

import { CommonTable } from "@/components/common/common-table";

import { City, CityData } from "@/lib/schemas/master-management";

const columns: ColumnDef<City>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "code",
    header: "Code",
  },
  {
    accessorKey: "stateId",
    header: "State ID",
  },
];

interface CityListTableProps {
  citiesData: CityData;
}

export function CityListTable({ citiesData }: CityListTableProps) {
  const table = useTable<City>(citiesData, columns);
  return (
    <div className="overflow-hidden rounded-md border mx-2">
      <CommonTable<City> table={table} />
    </div>
  );
}
