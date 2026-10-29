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
import { SelectWithLabel } from "@/components/common/select-with-label";
import { SwitchInput } from "@/components/common/switch-input";
import { JobScreeningQuestionTypeOptionModal } from "@/app/(home)/job-screening-question-type-options/job-screening-question-type-options-modal";

import {
  activateJobScreeningQuestionTypeOption,
  deactivateJobScreeningQuestionTypeOption,
  deleteJobScreeningQuestionTypeOption,
} from "@/lib/api/job-and-applications/job-screening-question-type-options";
import { ApiJobScreeningQuestionType } from "@/lib/schemas/jobs-and-applications/job-screening-question-type";
import { ApiJobScreeningQuestionTypeOption } from "@/lib/schemas/jobs-and-applications/job-screening-question-type-option";
import { ActionOption, SelectOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getJobScreeningQuestionTypeOptionColumns(
  onEdit: (typeOption: ApiJobScreeningQuestionTypeOption) => void,
  onDelete: (typeOption: ApiJobScreeningQuestionTypeOption) => void,
  onToggleStatus: (typeOption: ApiJobScreeningQuestionTypeOption) => void,
): ColumnDef<ApiJobScreeningQuestionTypeOption>[] {
  return [
    {
      accessorKey: "label",
      header: "Label",
      enableSorting: false,
    },
    {
      accessorKey: "value",
      header: "Value",
      enableSorting: false,
    },
    {
      accessorKey: "jobScreeningQuestionType.name",
      header: "Question Type",
      enableSorting: false,
    },
    {
      accessorKey: "deactivatedAt",
      header: "Status",
      enableSorting: false,
      cell: ({ cell, row }) => {
        const isDeactivated = cell.getValue() ? true : false;

        return (
          <SwitchInput
            aria-label="Toggle screening question type option status"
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
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(row.original),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(row.original),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface JobScreeningQuestionTypeOptionListProps {
  response: ApiPaginationResponse<ApiJobScreeningQuestionTypeOption[]>;
  questionTypes: ApiJobScreeningQuestionType[];
}

export function JobScreeningQuestionTypeOptionList({
  response,
  questionTypes,
}: JobScreeningQuestionTypeOptionListProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedTypeOption, setSelectedTypeOption] =
    useState<ApiJobScreeningQuestionTypeOption>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState<boolean>(false);
  const [isStatusLoading, setIsStatusLoading] = useState<boolean>(false);

  const router = useRouter();

  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const selectedQuestionTypeId =
    searchParams.get("jobScreeningQuestionTypeId") ?? undefined;
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const questionTypeOptions: SelectOption[] = questionTypes.map(
    (questionType) => ({
      value: questionType.jobScreeningQuestionTypeId,
      label: questionType.name,
    }),
  );

  const handleOnClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setIsStatusModalOpen(false);
    setSelectedTypeOption(undefined);
  };

  const onEdit = (typeOption: ApiJobScreeningQuestionTypeOption) => {
    setSelectedTypeOption(typeOption);
    setIsOpen(true);
  };

  const onDelete = (typeOption: ApiJobScreeningQuestionTypeOption) => {
    setSelectedTypeOption(typeOption);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedTypeOption) {
      const response = await deleteJobScreeningQuestionTypeOption(
        selectedTypeOption.jobScreeningQuestionTypeOptionId,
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

  const onToggleStatus = (typeOption: ApiJobScreeningQuestionTypeOption) => {
    setSelectedTypeOption(typeOption);
    setIsStatusModalOpen(true);
  };

  const onToggleStatusConfirm = async () => {
    if (!selectedTypeOption) {
      return;
    }

    setIsStatusLoading(true);
    const { jobScreeningQuestionTypeOptionId, deactivatedAt } =
      selectedTypeOption;
    const response = deactivatedAt
      ? await activateJobScreeningQuestionTypeOption(
          jobScreeningQuestionTypeOptionId,
        )
      : await deactivateJobScreeningQuestionTypeOption(
          jobScreeningQuestionTypeOptionId,
        );

    if (response.success) {
      toast.success(getApiMessage(response));
      handleOnClose();
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsStatusLoading(false);
  };

  const columns = getJobScreeningQuestionTypeOptionColumns(
    onEdit,
    onDelete,
    onToggleStatus,
  );

  const table = useTable<ApiJobScreeningQuestionTypeOption>(
    response?.data || [],
    columns,
  );

  const statusModalLabel = selectedTypeOption?.deactivatedAt
    ? "Activate"
    : "Deactivate";
  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add Option"
        subtitle="Manage the answer options for each screening question type here"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query, page: "1" })}
      >
        <SelectWithLabel
          label="Question Type"
          orientation="horizontal"
          containerClassName="w-auto"
          placeholder="All question types"
          comboboxProps={{
            value:
              questionTypeOptions.find(
                (option) => option.value === selectedQuestionTypeId,
              ) ?? null,
            items: questionTypeOptions,
            onValueChange: (option) =>
              setParams({
                jobScreeningQuestionTypeId: option ? String(option.value) : "",
                page: "1",
              }),
          }}
        />
        <StatusFilter />
      </TableHeader>

      <CommonTable<ApiJobScreeningQuestionTypeOption>
        table={table}
        errorMessage={errorMessage}
      />

      <JobScreeningQuestionTypeOptionModal
        defaultValues={selectedTypeOption}
        isOpen={isOpen}
        onClose={handleOnClose}
        questionTypeOptions={questionTypeOptions}
        defaultQuestionTypeId={selectedQuestionTypeId}
      />
      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this option?"
        subtitle="Are you sure you want to remove this option from the screening question type?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />

      <ConfirmModal
        title={`${statusModalLabel} this option?`}
        subtitle={`Are you sure you want to ${statusModalLabel.toLowerCase()} this option?`}
        confirmLabel={statusModalLabel}
        isOpen={isStatusModalOpen}
        onClose={handleOnClose}
        onConfirm={onToggleStatusConfirm}
        variant={selectedTypeOption?.deactivatedAt ? "default" : "destructive"}
        isLoading={isStatusLoading}
      />
    </div>
  );
}
