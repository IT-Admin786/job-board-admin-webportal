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
import { SchoolTypeModal } from "@/app/(home)/district-and-school/school-types/school-types-modal";

import { deleteSchoolType } from "@/lib/api/district-and-school/school-types";
import { ApiSchoolType } from "@/lib/schemas/district-and-school/school-type";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getSchoolTypeColumns(
  onEdit: (schoolType: ApiSchoolType) => void,
  onDelete: (schoolType: ApiSchoolType) => void,
): ColumnDef<ApiSchoolType>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: true,
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const schoolType = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(schoolType),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(schoolType),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface SchoolTypeListProps {
  response: ApiPaginationResponse<ApiSchoolType[]>;
}

export function SchoolTypeList({ response }: SchoolTypeListProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedSchoolType, setSelectedSchoolType] = useState<ApiSchoolType>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);

  const router = useRouter();

  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const handleOnClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedSchoolType(undefined);
  };

  const onEdit = (schoolType: ApiSchoolType) => {
    setSelectedSchoolType(schoolType);
    setIsOpen(true);
  };

  const onDelete = (schoolType: ApiSchoolType) => {
    setSelectedSchoolType(schoolType);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedSchoolType) {
      const response = await deleteSchoolType(selectedSchoolType);

      if (response.success) {
        toast.success(getApiMessage(response));
        handleOnClose();
        router.refresh();
      } else {
        toast.error(getApiMessage(response));
      }
    }
    setIsDeleteLoading(false);
  };

  const columns = getSchoolTypeColumns(onEdit, onDelete);

  const table = useTable<ApiSchoolType>(response?.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add School Type"
        subtitle="Manage school types here"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      />

      <CommonTable<ApiSchoolType> table={table} errorMessage={errorMessage} />

      <SchoolTypeModal
        defaultValues={selectedSchoolType}
        isOpen={isOpen}
        onClose={handleOnClose}
      />
      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this school type?"
        subtitle="Are you sure you want to delete this school type?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </div>
  );
}
