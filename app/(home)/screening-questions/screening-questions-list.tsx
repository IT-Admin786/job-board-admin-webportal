"use client";

import { useMutation } from "@tanstack/react-query";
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
import { ScreeningQuestionModal } from "@/app/(home)/screening-questions/screening-question-modal";

import {
  activateScreeningQuestion,
  deactivateScreeningQuestion,
  deleteScreeningQuestion,
} from "@/lib/api/job-and-applications/screening-questions";
import { JOB_SCREENING_QUESTION_INPUT_TYPE_LABELS } from "@/lib/constants/jobs-and-applications";
import { ApiScreeningQuestion } from "@/lib/schemas/jobs-and-applications/screening-question";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getScreeningQuestionColumns(
  onEdit: (screeningQuestion: ApiScreeningQuestion) => void,
  onDelete: (screeningQuestion: ApiScreeningQuestion) => void,
  onToggleStatus: (screeningQuestion: ApiScreeningQuestion) => void,
): ColumnDef<ApiScreeningQuestion>[] {
  return [
    {
      accessorKey: "label",
      header: "Label",
      enableSorting: true,
    },
    {
      accessorKey: "question",
      header: "Question",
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
      cell: ({ row }) => {
        const isDeactivated = Boolean(row.original.deactivatedAt);

        return (
          <SwitchInput
            aria-label="Toggle screening question status"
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
        const screeningQuestion = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(screeningQuestion),
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(screeningQuestion),
            variant: "destructive",
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface ScreeningQuestionListProps {
  response: ApiPaginationResponse<ApiScreeningQuestion[]>;
}

export function ScreeningQuestionList({
  response,
}: ScreeningQuestionListProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedScreeningQuestion, setSelectedScreeningQuestion] =
    useState<ApiScreeningQuestion>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);

  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const onSearch = (query: string) => {
    if (query === (searchParams.get("search") ?? "")) return;
    setParams({ search: query, page: "" });
  };

  const handleOnClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setIsStatusModalOpen(false);
    setSelectedScreeningQuestion(undefined);
  };

  const handleActionResponse = (actionResponse: ApiResponse) => {
    if (!actionResponse.success) {
      toast.error(getApiMessage(actionResponse));
      return;
    }
    toast.success(getApiMessage(actionResponse));
    handleOnClose();
    router.refresh();
  };

  const { mutate: removeScreeningQuestion, isPending: isDeleting } =
    useMutation({
      mutationFn: deleteScreeningQuestion,
      onSuccess: handleActionResponse,
    });

  const { mutate: toggleScreeningQuestionStatus, isPending: isTogglingStatus } =
    useMutation({
      mutationFn: ({
        screeningQuestionId,
        deactivatedAt,
      }: ApiScreeningQuestion) =>
        deactivatedAt
          ? activateScreeningQuestion(screeningQuestionId)
          : deactivateScreeningQuestion(screeningQuestionId),
      onSuccess: handleActionResponse,
    });

  const onDeleteConfirm = () => {
    if (!selectedScreeningQuestion) return;
    removeScreeningQuestion(selectedScreeningQuestion.screeningQuestionId);
  };

  const onToggleStatusConfirm = () => {
    if (!selectedScreeningQuestion) return;
    toggleScreeningQuestionStatus(selectedScreeningQuestion);
  };

  const columns = getScreeningQuestionColumns(
    (screeningQuestion) => {
      setSelectedScreeningQuestion(screeningQuestion);
      setIsOpen(true);
    },
    (screeningQuestion) => {
      setSelectedScreeningQuestion(screeningQuestion);
      setIsDeleteModalOpen(true);
    },
    (screeningQuestion) => {
      setSelectedScreeningQuestion(screeningQuestion);
      setIsStatusModalOpen(true);
    },
  );
  const table = useTable<ApiScreeningQuestion>(response.data || [], columns);

  const statusModalLabel = selectedScreeningQuestion?.deactivatedAt
    ? "Activate"
    : "Deactivate";

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add Screening Question"
        subtitle="Manage the reusable screening question library here"
        onAdd={() => setIsOpen(true)}
        onSearch={onSearch}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<ApiScreeningQuestion>
        table={table}
        errorMessage={errorMessage}
      />

      {isOpen && (
        <ScreeningQuestionModal
          screeningQuestion={selectedScreeningQuestion}
          isOpen={isOpen}
          onClose={handleOnClose}
        />
      )}
      <CommonPagination total={response.total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this screening question?"
        subtitle="Are you sure you want to delete this screening question?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleting}
      />

      <ConfirmModal
        title={`${statusModalLabel} this screening question?`}
        subtitle={`Are you sure you want to ${statusModalLabel.toLowerCase()} this screening question?`}
        confirmLabel={statusModalLabel}
        isOpen={isStatusModalOpen}
        onClose={handleOnClose}
        onConfirm={onToggleStatusConfirm}
        variant={
          selectedScreeningQuestion?.deactivatedAt ? "default" : "destructive"
        }
        isLoading={isTogglingStatus}
      />
    </div>
  );
}
