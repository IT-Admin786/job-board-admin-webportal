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
import { SchoolModal } from "@/app/(home)/district-and-school/schools/school-modal";

import { deleteSchool } from "@/lib/api/district-and-school/school";
import { School } from "@/lib/schemas/district-and-school/school";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getSchoolColumns(
  onEdit: (school: School) => void,
  onDelete: (school: School) => void,
): ColumnDef<School>[] {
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
      accessorKey: "districtId",
      header: "District ID",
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
  response: ApiPaginationResponse<School[]>;
}

export function SchoolList({ response }: SchoolListProps) {
  const router = useRouter();

  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedSchool, setSelectedSchool] = useState<School>();
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);

  const handleClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedSchool(undefined);
  };

  const onEdit = (school: School) => {
    setSelectedSchool(school);
    setIsOpen(true);
  };

  const onDelete = (school: School) => {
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
  const table = useTable<School>(response.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage schools here"
        addLabel="Add School"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      />

      <CommonTable<School> table={table} errorMessage={errorMessage} />

      <SchoolModal
        defaultValues={selectedSchool}
        isOpen={isOpen}
        onClose={handleClose}
      />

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
