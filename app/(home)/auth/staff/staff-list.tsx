"use client";

import { useQuery } from "@tanstack/react-query";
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

import { getStaffRoles } from "@/lib/api/auth/staff-roles";
import { deleteStaff } from "@/lib/api/auth/staffs";
import { PATHS } from "@/lib/constants";
import { ApiStaff } from "@/lib/schemas/auth/staff";
import { ApiStaffRole } from "@/lib/schemas/auth/staff-role";
import { ActionOption } from "@/lib/types";
import { getApiMessage, getFullName } from "@/lib/utils";
import { getStaffUpdateLink } from "@/lib/utils/auth/staff";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

interface StaffListProps {
  response: ApiPaginationResponse<ApiStaff[]>;
}

export function StaffList({ response }: StaffListProps) {
  const [selectedStaff, setSelectedStaff] = useState<ApiStaff>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");

  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const { data: staffRolesResponse } = useQuery({
    queryKey: ["staff-roles-for-select"],
    queryFn: () => getStaffRoles({}),
  });
  const staffRoles = staffRolesResponse?.data ?? [];

  const onEdit = (staff: ApiStaff) => {
    router.push(getStaffUpdateLink(staff.staffId));
  };

  const onDelete = (staff: ApiStaff) => {
    setSelectedStaff(staff);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedStaff) {
      const response = await deleteStaff(selectedStaff);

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

  const columns = getStaffColumns(staffRoles, onEdit, onDelete);

  const table = useTable<ApiStaff>(response?.data || [], columns);

  const handleOnClose = () => {
    setIsDeleteModalOpen(false);
    setSelectedStaff(undefined);
  };

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage staff members here"
        addLabel="Create Staff"
        onAdd={() => router.push(PATHS.AUTH.STAFF_CREATE)}
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<ApiStaff> table={table} errorMessage={errorMessage} />

      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this Staff Member?"
        subtitle="Are you sure you want to delete this staff member?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </div>
  );
}

function getStaffColumns(
  staffRoles: ApiStaffRole[],
  onEdit: (staff: ApiStaff) => void,
  onDelete: (staff: ApiStaff) => void,
): ColumnDef<ApiStaff>[] {
  return [
    {
      id: "name",
      header: "Name",
      cell: ({ row }) =>
        getFullName(row.original.firstName, row.original.lastName),
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      id: "role",
      header: "Role",
      cell: ({ row }) =>
        staffRoles.find(
          (staffRole) => staffRole.staffRoleId === row.original.staffRoleId,
        )?.name ?? "—",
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
        const staff = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(staff),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(staff),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}
