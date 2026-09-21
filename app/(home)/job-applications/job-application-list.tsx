"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Eye, SquarePen } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  ActionMenu,
  CommonPagination,
  CommonTable,
  StatusFilter,
  TableHeader,
} from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { JobApplicationStatusModal } from "@/app/(home)/job-applications/job-application-status-modal";

import { DateFormat } from "@/lib/constants";
import { JOB_APPLICATION_STATUS_OPTIONS } from "@/lib/constants/jobs-and-applications";
import { ApiJobApplication } from "@/lib/schemas/jobs-and-applications";
import { ActionOption } from "@/lib/types";
import { getApiMessage, safeDateFormat } from "@/lib/utils";
import {
  getJobApplicantFullName,
  getJobApplicationDetailLink,
  getJobApplicationStatusBadgeVariant,
} from "@/lib/utils/jobs-and-applications";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

interface JobApplicationListProps {
  response: ApiPaginationResponse<ApiJobApplication[]>;
}

export function JobApplicationList({ response }: JobApplicationListProps) {
  const [selectedJobApplication, setSelectedJobApplication] =
    useState<ApiJobApplication>();
  const [isStatusModalOpen, setIsStatusModalOpen] = useState<boolean>(false);

  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");

  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const onView = (jobApplication: ApiJobApplication) => {
    router.push(getJobApplicationDetailLink(jobApplication.jobApplicationId));
  };

  const onUpdateStatus = (jobApplication: ApiJobApplication) => {
    setSelectedJobApplication(jobApplication);
    setIsStatusModalOpen(true);
  };

  const handleOnClose = () => {
    setIsStatusModalOpen(false);
    setSelectedJobApplication(undefined);
  };

  const columns = getJobApplicationColumns(onView, onUpdateStatus);

  const table = useTable<ApiJobApplication>(response?.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage job applications here"
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter options={JOB_APPLICATION_STATUS_OPTIONS} />
      </TableHeader>

      <CommonTable<ApiJobApplication>
        table={table}
        errorMessage={errorMessage}
      />

      <CommonPagination total={total} page={page} limit={limit} />

      <JobApplicationStatusModal
        jobApplication={selectedJobApplication}
        isOpen={isStatusModalOpen}
        onClose={handleOnClose}
      />
    </div>
  );
}

function getJobApplicationColumns(
  onView: (jobApplication: ApiJobApplication) => void,
  onUpdateStatus: (jobApplication: ApiJobApplication) => void,
): ColumnDef<ApiJobApplication>[] {
  return [
    {
      accessorKey: "firstName",
      header: "Applicant",
      cell: ({ row }) => getJobApplicantFullName(row.original),
    },
    {
      accessorKey: "job",
      header: "Job",
      cell: ({ row }) => row.original.job?.title ?? "-",
    },
    {
      accessorKey: "primaryMobile",
      header: "Mobile",
    },
    {
      accessorKey: "status",
      header: "Status",
      enableSorting: false,
      cell: ({ row }) => {
        return (
          <Badge
            variant={getJobApplicationStatusBadgeVariant(row.original?.status)}
            className="capitalize"
          >
            {row.getValue("status")}
          </Badge>
        );
      },
    },
    {
      accessorKey: "appliedAt",
      header: "Applied On",
      cell: ({ row }) => {
        return safeDateFormat(row.original.appliedAt, DateFormat.DATE);
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const actions: ActionOption[] = [
          {
            label: "View Details",
            icon: Eye,
            onClick: () => onView(row.original),
          },
          {
            label: "Update Status",
            icon: SquarePen,
            onClick: () => onUpdateStatus(row.original),
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}
