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
import { JobScreeningQuestionTemplateGroupModal } from "@/app/(home)/template-management/job-screening-question-template-groups/job-screening-question-template-group-modal";
import { saveJobScreeningQuestionTemplateGroup } from "@/app/(home)/template-management/job-screening-question-template-groups/save-job-screening-question-template-group";

import {
  deleteJobScreeningQuestionTemplateGroup,
  getJobScreeningQuestionTemplateGroupByIdClient,
} from "@/lib/api/template-management/job-screening-question-template-groups";
import {
  ApiJobScreeningQuestionTemplateGroup,
  ApiJobScreeningQuestionTemplateGroupDetail,
  jobScreeningQuestionTemplateGroupDefaultValue,
  JobScreeningQuestionTemplateGroupFormValues,
} from "@/lib/schemas/template-management/job-screening-question-template-group";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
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

interface GroupModalState {
  defaultValues: JobScreeningQuestionTemplateGroupFormValues;
  savedGroup?: ApiJobScreeningQuestionTemplateGroupDetail;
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
  const [modalState, setModalState] = useState<GroupModalState | null>(null);

  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const onEdit = async (group: ApiJobScreeningQuestionTemplateGroup) => {
    const detailResponse = await getJobScreeningQuestionTemplateGroupByIdClient(
      group.jobScreeningQuestionTemplateGroupId,
    );

    if (!detailResponse.success || !detailResponse.data) {
      toast.error(getApiMessage(detailResponse));
      return;
    }

    const savedGroup = detailResponse.data;
    setModalState({
      defaultValues: {
        jobProfileId: savedGroup.jobProfileId,
        name: savedGroup.name,
        description: savedGroup.description ?? "",
        jobScreeningQuestionTemplateIds: savedGroup.items.map(
          ({ jobScreeningQuestionTemplateId }) =>
            jobScreeningQuestionTemplateId,
        ),
      },
      savedGroup,
    });
  };

  const onGroupSave = async (
    values: JobScreeningQuestionTemplateGroupFormValues,
  ) => {
    const result = await saveJobScreeningQuestionTemplateGroup(
      values,
      modalState?.savedGroup,
    );

    if (!result.success) {
      toast.error(result.message);
      router.refresh();
      return;
    }

    toast.success(result.message);
    setModalState(null);
    router.refresh();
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
          setModalState({
            defaultValues: jobScreeningQuestionTemplateGroupDefaultValue,
          })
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

      {modalState && (
        <JobScreeningQuestionTemplateGroupModal
          isOpen
          onClose={() => setModalState(null)}
          defaultValues={modalState.defaultValues}
          isEdit={modalState.savedGroup !== undefined}
          onSave={onGroupSave}
        />
      )}
    </div>
  );
}
