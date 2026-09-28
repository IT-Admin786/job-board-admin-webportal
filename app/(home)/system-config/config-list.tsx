"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  ActionMenu,
  CommonPagination,
  CommonTable,
  ConfirmModal,
  StatusFilter,
  TableHeader,
} from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { ConfigModal } from "@/app/(home)/system-config/config-modal";

import { deleteSystemConfig } from "@/lib/api/system-config/system-config-client";
import { Config } from "@/lib/schemas/config-schema/config-schema";
import { ActionOption } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getConfigColumns(
  onEdit: (config: Config) => void,
  onDelete: (config: Config) => void,
): ColumnDef<Config>[] {
  return [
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
    },
    {
      accessorKey: "isSystemDefined",
      header: "System Defined",
    },
    {
      accessorKey: "deactivatedAt",
      header: "Status",
      enableSorting: false,
      cell: ({ cell }) => {
        const isDeactivated = cell.getValue() ? true : false;

        return (
          <Badge variant={isDeactivated ? "destructive" : "success"}>
            {isDeactivated ? "Inactive" : "Active"}
          </Badge>
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const config = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(config),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(config),
            variant: "destructive",
            disabled: config.isSystemDefined,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

type ConfigListTableProps = {
  response: ApiPaginationResponse<Config[]>;
};

export function ConfigList({ response }: ConfigListTableProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedConfig, setSelectedConfig] = useState<Config>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);

  const router = useRouter();

  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const handleClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedConfig(undefined);
  };

  const onEdit = (config: Config) => {
    setSelectedConfig(config);
    setIsOpen(true);
  };

  const onDelete = (config: Config) => {
    setSelectedConfig(config);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedConfig) {
      const response = await deleteSystemConfig(selectedConfig);

      if (response.success) {
        toast.success(response.message);
        handleClose();
        router.refresh();
      } else {
        toast.error(response.message);
      }
    }
    setIsDeleteLoading(false);
  };

  const columns = getConfigColumns(onEdit, onDelete);

  const table = useTable<Config>(response.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add System config"
        subtitle="Manage System configs"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<Config> table={table} errorMessage={errorMessage} />

      <ConfigModal
        defaultValues={selectedConfig}
        isOpen={isOpen}
        onClose={handleClose}
      />

      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this System Config?"
        subtitle="Are you sure you want to delete this System Config?"
        isOpen={isDeleteModalOpen}
        onClose={handleClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </div>
  );
}
