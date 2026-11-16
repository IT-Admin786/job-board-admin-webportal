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

import { deleteJobScreeningQuestionTemplateGroup } from "@/lib/api/template-management/job-screening-question-template-groups";
import { PATHS } from "@/lib/constants";
import { ApiJobScreeningQuestionTemplateGroup } from "@/lib/schemas/template-management/job-screening-question-template-group";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { getJobScreeningQuestionTemplateGroupUpdateLink } from "@/lib/utils/template-management";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getJobScreeningQuestionTemplateGroupColumns(
  onEdit: (group: ApiJobScreeningQuestionTemplateGroup) => void,
  onDelete: (group: ApiJobScreeningQuestionTemplateGroup) => void,
): ColumnDef<ApiJobScreeningQuestionTemplateGroup>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: false,
    },
    {
      accessorKey: "description",
      header: "Description",
      enableSorting: false,
      cell: ({ row }) => row.original.description || "-",
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const group = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(group),
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(group),
            variant: "destructive",
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface JobScreeningQuestionTemplateGroupListProps {
  response: ApiPaginationResponse<ApiJobScreeningQuestionTemplateGroup[]>;
}

export function JobScreeningQuestionTemplateGroupList({
  response,
}: JobScreeningQuestionTemplateGroupListProps) {
  const [selectedGroup, setSelectedGroup] =
    useState<ApiJobScreeningQuestionTemplateGroup>();
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);

  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const onEdit = (group: ApiJobScreeningQuestionTemplateGroup) => {
    router.push(
      getJobScreeningQuestionTemplateGroupUpdateLink(
        group.jobScreeningQuestionTemplateGroupId,
      ),
    );
  };

  const onDeleteConfirm = async () => {
    if (!selectedGroup) return;

    setIsDeleteLoading(true);
    const deleteResponse = await deleteJobScreeningQuestionTemplateGroup(
      selectedGroup.jobScreeningQuestionTemplateGroupId,
    );

    if (deleteResponse.success) {
      toast.success(getApiMessage(deleteResponse));
      setSelectedGroup(undefined);
      router.refresh();
    } else {
      toast.error(getApiMessage(deleteResponse));
    }
    setIsDeleteLoading(false);
  };

  const columns = getJobScreeningQuestionTemplateGroupColumns(
    onEdit,
    setSelectedGroup,
  );
  const table = useTable<ApiJobScreeningQuestionTemplateGroup>(
    response.data || [],
    columns,
  );

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add Screening Question Group"
        subtitle="Group screening question templates of a job profile here"
        onAdd={() =>
          router.push(
            PATHS.TEMPLATE_MANAGEMENT
              .JOB_SCREENING_QUESTION_TEMPLATE_GROUP_CREATE,
          )
        }
        onSearch={(query) => setParams({ search: query })}
      />

      <CommonTable<ApiJobScreeningQuestionTemplateGroup>
        table={table}
        errorMessage={errorMessage}
      />

      <CommonPagination total={response.total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this screening question group?"
        subtitle="The questions stay as templates; only the group is deleted."
        isOpen={selectedGroup !== undefined}
        onClose={() => setSelectedGroup(undefined)}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </div>
  );
}
