import { VariantProps } from "class-variance-authority";
import { Route } from "next";

import { BADGE_VARIANTS, PATHS } from "@/lib/constants";
import { JobStatusEnum } from "@/lib/types/jobs-and-applications";
import { formatMoney } from "@/lib/utils";

export function getJobStatusBadgeVariant(
  status?: JobStatusEnum | null,
): VariantProps<typeof BADGE_VARIANTS>["variant"] {
  switch (status) {
    case JobStatusEnum.OPEN:
      return "success";
    case JobStatusEnum.ClOSED:
      return "destructive";
    default:
      return "secondary";
  }
}

export function getJobUpdateLink(jobId: string) {
  return PATHS.JOBS_AND_APPLICATIONS.JOB_UPDATE.replace(":id", jobId) as Route;
}

export function getIsJobPostedOnRequired(
  status: JobStatusEnum | null | undefined,
) {
  return JobStatusEnum.PENDING !== status;
}

export function getJobPayRange(
  minPay?: number | null,
  maxPay?: number | null,
): string | undefined {
  if (!minPay && !maxPay) {
    return "-";
  }

  if (minPay && maxPay) {
    return `${formatMoney(minPay)} - ${formatMoney(maxPay)}`;
  }

  return formatMoney((minPay || maxPay) as number);
}
