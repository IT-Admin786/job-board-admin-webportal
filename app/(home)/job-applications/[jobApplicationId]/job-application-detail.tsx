"use client";

import { ArrowLeft, SquarePen } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { DetailField, PageHeading } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JobApplicationScreeningAnswers } from "@/app/(home)/job-applications/[jobApplicationId]/job-application-screening-answers";
import { JobApplicationStatusModal } from "@/app/(home)/job-applications/job-application-status-modal";

import { DateFormat, PATHS } from "@/lib/constants";
import {
  JOB_CONTRACT_TYPE_OPTIONS,
  JOB_LOCATION_TYPE_OPTIONS,
  JOB_PAYMENT_CYCLE_OPTIONS,
} from "@/lib/constants/jobs-and-applications";
import {
  ApiJob,
  ApiJobApplication,
  ApiJobApplicationQuestionAnswer,
  ApiJobScreeningQuestion,
} from "@/lib/schemas/jobs-and-applications";
import { getOptionLabel, safeDateFormat } from "@/lib/utils";
import {
  getJobApplicantFullName,
  getJobApplicationStatusBadgeVariant,
  getJobPayRange,
  getJobStatusBadgeVariant,
} from "@/lib/utils/jobs-and-applications";

interface JobApplicationDetailProps {
  jobApplication: ApiJobApplication;
  screeningQuestions: ApiJobScreeningQuestion[];
  screeningAnswers: ApiJobApplicationQuestionAnswer[];
}

export function JobApplicationDetail({
  jobApplication,
  screeningQuestions,
  screeningAnswers,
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

      <JobApplicationScreeningAnswers
        screeningQuestions={screeningQuestions}
        answers={screeningAnswers}
      />

      {jobApplication.job && <JobDetailsCard job={jobApplication.job} />}

      <JobApplicationStatusModal
        jobApplication={jobApplication}
        isOpen={isStatusModalOpen}
        onClose={() => setIsStatusModalOpen(false)}
      />
    </div>
  );
}

interface JobDetailsCardProps {
  job: ApiJob;
}

function JobDetailsCard({ job }: JobDetailsCardProps) {
  const payRange = getJobPayRange(job.minPay, job.maxPay);

  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <CardTitle>Job Details</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <DetailField
          label="Title"
          value={job.title}
          className="md:col-span-2"
        />
        <DetailField
          label="Status"
          value={
            <Badge
              variant={getJobStatusBadgeVariant(job.status)}
              className="capitalize"
            >
              {job.status}
            </Badge>
          }
        />
        <DetailField
          label="Location Type"
          value={
            getOptionLabel(JOB_LOCATION_TYPE_OPTIONS, job.locationType) ?? "-"
          }
        />
        <DetailField
          label="Contract Type"
          value={
            getOptionLabel(JOB_CONTRACT_TYPE_OPTIONS, job.contractType) ?? "-"
          }
        />
        <DetailField
          label="Number of Positions"
          value={job.noOfPositions ?? "-"}
        />
        <DetailField
          label="Pay Range"
          value={job.doNotDisclosePay ? "Not disclosed" : payRange}
        />
        <DetailField
          label="Payment Cycle"
          value={
            getOptionLabel(JOB_PAYMENT_CYCLE_OPTIONS, job.paymentCycle) ?? "-"
          }
        />
        <DetailField
          label="Posted On"
          value={safeDateFormat(job.postedOn, DateFormat.DATE)}
        />
        <DetailField
          label="Expires On"
          value={safeDateFormat(job.expiresAt, DateFormat.DATE)}
        />
        <DetailField
          className="md:col-span-2"
          label="Description"
          value={job.description}
        />
      </CardContent>
    </Card>
  );
}
