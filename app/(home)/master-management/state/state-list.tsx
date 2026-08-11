"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";

import { CommonTable, TableHeader } from "@/components/common";
import { StateModal } from "@/app/(home)/master-management/state/state-modal";

import { State, StatesData } from "@/lib/schemas/master-management";
import { useQueryParams } from "@/hooks/use-search-params";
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

export function StateList({ statesData }: StateListTableProps) {
  const { setParams } = useQueryParams();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleClose = () => setIsOpen(false);

  const table = useTable<State>(statesData, columns);
  return (
    <div>
      <TableHeader
        subtitle="Manage States here"
        addLabel="Add State"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      />
      <CommonTable<State> table={table} />
      <StateModal isOpen={isOpen} onClose={handleClose} />
    </div>
  );
}
