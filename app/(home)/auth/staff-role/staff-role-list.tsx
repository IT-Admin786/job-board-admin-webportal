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
import { StaffRoleModal } from "@/app/(home)/auth/staff-role/staff-role-modal";

import { deleteStaffRole } from "@/lib/api/auth/staff-roles";
import { ApiStaffRole } from "@/lib/schemas/auth/staff-role";
import { ActionOption } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

interface StaffRoleListProps {
  response: ApiPaginationResponse<ApiStaffRole[]>;
}

export function StaffRoleList({ response }: StaffRoleListProps) {
  const [selectedStaffRole, setSelectedStaffRole] = useState<ApiStaffRole>();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");

  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const onEdit = (staffRole: ApiStaffRole) => {
    setSelectedStaffRole(staffRole);
    setIsOpen(true);
  };

  const onDelete = (staffRole: ApiStaffRole) => {
    setSelectedStaffRole(staffRole);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedStaffRole) {
      const response = await deleteStaffRole(selectedStaffRole);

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

  const columns = getStaffRoleColumns(onEdit, onDelete);

  const table = useTable<ApiStaffRole>(response?.data || [], columns);

  const handleOnClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedStaffRole(undefined);
  };

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage staff roles here"
        addLabel="Create Staff Role"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<ApiStaffRole> table={table} errorMessage={errorMessage} />

      <StaffRoleModal
        defaultValues={selectedStaffRole}
        isOpen={isOpen}
        onClose={handleOnClose}
      />

      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this Staff Role?"
        subtitle="Are you sure you want to delete this Staff Role?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </div>
  );
}

function getStaffRoleColumns(
  onEdit: (staffRole: ApiStaffRole) => void,
  onDelete: (staffRole: ApiStaffRole) => void,
): ColumnDef<ApiStaffRole>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: true,
    },
    {
      accessorKey: "description",
      header: "Description",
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
        const staffRole = {
          ...row.original,
          deactivated: row.original.deactivatedAt ? true : false,
        };
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(staffRole),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(staffRole),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}
