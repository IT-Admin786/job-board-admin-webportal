"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  ActionMenu,
  CommonPagination,
  CommonTable,
  ConfirmModal,
} from "@/components/common";
import { TableHeader } from "@/components/common/table-header";
import { Badge } from "@/components/ui/badge";

import { deleteRole } from "@/lib/api/auth/roles/role-client";
import { ApiRole } from "@/lib/schemas/auth/role/role";
import { ActionOption } from "@/lib/types";
import { RoleApiResponse } from "@/lib/types/api/role";
import { getApiMessage } from "@/lib/utils";
import { useTable } from "@/hooks/use-table";
import { RoleModal } from "./role-modal";

interface RoleListProps {
  response: RoleApiResponse;
}

export function RoleList({ response }: RoleListProps) {
  const [selectedRole, setSelectedRole] = useState<ApiRole>();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");

  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const onEdit = (role: ApiRole) => {
    setSelectedRole(role);
    setIsOpen(true);
  };

  const onDelete = (role: ApiRole) => {
    setSelectedRole(role);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    if (selectedRole) {
      const response = await deleteRole(selectedRole);

      if (response.success) {
        toast.success(response.message);
        handleOnClose();
        router.refresh();
      } else {
        toast.error(response.message);
      }
    }
  };

  const columns = getRoleColumns(onEdit, onDelete);

  const table = useTable<ApiRole>(response?.data || [], columns);

  const handleOnClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedRole(undefined);
  };

  const handleSearch = (query: string) => {
    const params = new URLSearchParams(searchParams);

    if (query) {
      params.set("search", query);
    } else {
      params.delete("search");
    }

    router.replace(`?${params.toString()}`);
  };

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage roles here"
        addLabel="Create Role"
        onAdd={() => setIsOpen(true)}
        onSearch={handleSearch}
      />

      <CommonTable<ApiRole> table={table} errorMessage={errorMessage} />

      <RoleModal
        defaultValues={selectedRole}
        isOpen={isOpen}
        onClose={handleOnClose}
      />

      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this Role?"
        subtitle="Are you sure you want to delete this Role?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
      />
    </div>
  );
}

function getRoleColumns(
  onEdit: (role: ApiRole) => void,
  onDelete: (role: ApiRole) => void,
): ColumnDef<ApiRole>[] {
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
        const role = {
          ...row.original,
          deactivated: row.original.deactivatedAt ? true : false,
        };
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(role),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(role),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}
