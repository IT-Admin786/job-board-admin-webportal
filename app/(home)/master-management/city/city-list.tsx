"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";

import { CommonTable, TableHeader } from "@/components/common";
import { CitiesModal } from "@/app/(home)/master-management/city/city-modal";

import { City, CityData } from "@/lib/schemas/master-management";
import { useQueryParams } from "@/hooks/use-search-params";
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

interface CityListProps {
  citiesData: CityData;
}

export function CityList({ citiesData }: CityListProps) {
  const { setParams } = useQueryParams();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleClose = () => setIsOpen(false);

  const table = useTable<City>(citiesData, columns);

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage cities here"
        addLabel="Add City"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      />

      <CommonTable<City> table={table} />

      <CitiesModal isOpen={isOpen} onClose={handleClose} />
    </div>
  );
}
