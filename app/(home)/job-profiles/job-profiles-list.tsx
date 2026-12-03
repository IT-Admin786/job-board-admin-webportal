"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ListChecks, Pencil, Trash } from "lucide-react";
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
import { JobProfileModal } from "@/app/(home)/job-profiles/job-profiles-modal";

import {
  activateJobProfile,
  deactivateJobProfile,
  deleteJobProfile,
} from "@/lib/api/job-and-applications/job-profiles";
import { ApiJobProfile } from "@/lib/schemas/jobs-and-applications/job-profile";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { getJobProfileQuestionsPath } from "@/lib/utils/jobs-and-applications";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getJobProfileColumns(
  onViewQuestions: (jobProfile: ApiJobProfile) => void,
  onEdit: (jobProfile: ApiJobProfile) => void,
  onDelete: (jobProfile: ApiJobProfile) => void,
  onToggleStatus: (jobProfile: ApiJobProfile) => void,
): ColumnDef<ApiJobProfile>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: true,
    },
    {
      accessorKey: "category.name",
      header: "Category",
      enableSorting: false,
      cell: ({ row }) => row.original.category?.name ?? "-",
    },
    {
      accessorKey: "deactivatedAt",
      header: "Status",
      enableSorting: false,
      cell: ({ cell, row }) => {
        const isDeactivated = cell.getValue() ? true : false;

        return (
          <SwitchInput
            aria-label="Toggle job profile status"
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
        const jobProfile = row.original;
        const actions: ActionOption[] = [
          {
            label: "Questions",
            icon: ListChecks,
            onClick: () => onViewQuestions(jobProfile),
          },
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(jobProfile),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(jobProfile),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface JobProfileListProps {
  response: ApiPaginationResponse<ApiJobProfile[]>;
}

export function JobProfileList({ response }: JobProfileListProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  /** Remounts the modal on every open so its category select starts fresh. */
  const [modalKey, setModalKey] = useState(0);
  const [selectedJobProfile, setSelectedJobProfile] = useState<ApiJobProfile>();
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
    setSelectedJobProfile(undefined);
  };

  const openModal = () => {
    setModalKey((key) => key + 1);
    setIsOpen(true);
  };

  const onEdit = (jobProfile: ApiJobProfile) => {
    setSelectedJobProfile(jobProfile);
    openModal();
  };

  const onDelete = (jobProfile: ApiJobProfile) => {
    setSelectedJobProfile(jobProfile);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedJobProfile) {
      const response = await deleteJobProfile(selectedJobProfile);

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

  const onToggleStatus = (jobProfile: ApiJobProfile) => {
    setSelectedJobProfile(jobProfile);
    setIsStatusModalOpen(true);
  };

  const onToggleStatusConfirm = async () => {
    if (!selectedJobProfile) {
      return;
    }

    setIsStatusLoading(true);
    const response = selectedJobProfile.deactivatedAt
      ? await activateJobProfile(selectedJobProfile.jobProfileId)
      : await deactivateJobProfile(selectedJobProfile.jobProfileId);

    if (response.success) {
      toast.success(getApiMessage(response));
      handleOnClose();
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsStatusLoading(false);
  };

  const columns = getJobProfileColumns(
    ({ jobProfileId }) => router.push(getJobProfileQuestionsPath(jobProfileId)),
    onEdit,
    onDelete,
    onToggleStatus,
  );

  const table = useTable<ApiJobProfile>(response?.data || [], columns);

  const statusModalLabel = selectedJobProfile?.deactivatedAt
    ? "Activate"
    : "Deactivate";
  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add Job Profile"
        subtitle="Manage job profiles here"
        onAdd={openModal}
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<ApiJobProfile> table={table} errorMessage={errorMessage} />

      <JobProfileModal
        key={modalKey}
        defaultValues={selectedJobProfile}
        isOpen={isOpen}
        onClose={handleOnClose}
      />
      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this job profile?"
        subtitle="Are you sure you want to delete this job profile?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />

      <ConfirmModal
        title={`${statusModalLabel} this job profile?`}
        subtitle={`Are you sure you want to ${statusModalLabel.toLowerCase()} this job profile?`}
        confirmLabel={statusModalLabel}
        isOpen={isStatusModalOpen}
        onClose={handleOnClose}
        onConfirm={onToggleStatusConfirm}
        variant={selectedJobProfile?.deactivatedAt ? "default" : "destructive"}
        isLoading={isStatusLoading}
      />
    </div>
  );
}
