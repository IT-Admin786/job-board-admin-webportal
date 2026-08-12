"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";

import { TableHeader } from "@/components/common";
import { CommonTable } from "@/components/common/common-table";
import ConfigModal from "@/app/(home)/system-config/config-modal";

import { SystemConfigInput } from "@/lib/schemas/config-schema/config-schema";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

const columns: ColumnDef<SystemConfigInput>[] = [
  {
    accessorKey: "configKey",
    header: "Config Key",
  },
  {
    accessorKey: "configValue",
    header: "Config Value",
  },
];

type ConfigListTableProps = {
  configData: SystemConfigInput[];
};

export function ConfigList({ configData }: ConfigListTableProps) {
  const { setParams } = useQueryParams();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleClose = () => setIsOpen(false);
  const table = useTable<SystemConfigInput>(configData, columns);

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add System config"
        subtitle="Manage System configs"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      />
      <CommonTable<SystemConfigInput> table={table} />
      <ConfigModal isOpen={isOpen} onClose={handleClose} />
    </div>
  );
}
