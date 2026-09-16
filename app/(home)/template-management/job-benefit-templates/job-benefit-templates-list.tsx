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

import {
  activateJobBenefitTemplate,
  deactivateJobBenefitTemplate,
  deleteJobBenefitTemplate,
} from "@/lib/api/template-management/job-benefit-templates";
import { PATHS } from "@/lib/constants";
import { ApiJobBenefitTemplate } from "@/lib/schemas/template-management/job-benefit-template";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { getJobBenefitTemplateUpdateLink } from "@/lib/utils/template-management";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getJobBenefitTemplateColumns(
  onEdit: (jobBenefitTemplate: ApiJobBenefitTemplate) => void,
  onDelete: (jobBenefitTemplate: ApiJobBenefitTemplate) => void,
  onToggleStatus: (jobBenefitTemplate: ApiJobBenefitTemplate) => void,
): ColumnDef<ApiJobBenefitTemplate>[] {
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
            aria-label="Toggle job benefit template status"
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
        const jobBenefitTemplate = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(jobBenefitTemplate),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(jobBenefitTemplate),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface JobBenefitTemplateListProps {
  response: ApiPaginationResponse<ApiJobBenefitTemplate[]>;
}

export function JobBenefitTemplateList({
  response,
}: JobBenefitTemplateListProps) {
  const [selectedJobBenefitTemplate, setSelectedJobBenefitTemplate] =
    useState<ApiJobBenefitTemplate>();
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
    setIsDeleteModalOpen(false);
    setIsStatusModalOpen(false);
    setSelectedJobBenefitTemplate(undefined);
  };

  const onEdit = (jobBenefitTemplate: ApiJobBenefitTemplate) => {
    router.push(
      getJobBenefitTemplateUpdateLink(jobBenefitTemplate.jobBenefitTemplateId),
    );
  };

  const onDelete = (jobBenefitTemplate: ApiJobBenefitTemplate) => {
    setSelectedJobBenefitTemplate(jobBenefitTemplate);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedJobBenefitTemplate) {
      const response = await deleteJobBenefitTemplate(
        selectedJobBenefitTemplate,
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

  const onToggleStatus = (jobBenefitTemplate: ApiJobBenefitTemplate) => {
    setSelectedJobBenefitTemplate(jobBenefitTemplate);
    setIsStatusModalOpen(true);
  };

  const onToggleStatusConfirm = async () => {
    if (!selectedJobBenefitTemplate) {
      return;
    }

    setIsStatusLoading(true);
    const response = selectedJobBenefitTemplate.deactivatedAt
      ? await activateJobBenefitTemplate(
          selectedJobBenefitTemplate.jobBenefitTemplateId,
        )
      : await deactivateJobBenefitTemplate(
          selectedJobBenefitTemplate.jobBenefitTemplateId,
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

  const columns = getJobBenefitTemplateColumns(
    onEdit,
    onDelete,
    onToggleStatus,
  );

  const table = useTable<ApiJobBenefitTemplate>(response?.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add Job Benefit Template"
        subtitle="Manage job benefit templates here"
        onAdd={() =>
          router.push(PATHS.TEMPLATE_MANAGEMENT.JOB_BENEFIT_TEMPLATE_CREATE)
        }
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<ApiJobBenefitTemplate>
        table={table}
        errorMessage={errorMessage}
      />

      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this job benefit template?"
        subtitle="Are you sure you want to delete this job benefit template?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />

      <ConfirmModal
        title={
          selectedJobBenefitTemplate?.deactivatedAt
            ? "Activate this job benefit template?"
            : "Deactivate this job benefit template?"
        }
        subtitle={
          selectedJobBenefitTemplate?.deactivatedAt
            ? "Are you sure you want to activate this job benefit template?"
            : "Are you sure you want to deactivate this job benefit template?"
        }
        confirmLabel={
          selectedJobBenefitTemplate?.deactivatedAt ? "Activate" : "Deactivate"
        }
        isOpen={isStatusModalOpen}
        onClose={handleOnClose}
        onConfirm={onToggleStatusConfirm}
        variant={
          selectedJobBenefitTemplate?.deactivatedAt ? "default" : "destructive"
        }
        isLoading={isStatusLoading}
      />
    </div>
  );
}
