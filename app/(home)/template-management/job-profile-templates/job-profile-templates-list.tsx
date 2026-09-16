"use client";

import { useQuery } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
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

import { getJobProfilesClient } from "@/lib/api/job-and-applications/job-profiles";
import {
  activateJobProfileTemplate,
  deactivateJobProfileTemplate,
  deleteJobProfileTemplate,
} from "@/lib/api/template-management/job-profile-templates";
import { PATHS } from "@/lib/constants";
import { JOB_PROFILE_TEMPLATE_TYPE_OPTIONS } from "@/lib/constants/template-management";
import { ApiJobProfileTemplate } from "@/lib/schemas/template-management/job-profile-template";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { getJobProfileTemplateUpdateLink } from "@/lib/utils/template-management";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getJobProfileTemplateColumns(
  jobProfileNameById: Record<string, string>,
  onEdit: (jobProfileTemplate: ApiJobProfileTemplate) => void,
  onDelete: (jobProfileTemplate: ApiJobProfileTemplate) => void,
  onToggleStatus: (jobProfileTemplate: ApiJobProfileTemplate) => void,
): ColumnDef<ApiJobProfileTemplate>[] {
  return [
    {
      accessorKey: "jobProfileId",
      header: "Job Profile",
      enableSorting: false,
      cell: ({ cell }) => jobProfileNameById[cell.getValue<string>()] ?? "-",
    },
    {
      accessorKey: "type",
      header: "Type",
      enableSorting: false,
      cell: ({ cell }) => {
        const type = cell.getValue<string>();
        return (
          JOB_PROFILE_TEMPLATE_TYPE_OPTIONS.find(
            (option) => option.value === type,
          )?.label ?? type
        );
      },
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
            aria-label="Toggle job profile template status"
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
        const jobProfileTemplate = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(jobProfileTemplate),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(jobProfileTemplate),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface JobProfileTemplateListProps {
  response: ApiPaginationResponse<ApiJobProfileTemplate[]>;
}

export function JobProfileTemplateList({
  response,
}: JobProfileTemplateListProps) {
  const [selectedJobProfileTemplate, setSelectedJobProfileTemplate] =
    useState<ApiJobProfileTemplate>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState<boolean>(false);
  const [isStatusLoading, setIsStatusLoading] = useState<boolean>(false);

  const router = useRouter();

  const { data: jobProfilesResponse } = useQuery({
    queryKey: ["template-management-job-profiles-lookup"],
    queryFn: () => getJobProfilesClient({ limit: "100", status: "all" }),
  });

  const jobProfileNameById = useMemo(
    () =>
      Object.fromEntries(
        (jobProfilesResponse?.data ?? []).map((jobProfile) => [
          jobProfile.jobProfileId,
          jobProfile.name,
        ]),
      ),
    [jobProfilesResponse],
  );

  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const handleOnClose = () => {
    setIsDeleteModalOpen(false);
    setIsStatusModalOpen(false);
    setSelectedJobProfileTemplate(undefined);
  };

  const onEdit = (jobProfileTemplate: ApiJobProfileTemplate) => {
    router.push(
      getJobProfileTemplateUpdateLink(jobProfileTemplate.jobProfileTemplateId),
    );
  };

  const onDelete = (jobProfileTemplate: ApiJobProfileTemplate) => {
    setSelectedJobProfileTemplate(jobProfileTemplate);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedJobProfileTemplate) {
      const response = await deleteJobProfileTemplate(
        selectedJobProfileTemplate,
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

  const onToggleStatus = (jobProfileTemplate: ApiJobProfileTemplate) => {
    setSelectedJobProfileTemplate(jobProfileTemplate);
    setIsStatusModalOpen(true);
  };

  const onToggleStatusConfirm = async () => {
    if (!selectedJobProfileTemplate) {
      return;
    }

    setIsStatusLoading(true);
    const response = selectedJobProfileTemplate.deactivatedAt
      ? await activateJobProfileTemplate(
          selectedJobProfileTemplate.jobProfileTemplateId,
        )
      : await deactivateJobProfileTemplate(
          selectedJobProfileTemplate.jobProfileTemplateId,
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

  const columns = getJobProfileTemplateColumns(
    jobProfileNameById,
    onEdit,
    onDelete,
    onToggleStatus,
  );

  const table = useTable<ApiJobProfileTemplate>(response?.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add Job Profile Template"
        subtitle="Manage job profile templates here"
        onAdd={() =>
          router.push(PATHS.TEMPLATE_MANAGEMENT.JOB_PROFILE_TEMPLATE_CREATE)
        }
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<ApiJobProfileTemplate>
        table={table}
        errorMessage={errorMessage}
      />

      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this job profile template?"
        subtitle="Are you sure you want to delete this job profile template?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />

      <ConfirmModal
        title={
          selectedJobProfileTemplate?.deactivatedAt
            ? "Activate this job profile template?"
            : "Deactivate this job profile template?"
        }
        subtitle={
          selectedJobProfileTemplate?.deactivatedAt
            ? "Are you sure you want to activate this job profile template?"
            : "Are you sure you want to deactivate this job profile template?"
        }
        confirmLabel={
          selectedJobProfileTemplate?.deactivatedAt ? "Activate" : "Deactivate"
        }
        isOpen={isStatusModalOpen}
        onClose={handleOnClose}
        onConfirm={onToggleStatusConfirm}
        variant={
          selectedJobProfileTemplate?.deactivatedAt ? "default" : "destructive"
        }
        isLoading={isStatusLoading}
      />
    </div>
  );
}
