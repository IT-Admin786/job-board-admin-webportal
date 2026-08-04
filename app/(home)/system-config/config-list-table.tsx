"use client";

import { useTable } from "@/hooks/use-table";
import { ColumnDef } from "@tanstack/react-table";

import { CommonTable } from "@/components/common/common-table";

import { SystemConfigInput } from "@/lib/schemas/config-schema/config-schema";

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

export function ConfigListTable({ configData }: ConfigListTableProps) {
  const table = useTable<SystemConfigInput>(configData, columns);

  return (
    <div className="overflow-hidden rounded-md border">
      <CommonTable<SystemConfigInput> table={table} />
    </div>
  );
}
