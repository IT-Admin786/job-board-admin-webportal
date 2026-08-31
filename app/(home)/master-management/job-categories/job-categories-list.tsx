"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Pencil, Power, PowerOff, RotateCcw, Trash } from "lucide-react";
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
import { JobCategoryModal } from "@/app/(home)/master-management/job-categories/job-categories-modal";

import {
  activateJobCategory,
  deactivateJobCategory,
  deleteJobCategory,
  restoreJobCategory,
} from "@/lib/api/master-management/job-categories";
import { ApiJobCategory } from "@/lib/schemas/master-management/job-category/job-category-schema";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getJobCategoryColumns(
  onEdit: (jobCategory: ApiJobCategory) => void,
  onDelete: (jobCategory: ApiJobCategory) => void,
  onToggleStatus: (jobCategory: ApiJobCategory) => void,
  onRestore: (jobCategory: ApiJobCategory) => void,
): ColumnDef<ApiJobCategory>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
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
            aria-label="Toggle job category status"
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
        const jobCategory = row.original;
        const isDeactivated = jobCategory.deactivatedAt ? true : false;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(jobCategory),
            disabled: false,
          },
          {
            label: isDeactivated ? "Activate" : "Deactivate",
            icon: isDeactivated ? Power : PowerOff,
            onClick: () => onToggleStatus(jobCategory),
            disabled: false,
          },
          {
            label: "Restore",
            icon: RotateCcw,
            onClick: () => onRestore(jobCategory),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(jobCategory),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface JobCategoryListProps {
  response: ApiPaginationResponse<ApiJobCategory[]>;
}

export function JobCategoryList({ response }: JobCategoryListProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedJobCategory, setSelectedJobCategory] =
    useState<ApiJobCategory>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState<boolean>(false);
  const [isStatusLoading, setIsStatusLoading] = useState<boolean>(false);
  const [isRestoreModalOpen, setIsRestoreModalOpen] = useState<boolean>(false);
  const [isRestoreLoading, setIsRestoreLoading] = useState<boolean>(false);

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
    setIsRestoreModalOpen(false);
    setSelectedJobCategory(undefined);
  };

  const onEdit = (jobCategory: ApiJobCategory) => {
    setSelectedJobCategory(jobCategory);
    setIsOpen(true);
  };

  const onDelete = (jobCategory: ApiJobCategory) => {
    setSelectedJobCategory(jobCategory);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedJobCategory) {
      const response = await deleteJobCategory(selectedJobCategory);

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

  const onToggleStatus = (jobCategory: ApiJobCategory) => {
    setSelectedJobCategory(jobCategory);
    setIsStatusModalOpen(true);
  };

  const onToggleStatusConfirm = async () => {
    if (!selectedJobCategory) {
      return;
    }

    setIsStatusLoading(true);
    const response = selectedJobCategory.deactivatedAt
      ? await activateJobCategory(selectedJobCategory.jobCategoryId)
      : await deactivateJobCategory(selectedJobCategory.jobCategoryId);

    if (response.success) {
      toast.success(getApiMessage(response));
      handleOnClose();
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsStatusLoading(false);
  };

  const onRestore = (jobCategory: ApiJobCategory) => {
    setSelectedJobCategory(jobCategory);
    setIsRestoreModalOpen(true);
  };

  const onRestoreConfirm = async () => {
    if (!selectedJobCategory) {
      return;
    }

    setIsRestoreLoading(true);
    const response = await restoreJobCategory(
      selectedJobCategory.jobCategoryId,
    );

    if (response.success) {
      toast.success(getApiMessage(response));
      handleOnClose();
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsRestoreLoading(false);
  };

  const columns = getJobCategoryColumns(
    onEdit,
    onDelete,
    onToggleStatus,
    onRestore,
  );

  const table = useTable<ApiJobCategory>(response?.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add Job Category"
        subtitle="Manage job categories here"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<ApiJobCategory> table={table} errorMessage={errorMessage} />

      <JobCategoryModal
        defaultValues={selectedJobCategory}
        isOpen={isOpen}
        onClose={handleOnClose}
      />
      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this job category?"
        subtitle="Are you sure you want to delete this job category?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />

      <ConfirmModal
        title={
          selectedJobCategory?.deactivatedAt
            ? "Activate this job category?"
            : "Deactivate this job category?"
        }
        subtitle={
          selectedJobCategory?.deactivatedAt
            ? "Are you sure you want to activate this job category?"
            : "Are you sure you want to deactivate this job category?"
        }
        confirmLabel={
          selectedJobCategory?.deactivatedAt ? "Activate" : "Deactivate"
        }
        isOpen={isStatusModalOpen}
        onClose={handleOnClose}
        onConfirm={onToggleStatusConfirm}
        variant={selectedJobCategory?.deactivatedAt ? "default" : "destructive"}
        isLoading={isStatusLoading}
      />

      <ConfirmModal
        title="Restore this job category?"
        subtitle="Are you sure you want to restore this job category?"
        confirmLabel="Restore"
        isOpen={isRestoreModalOpen}
        onClose={handleOnClose}
        onConfirm={onRestoreConfirm}
        variant="default"
        isLoading={isRestoreLoading}
      />
    </div>
  );
}
