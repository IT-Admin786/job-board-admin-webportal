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
import { SwitchInput } from "@/components/common/switch-input";
import { JobScreeningQuestionTypeModal } from "@/app/(home)/job-screening-question-types/job-screening-question-types-modal";

import {
  activateJobScreeningQuestionType,
  deactivateJobScreeningQuestionType,
  deleteJobScreeningQuestionType,
} from "@/lib/api/job-and-applications/job-screening-question-types";
import { JOB_SCREENING_QUESTION_INPUT_TYPE_LABELS } from "@/lib/constants/jobs-and-applications";
import { ApiJobScreeningQuestionType } from "@/lib/schemas/jobs-and-applications/job-screening-question-type";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getJobScreeningQuestionTypeColumns(
  onEdit: (jobScreeningQuestionType: ApiJobScreeningQuestionType) => void,
  onDelete: (jobScreeningQuestionType: ApiJobScreeningQuestionType) => void,
  onToggleStatus: (
    jobScreeningQuestionType: ApiJobScreeningQuestionType,
  ) => void,
): ColumnDef<ApiJobScreeningQuestionType>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: true,
    },
    {
      accessorKey: "questionTemplate",
      header: "Question Template",
      enableSorting: false,
    },
    {
      accessorKey: "inputType",
      header: "Input Type",
      enableSorting: false,
      cell: ({ row }) =>
        JOB_SCREENING_QUESTION_INPUT_TYPE_LABELS[row.original.inputType],
    },
    {
      accessorKey: "deactivatedAt",
      header: "Status",
      enableSorting: false,
      cell: ({ cell, row }) => {
        const isDeactivated = cell.getValue() ? true : false;

        return (
          <SwitchInput
            aria-label="Toggle screening question type status"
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
        const jobScreeningQuestionType = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(jobScreeningQuestionType),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(jobScreeningQuestionType),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface JobScreeningQuestionTypeListProps {
  response: ApiPaginationResponse<ApiJobScreeningQuestionType[]>;
}

export function JobScreeningQuestionTypeList({
  response,
}: JobScreeningQuestionTypeListProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [
    selectedJobScreeningQuestionType,
    setSelectedJobScreeningQuestionType,
  ] = useState<ApiJobScreeningQuestionType>();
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
    setSelectedJobScreeningQuestionType(undefined);
  };

  const onEdit = (jobScreeningQuestionType: ApiJobScreeningQuestionType) => {
    setSelectedJobScreeningQuestionType(jobScreeningQuestionType);
    setIsOpen(true);
  };

  const onDelete = (jobScreeningQuestionType: ApiJobScreeningQuestionType) => {
    setSelectedJobScreeningQuestionType(jobScreeningQuestionType);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedJobScreeningQuestionType) {
      const response = await deleteJobScreeningQuestionType(
        selectedJobScreeningQuestionType,
      );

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

  const onToggleStatus = (
    jobScreeningQuestionType: ApiJobScreeningQuestionType,
  ) => {
    setSelectedJobScreeningQuestionType(jobScreeningQuestionType);
    setIsStatusModalOpen(true);
  };

  const onToggleStatusConfirm = async () => {
    if (!selectedJobScreeningQuestionType) {
      return;
    }

    setIsStatusLoading(true);
    const { jobScreeningQuestionTypeId, deactivatedAt } =
      selectedJobScreeningQuestionType;
    const response = deactivatedAt
      ? await activateJobScreeningQuestionType(jobScreeningQuestionTypeId)
      : await deactivateJobScreeningQuestionType(jobScreeningQuestionTypeId);

    if (response.success) {
      toast.success(getApiMessage(response));
      handleOnClose();
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsStatusLoading(false);
  };

  const columns = getJobScreeningQuestionTypeColumns(
    onEdit,
    onDelete,
    onToggleStatus,
  );

  const table = useTable<ApiJobScreeningQuestionType>(
    response?.data || [],
    columns,
  );

  const statusModalLabel = selectedJobScreeningQuestionType?.deactivatedAt
    ? "Activate"
    : "Deactivate";
  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add Screening Question Type"
        subtitle="Manage job screening question types here"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<ApiJobScreeningQuestionType>
        table={table}
        errorMessage={errorMessage}
      />

      <JobScreeningQuestionTypeModal
        defaultValues={selectedJobScreeningQuestionType}
        isOpen={isOpen}
        onClose={handleOnClose}
      />
      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this screening question type?"
        subtitle="Are you sure you want to delete this screening question type?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />

      <ConfirmModal
        title={`${statusModalLabel} this screening question type?`}
        subtitle={`Are you sure you want to ${statusModalLabel.toLowerCase()} this screening question type?`}
        confirmLabel={statusModalLabel}
        isOpen={isStatusModalOpen}
        onClose={handleOnClose}
        onConfirm={onToggleStatusConfirm}
        variant={
          selectedJobScreeningQuestionType?.deactivatedAt
            ? "default"
            : "destructive"
        }
        isLoading={isStatusLoading}
      />
    </div>
  );
}
