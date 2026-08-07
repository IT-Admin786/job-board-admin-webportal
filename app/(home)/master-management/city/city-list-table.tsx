"use client";

import { ColumnDef } from "@tanstack/react-table";

import { CommonTable } from "@/components/common/common-table";

import { City, CityData } from "@/lib/schemas/master-management";
import { useTable } from "@/hooks/use-table";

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

  return <CommonTable<City> table={table} />;
}
