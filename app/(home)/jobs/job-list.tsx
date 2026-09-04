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
import { Badge } from "@/components/ui/badge";

import { deleteJob } from "@/lib/api/job-and-applications/jobs/jobs-client";
import { PATHS } from "@/lib/constants";
import { ApiJob } from "@/lib/schemas/jobs-and-applications";
import { ActionOption } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";
import {
  getJobStatusBadgeVariant,
  getJobUpdateLink,
} from "@/lib/utils/jobs-and-applications";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

interface JobListProps {
  response: ApiPaginationResponse<ApiJob[]>;
}

export function JobList({ response }: JobListProps) {
  const [selectedJob, setSelectedRole] = useState<ApiJob>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");

  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const onEdit = (role: ApiJob) => {
    router.push(getJobUpdateLink(role.jobId));
  };

  const onDelete = (role: ApiJob) => {
    setSelectedRole(role);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedJob) {
      const response = await deleteJob(selectedJob);

      if (response.success) {
        toast.success(response.message);
        handleOnClose();
        router.refresh();
      } else {
        toast.error(response.message);
      }
    }
    setIsDeleteLoading(false);
  };

  const columns = getRoleColumns(onEdit, onDelete);

  const table = useTable<ApiJob>(response?.data || [], columns);

  const handleOnClose = () => {
    setIsDeleteModalOpen(false);
    setSelectedRole(undefined);
  };

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage jobs here"
        addLabel="Create Job"
        onAdd={() => {
          router.push(PATHS.JOBS_AND_APPLICATIONS.JOB_CREATE);
        }}
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<ApiJob> table={table} errorMessage={errorMessage} />

      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this Role?"
        subtitle="Are you sure you want to delete this Role?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </div>
  );
}

function getRoleColumns(
  onEdit: (role: ApiJob) => void,
  onDelete: (role: ApiJob) => void,
): ColumnDef<ApiJob>[] {
  return [
    {
      accessorKey: "title",
      header: "Title",
      enableSorting: true,
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => {
        return row.getValue("description") || "(no description)";
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      enableSorting: false,
      cell: ({ row }) => {
        return (
          <Badge
            variant={getJobStatusBadgeVariant(row.original?.status)}
            className="capitalize"
          >
            {row.getValue("status")}
          </Badge>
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
