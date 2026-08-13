"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";

import { TableHeader } from "@/components/common";
import { CommonTable } from "@/components/common/common-table";
import ConfigModal from "@/app/(home)/system-config/config-modal";

import { INPUT_TYPE_LABELS, InputType } from "@/lib/constants";
import { Config } from "@/lib/schemas/config-schema/config-schema";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

const columns: ColumnDef<Config>[] = [
  {
    accessorKey: "configKey",
    header: "Config Key",
  },
  {
    accessorKey: "configValue",
    header: "Config Value",
  },
  {
    accessorKey: "inputType",
    header: "Input Type",
    cell: ({ row }) => {
      const inputType = row.original.inputType;
      return INPUT_TYPE_LABELS[inputType as InputType] ?? inputType;
    },
  },
];

type ConfigListTableProps = {
  configData: Config[];
};

export function ConfigList({ configData }: ConfigListTableProps) {
  const { setParams } = useQueryParams();
  const [isOpen, setIsOpen] = useState(false);
  const handleClose = () => setIsOpen(false);
  const table = useTable<Config>(configData, columns);

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add System config"
        subtitle="Manage System configs"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      />
      <CommonTable<Config> table={table} />
      <ConfigModal isOpen={isOpen} onClose={handleClose} />
    </div>
  );
}
