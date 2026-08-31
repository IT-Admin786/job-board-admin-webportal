"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Pencil, Power, PowerOff, Trash } from "lucide-react";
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
import { SwitchInput } from "@/components/common/switch-input";
import { MasterModal } from "@/app/(home)/master-management/master/master-modal";

import {
  activateMaster,
  deactivateMaster,
  deleteMaster,
} from "@/lib/api/master-management/masters";
import { ApiMaster } from "@/lib/schemas/master-management/master/master-schema";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getMasterColumns(
  onEdit: (master: ApiMaster) => void,
  onDelete: (master: ApiMaster) => void,
  onToggleStatus: (master: ApiMaster) => void,
): ColumnDef<ApiMaster>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: true,
    },
    {
      accessorKey: "description",
      header: "Description",
      enableSorting: true,
    },
    {
      accessorKey: "deactivatedAt",
      header: "Status",
      enableSorting: false,
      cell: ({ cell, row }) => {
        const isDeactivated = cell.getValue() ? true : false;

        return (
          <SwitchInput
            label=""
            aria-label="Toggle master status"
            startLabel="Inactive"
            endLabel="Active"
            checked={!isDeactivated}
            onCheckedChange={() => onToggleStatus(row.original)}
          />
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const master = row.original;
        const isDeactivated = master.deactivatedAt ? true : false;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(master),
            disabled: false,
          },
          {
            label: isDeactivated ? "Activate" : "Deactivate",
            icon: isDeactivated ? Power : PowerOff,
            onClick: () => onToggleStatus(master),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(master),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface MasterListTableProps {
  response: ApiPaginationResponse<ApiMaster[]>;
}

export function MasterList({ response }: MasterListTableProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedMaster, setSelectedMaster] = useState<ApiMaster>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState<boolean>(false);
  const [isStatusLoading, setIsStatusLoading] = useState<boolean>(false);

  const router = useRouter();

  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const handleOnClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setIsStatusModalOpen(false);
    setSelectedMaster(undefined);
  };

  const onEdit = (master: ApiMaster) => {
    setSelectedMaster(master);
    setIsOpen(true);
  };

  const onDelete = (master: ApiMaster) => {
    setSelectedMaster(master);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedMaster) {
      const response = await deleteMaster(selectedMaster);

      if (response.success) {
        toast.success(response.message);
        handleOnClose();
        router.refresh();
      } else {
        toast.error(response.message);
      }
    }
    setIsDeleteLoading(false);
  };

  const onToggleStatus = (master: ApiMaster) => {
    setSelectedMaster(master);
    setIsStatusModalOpen(true);
  };

  const onToggleStatusConfirm = async () => {
    if (!selectedMaster) {
      return;
    }

    setIsStatusLoading(true);
    const response = selectedMaster.deactivatedAt
      ? await activateMaster(selectedMaster.masterId)
      : await deactivateMaster(selectedMaster.masterId);

    if (response.success) {
      toast.success(getApiMessage(response));
      handleOnClose();
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsStatusLoading(false);
  };

  const columns = getMasterColumns(onEdit, onDelete, onToggleStatus);

  const table = useTable<ApiMaster>(response?.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add Master"
        subtitle="Manage Masters here"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<ApiMaster> table={table} errorMessage={errorMessage} />

      <MasterModal
        defaultValues={selectedMaster}
        isOpen={isOpen}
        onClose={handleOnClose}
      />
      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this master?"
        subtitle="Are you sure you want to delete this master?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />

      <ConfirmModal
        title={
          selectedMaster?.deactivatedAt
            ? "Activate this master?"
            : "Deactivate this master?"
        }
        subtitle={
          selectedMaster?.deactivatedAt
            ? "Are you sure you want to activate this master?"
            : "Are you sure you want to deactivate this master?"
        }
        confirmLabel={selectedMaster?.deactivatedAt ? "Activate" : "Deactivate"}
        isOpen={isStatusModalOpen}
        onClose={handleOnClose}
        onConfirm={onToggleStatusConfirm}
        variant={selectedMaster?.deactivatedAt ? "default" : "destructive"}
        isLoading={isStatusLoading}
      />
    </div>
  );
}
