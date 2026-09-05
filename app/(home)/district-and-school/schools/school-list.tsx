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
  TableHeader,
} from "@/components/common";

import { deleteSchool } from "@/lib/api/district-and-school/school";
import { PATHS } from "@/lib/constants";
import { ApiSchool } from "@/lib/schemas/district-and-school/school";
import { ActionOption } from "@/lib/types/common";
import { getAddressLabel, getApiMessage } from "@/lib/utils/common";
import { getSchoolUpdateLink } from "@/lib/utils/district-and-school/school";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getSchoolColumns(
  onEdit: (school: ApiSchool) => void,
  onDelete: (school: ApiSchool) => void,
): ColumnDef<ApiSchool>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "slug",
      header: "Slug",
    },
    {
      id: "district",
      header: "District",
      cell: ({ row }) => row.original.district?.name ?? "-",
    },
    {
      id: "address",
      header: "Address",
      cell: ({ row }) => {
        const address = row.original.address;
        return address ? getAddressLabel(address) : "-";
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const school = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(school),
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(school),
            variant: "destructive",
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface SchoolListProps {
  response: ApiPaginationResponse<ApiSchool[]>;
}

export function SchoolList({ response }: SchoolListProps) {
  const router = useRouter();

  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const [selectedSchool, setSelectedSchool] = useState<ApiSchool>();
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);

  const handleClose = () => {
    setIsDeleteModalOpen(false);
    setSelectedSchool(undefined);
  };

  const onEdit = (school: ApiSchool) => {
    router.push(getSchoolUpdateLink(school.schoolId));
  };

  const onDelete = (school: ApiSchool) => {
    setSelectedSchool(school);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedSchool) {
      const response = await deleteSchool(selectedSchool);

      if (response.success) {
        toast.success(getApiMessage(response));
        handleClose();
        router.refresh();
      } else {
        toast.error(getApiMessage(response));
      }
    }
    setIsDeleteLoading(false);
  };

  const columns = getSchoolColumns(onEdit, onDelete);
  const table = useTable<ApiSchool>(response.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage schools here"
        addLabel="Add School"
        onAdd={() => router.push(PATHS.DISTRICT_AND_SCHOOL.SCHOOL_CREATE)}
        onSearch={(query) => setParams({ search: query })}
      />

      <CommonTable<ApiSchool> table={table} errorMessage={errorMessage} />

      <CommonPagination total={total} page={page} limit={limit} />
      <ConfirmModal
        title="Delete this School?"
        subtitle="Are you sure you want to delete this school?"
        isOpen={isDeleteModalOpen}
        onClose={handleClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </div>
  );
}
