"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  ActionMenu,
  ActionOption,
  CommonPagination,
  CommonTable,
  ConfirmModal,
  StatusFilter,
  TableHeader,
} from "@/components/common";
import { SwitchInput } from "@/components/common/switch-input";
import { StateModal } from "@/app/(home)/master-management/state/state-modal";

import {
  activateState,
  deactivateState,
  deleteState,
} from "@/lib/api/master-management/states";
import { State } from "@/lib/schemas";
import { getApiMessage } from "@/lib/utils";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getStateColumns(
  onEdit: (state: State) => void,
  onDelete: (state: State) => void,
  onToggleStatus: (state: State) => void,
): ColumnDef<State>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: true,
    },
    {
      accessorKey: "code",
      header: "Code",
    },
    {
      accessorKey: "countryId",
      header: "Country ID",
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
            aria-label="Toggle state status"
            startLabel={isDeactivated ? "Inactive" : "Active"}
            checked={!isDeactivated}
            onCheckedChange={() => onToggleStatus(row.original)}
          />
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const state = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(state),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(state),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface StateListTableProps {
  response: ApiPaginationResponse<State[]>;
}

export function StateList({ response }: StateListTableProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedState, setSelectedState] = useState<State>();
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
    setSelectedState(undefined);
  };

  const onEdit = (state: State) => {
    setSelectedState(state);
    setIsOpen(true);
  };

  const onDelete = (state: State) => {
    setSelectedState(state);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedState) {
      const response = await deleteState(selectedState);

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

  const onToggleStatus = (state: State) => {
    setSelectedState(state);
    setIsStatusModalOpen(true);
  };

  const onToggleStatusConfirm = async () => {
    if (!selectedState) {
      return;
    }

    setIsStatusLoading(true);
    const response = selectedState.deactivatedAt
      ? await activateState(selectedState.stateId)
      : await deactivateState(selectedState.stateId);

    if (response.success) {
      toast.success(getApiMessage(response));
      handleOnClose();
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsStatusLoading(false);
  };

  const columns = getStateColumns(onEdit, onDelete, onToggleStatus);

  const table = useTable<State>(response?.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add State"
        subtitle="Manage States here"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<State> table={table} errorMessage={errorMessage} />

      <StateModal
        defaultValues={selectedState}
        isOpen={isOpen}
        onClose={handleOnClose}
      />

      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this State?"
        subtitle="Are you sure you want to delete this State?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />

      <ConfirmModal
        title={
          selectedState?.deactivatedAt
            ? "Activate this state?"
            : "Deactivate this state?"
        }
        subtitle={
          selectedState?.deactivatedAt
            ? "Are you sure you want to activate this state?"
            : "Are you sure you want to deactivate this state?"
        }
        confirmLabel={selectedState?.deactivatedAt ? "Activate" : "Deactivate"}
        isOpen={isStatusModalOpen}
        onClose={handleOnClose}
        onConfirm={onToggleStatusConfirm}
        variant={selectedState?.deactivatedAt ? "default" : "destructive"}
        isLoading={isStatusLoading}
      />
    </div>
  );
}
