"use client";

import { useQuery } from "@tanstack/react-query";
import { Control, useWatch } from "react-hook-form";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLegend } from "@/components/ui/field";

import { getStaffsClient } from "@/lib/api/auth/staffs";
import { getSchoolsClient } from "@/lib/api/district-and-school";
import { getJobCategoryById } from "@/lib/api/master-management";
import { DateFormat } from "@/lib/constants";
import {
  JOB_CONTRACT_TYPE_OPTIONS,
  JOB_PAYMENT_CYCLE_OPTIONS,
  JOB_SHOW_PAY_BY_OPTIONS,
} from "@/lib/constants/jobs-and-applications";
import {
  JobCompensation,
  JobDescription,
  JobDetails,
} from "@/lib/schemas/jobs-and-applications";
import { SelectOption } from "@/lib/types";
import {
  getAddressLabel,
  getFullName,
  safeDateFormat,
  stripHtml,
} from "@/lib/utils";
import { getJobStatusBadgeVariant } from "@/lib/utils/jobs-and-applications";

interface JobReviewStepProps {
  detailControl: Control<JobDetails>;
  descriptionControl: Control<JobDescription>;
  compensationControl: Control<JobCompensation>;
}

interface ReviewItemProps {
  label: string;
  value?: React.ReactNode;
}

function ReviewItem({ label, value }: ReviewItemProps) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm">{value ?? "-"}</p>
    </div>
  );
}

interface ReviewHtmlItemProps {
  label: string;
  html?: string | null;
}

function ReviewHtmlItem({ label, html }: ReviewHtmlItemProps) {
  if (!html || stripHtml(html).length === 0) {
    return <ReviewItem label={label} />;
  }

  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <div
        className="tiptap text-sm"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

function getOptionLabel(
  options: SelectOption[],
  value?: string | number | null,
) {
  return options.find((option) => option.value === value)?.label;
}

export function JobReviewStep({
  detailControl,
  descriptionControl,
  compensationControl,
}: JobReviewStepProps) {
  const details = useWatch({ control: detailControl });
  const description = useWatch({ control: descriptionControl });
  const compensation = useWatch({ control: compensationControl });

  const { data: jobCategory } = useQuery({
    queryKey: ["job-review-category", details.jobCategoryId],
    queryFn: async () => {
      const response = await getJobCategoryById(
        details.jobCategoryId as string,
      );
      return response.data;
    },
    enabled: Boolean(details.jobCategoryId),
  });

  const { data: schools } = useQuery({
    queryKey: ["job-review-schools"],
    queryFn: async () => {
      const response = await getSchoolsClient({ limit: "100" });
      return response.data ?? [];
    },
    enabled: Boolean(details.schoolId),
  });

  const { data: staffs } = useQuery({
    queryKey: ["job-review-staffs"],
    queryFn: async () => {
      const response = await getStaffsClient({ limit: "100" });
      return response.data ?? [];
    },
    enabled: Boolean(details.staffManagerId),
  });

  const school = schools?.find(
    (school) => school.schoolId === details.schoolId,
  );
  const staff = staffs?.find(
    (staff) => staff.staffId === details.staffManagerId,
  );

  const payRange =
    compensation.minPay || compensation.maxPay
      ? `$${compensation.minPay ?? 0} - $${compensation.maxPay ?? 0}`
      : undefined;

  return (
    <div className="col-span-12 flex flex-col gap-4">
      <FieldLegend>
        Job Review
        <p className="text-muted-foreground text-sm">Review the job details</p>
      </FieldLegend>

      <Card>
        <CardHeader>
          <CardTitle>Job Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <ReviewItem label="Title" value={details.title} />
          <ReviewItem label="Category" value={jobCategory?.name} />
          <ReviewItem label="School" value={school?.name} />
          <ReviewItem
            label="Location"
            value={
              school?.address ? getAddressLabel(school.address) : undefined
            }
          />
          <ReviewItem
            label="Staff Manager"
            value={
              staff ? getFullName(staff.firstName, staff.lastName) : undefined
            }
          />
          <ReviewItem
            label="Number of Positions"
            value={details.noOfPositions}
          />
          <ReviewItem
            label="Status"
            value={
              details.status && (
                <Badge
                  variant={getJobStatusBadgeVariant(details.status)}
                  className="capitalize"
                >
                  {details.status}
                </Badge>
              )
            }
          />
          <ReviewItem
            label="Expires On"
            value={safeDateFormat(
              new Date(String(details.expiresAt)),
              DateFormat.DATE,
            )}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Job Description</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <ReviewHtmlItem label="Description" html={description.description} />
          <ReviewHtmlItem
            label="Responsibilities"
            html={description.responsibilities}
          />
          <ReviewHtmlItem
            label="Requirements"
            html={description.requirements}
          />
          <ReviewHtmlItem label="Benefits" html={description.benefits} />
          <ReviewHtmlItem
            label="Preferred Qualifications"
            html={description.preferredQualifications}
          />
          <ReviewItem
            label="Expected Hours"
            value={description.expectedHours as number | null | undefined}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Compensation</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <ReviewItem
            label="Contract Type"
            value={getOptionLabel(
              JOB_CONTRACT_TYPE_OPTIONS,
              compensation.contractType,
            )}
          />
          <ReviewItem
            label="Payment Cycle"
            value={getOptionLabel(
              JOB_PAYMENT_CYCLE_OPTIONS,
              compensation.paymentCycle,
            )}
          />
          <ReviewItem
            label="Pay Range"
            value={compensation.doNotDisclosePay ? "Not disclosed" : payRange}
          />
          <ReviewItem
            label="Display Pay As"
            value={getOptionLabel(
              JOB_SHOW_PAY_BY_OPTIONS,
              compensation.showPayBy,
            )}
          />
        </CardContent>
      </Card>
    </div>
  );
}
