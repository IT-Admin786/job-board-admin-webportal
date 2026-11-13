"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  CommonPagination,
  CommonTable,
  ConfirmModal,
  StatusFilter,
  TableHeader,
} from "@/components/common";
import { ActionMenu } from "@/components/common/action-menu";
import { SwitchInput } from "@/components/common/switch-input";

import {
  activateEmailTemplate,
  deactivateEmailTemplate,
  deleteEmailTemplate,
} from "@/lib/api/template-management";
import { PATHS } from "@/lib/constants";
import { ApiEmailTemplate } from "@/lib/schemas/template-management/email-template";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils";
import { getEmailTemplateUpdateLink } from "@/lib/utils/email-templates/email-templates";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getEmailTemplateColumns(
  onEdit: (emailTemplate: ApiEmailTemplate) => void,
  onDelete: (emailTemplate: ApiEmailTemplate) => void,
  onToggleStatus: (emailTemplate: ApiEmailTemplate) => void,
): ColumnDef<ApiEmailTemplate>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: true,
    },
    {
      accessorKey: "subject",
      header: "Subject",
      enableSorting: false,
    },
    {
      accessorKey: "description",
      header: "Description",
      enableSorting: false,
      cell: ({ cell }) => cell.getValue<string | null>() || "-",
    },
    {
      accessorKey: "deactivatedAt",
      header: "Status",
      enableSorting: false,
      cell: ({ cell, row }) => {
        const isDeactivated = Boolean(cell.getValue());

        return (
          <SwitchInput
            label=""
            aria-label="Toggle email template status"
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
        const emailTemplate = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(emailTemplate),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(emailTemplate),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface EmailTemplateListProps {
  response: ApiPaginationResponse<ApiEmailTemplate[]>;
}
export const EmailTemplateList = ({ response }: EmailTemplateListProps) => {
  const [selectedEmailTemplate, setSelectedEmailTemplate] =
    useState<ApiEmailTemplate>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [isStatusLoading, setIsStatusLoading] = useState(false);

  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();

  const page = searchParams.get("page") ?? "1";
  const limit = searchParams.get("limit") ?? "10";
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const statusModalLabel = selectedEmailTemplate?.deactivatedAt
    ? "Activate"
    : "Deactivate";

  const handleOnClose = () => {
    setIsDeleteModalOpen(false);
    setIsStatusModalOpen(false);
    setSelectedEmailTemplate(undefined);
  };

  const onEdit = (emailTemplate: ApiEmailTemplate) => {
    router.push(getEmailTemplateUpdateLink(emailTemplate.emailTemplateId));
  };

  const onDelete = (emailTemplate: ApiEmailTemplate) => {
    setSelectedEmailTemplate(emailTemplate);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    if (!selectedEmailTemplate) return;
    setIsDeleteLoading(true);

    const response = await deleteEmailTemplate(selectedEmailTemplate);

    if (response.success) {
      toast.success(getApiMessage(response));
      handleOnClose();
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsDeleteLoading(false);
  };
  const onToggleStatus = (emailTemplate: ApiEmailTemplate) => {
    setSelectedEmailTemplate(emailTemplate);
    setIsStatusModalOpen(true);
  };

  const onToggleStatusConfirm = async () => {
    if (!selectedEmailTemplate) {
      return;
    }

    setIsStatusLoading(true);
    const response = selectedEmailTemplate.deactivatedAt
      ? await activateEmailTemplate(selectedEmailTemplate.emailTemplateId)
      : await deactivateEmailTemplate(selectedEmailTemplate.emailTemplateId);

    if (response.success) {
      toast.success(getApiMessage(response));
      handleOnClose();
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsStatusLoading(false);
  };

  const columns = getEmailTemplateColumns(onEdit, onDelete, onToggleStatus);
  const table = useTable<ApiEmailTemplate>(response?.data || [], columns);
  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add Email Template"
        subtitle="Manage email templates here"
        onAdd={() =>
          router.push(PATHS.TEMPLATE_MANAGEMENT.EMAIL_TEMPLATE_CREATE)
        }
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<ApiEmailTemplate>
        table={table}
        errorMessage={errorMessage}
      />
      <CommonPagination total={response.total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this email template?"
        subtitle="Are you sure you want to delete this email template?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />

      <ConfirmModal
        title={`${statusModalLabel} this email template?`}
        subtitle={`Are you sure you want to ${statusModalLabel.toLowerCase()} this email template?`}
        confirmLabel={statusModalLabel}
        isOpen={isStatusModalOpen}
        onClose={handleOnClose}
        onConfirm={onToggleStatusConfirm}
        variant={
          selectedEmailTemplate?.deactivatedAt ? "default" : "destructive"
        }
        isLoading={isStatusLoading}
      />
    </div>
  );
};
