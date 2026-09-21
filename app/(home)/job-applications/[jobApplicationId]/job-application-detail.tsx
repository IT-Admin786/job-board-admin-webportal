"use client";

import { ArrowLeft, SquarePen } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { DetailField, PageHeading } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { JobApplicationStatusModal } from "@/app/(home)/job-applications/job-application-status-modal";

import { DateFormat, PATHS } from "@/lib/constants";
import { ApiJobApplication } from "@/lib/schemas/jobs-and-applications";
import { safeDateFormat } from "@/lib/utils";
import {
  getJobApplicantFullName,
  getJobApplicationStatusBadgeVariant,
} from "@/lib/utils/jobs-and-applications";

interface JobApplicationDetailProps {
  jobApplication: ApiJobApplication;
}

export function JobApplicationDetail({
  jobApplication,
}: JobApplicationDetailProps) {
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const router = useRouter();

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end gap-4">
        <div>
          <Button
            variant="ghost"
            className="px-0 text-muted-foreground hover:bg-transparent"
            onClick={() =>
              router.push(PATHS.JOBS_AND_APPLICATIONS.JOB_APPLICATIONS)
            }
          >
            <ArrowLeft className="size-4" />
            Back to Job Applications
          </Button>
          <PageHeading>{getJobApplicantFullName(jobApplication)}</PageHeading>
        </div>

        <Button onClick={() => setIsStatusModalOpen(true)}>
          Update Status
          <SquarePen className="size-4" />
        </Button>
      </div>

      <Card>
        <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <DetailField label="Mobile" value={jobApplication.primaryMobile} />
          <DetailField
            label="Status"
            value={
              <Badge
                variant={getJobApplicationStatusBadgeVariant(
                  jobApplication.status,
                )}
                className="capitalize"
              >
                {jobApplication.status}
              </Badge>
            }
          />
          <DetailField
            label="Applied On"
            value={safeDateFormat(
              jobApplication.appliedAt,
              DateFormat.DATE_TIME,
            )}
          />
          <DetailField
            label="Reviewed On"
            value={safeDateFormat(
              jobApplication.reviewedAt,
              DateFormat.DATE_TIME,
            )}
          />
          <DetailField
            label="Cover Letter"
            value={jobApplication.coverLetter || "-"}
            className="md:col-span-2"
          />
          <DetailField
            label="Remark"
            value={jobApplication.remark || "-"}
            className="md:col-span-2"
          />
        </CardContent>
      </Card>

      <JobApplicationStatusModal
        jobApplication={jobApplication}
        isOpen={isStatusModalOpen}
        onClose={() => setIsStatusModalOpen(false)}
      />
    </div>
  );
}
