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
import { JobScreeningQuestionTemplateModal } from "@/app/(home)/template-management/job-screening-question-templates/job-screening-question-template-modal";
import { saveJobScreeningQuestionTemplate } from "@/app/(home)/template-management/job-screening-question-templates/save-job-screening-question-template";

import { deleteJobScreeningQuestionTemplate } from "@/lib/api/template-management/job-screening-question-templates";
import { JOB_SCREENING_QUESTION_INPUT_TYPE_LABELS } from "@/lib/constants/jobs-and-applications";
import {
  ApiJobScreeningQuestionTemplate,
  jobScreeningQuestionTemplateDefaultValue,
  JobScreeningQuestionTemplateFormValues,
} from "@/lib/schemas/template-management/job-screening-question-template";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import {
  getJobScreeningQuestionTemplateIdealAnswerLabel,
  toJobScreeningQuestionTemplateFormValues,
} from "@/lib/utils/template-management";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getJobScreeningQuestionTemplateColumns(
  onEdit: (template: ApiJobScreeningQuestionTemplate) => void,
  onDelete: (template: ApiJobScreeningQuestionTemplate) => void,
): ColumnDef<ApiJobScreeningQuestionTemplate>[] {
  return [
    {
      accessorKey: "question",
      header: "Question",
      enableSorting: false,
    },
    {
      accessorKey: "questionInputType",
      header: "Response Type",
      enableSorting: false,
      cell: ({ row }) =>
        JOB_SCREENING_QUESTION_INPUT_TYPE_LABELS[
          row.original.questionInputType
        ],
    },
    {
      id: "idealAnswer",
      header: "Ideal Answer",
      cell: ({ row }) =>
        getJobScreeningQuestionTemplateIdealAnswerLabel(row.original),
    },
    {
      accessorKey: "dealBreaker",
      header: "Deal Breaker",
      enableSorting: false,
      cell: ({ row }) => (row.original.dealBreaker ? "Yes" : "No"),
    },
    {
      accessorKey: "isRequired",
      header: "Required",
      enableSorting: false,
      cell: ({ row }) => (row.original.isRequired ? "Yes" : "No"),
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const template = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(template),
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(template),
            variant: "destructive",
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface TemplateModalState {
  defaultValues: JobScreeningQuestionTemplateFormValues;
  savedTemplate?: ApiJobScreeningQuestionTemplate;
}

interface JobScreeningQuestionTemplateListProps {
  response: ApiPaginationResponse<ApiJobScreeningQuestionTemplate[]>;
}

export function JobScreeningQuestionTemplateList({
  response,
}: JobScreeningQuestionTemplateListProps) {
  const [selectedTemplate, setSelectedTemplate] =
    useState<ApiJobScreeningQuestionTemplate>();
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);
  const [modalState, setModalState] = useState<TemplateModalState | null>(null);

  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const onEdit = (template: ApiJobScreeningQuestionTemplate) => {
    setModalState({
      defaultValues: toJobScreeningQuestionTemplateFormValues(template),
      savedTemplate: template,
    });
  };

  const onTemplateSave = async (
    values: JobScreeningQuestionTemplateFormValues,
  ) => {
    const result = await saveJobScreeningQuestionTemplate(
      values,
      modalState?.savedTemplate,
    );

    if (!result.success) {
      toast.error(result.message);
      if (result.jobScreeningQuestionTemplateId) router.refresh();
      return;
    }

    toast.success(result.message);
    setModalState(null);
    router.refresh();
  };

  const onDeleteConfirm = async () => {
    if (!selectedTemplate) return;

    setIsDeleteLoading(true);
    const deleteResponse = await deleteJobScreeningQuestionTemplate(
      selectedTemplate.jobScreeningQuestionTemplateId,
    );

    if (deleteResponse.success) {
      toast.success(getApiMessage(deleteResponse));
      setSelectedTemplate(undefined);
      router.refresh();
    } else {
      toast.error(getApiMessage(deleteResponse));
    }
    setIsDeleteLoading(false);
  };

  const columns = getJobScreeningQuestionTemplateColumns(
    onEdit,
    setSelectedTemplate,
  );
  const table = useTable<ApiJobScreeningQuestionTemplate>(
    response.data || [],
    columns,
  );

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage reusable screening questions for job profiles here"
        onSearch={(query) => setParams({ search: query })}
        addLabel="Add Screening Question Template"
        onAdd={() =>
          setModalState({
            defaultValues: jobScreeningQuestionTemplateDefaultValue,
          })
        }
      />

      <CommonTable<ApiJobScreeningQuestionTemplate>
        table={table}
        errorMessage={errorMessage}
      />

      <CommonPagination total={response.total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this screening question template?"
        subtitle="Its options and ideal answers will be deleted too."
        isOpen={selectedTemplate !== undefined}
        onClose={() => setSelectedTemplate(undefined)}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />

      {modalState && (
        <JobScreeningQuestionTemplateModal
          isOpen
          onClose={() => setModalState(null)}
          defaultValues={modalState.defaultValues}
          isEdit={modalState.savedTemplate !== undefined}
          onSave={onTemplateSave}
        />
      )}
    </div>
  );
}
