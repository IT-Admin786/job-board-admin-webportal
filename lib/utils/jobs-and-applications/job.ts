import { VariantProps } from "class-variance-authority";
import { Route } from "next";

import { BADGE_VARIANTS, PATHS } from "@/lib/constants";
import { JOB_SCREENING_YES_NO_ANSWER_OPTIONS } from "@/lib/constants/jobs-and-applications";
import { SelectOption } from "@/lib/types";
import {
  JobScreeningResponseTypeEnum,
  JobStatusEnum,
} from "@/lib/types/jobs-and-applications";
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
): string {
  if (!minPay && !maxPay) {
    return "-";
  }

  if (minPay && maxPay) {
    return `${formatMoney(minPay)} - ${formatMoney(maxPay)}`;
  }

  return formatMoney(minPay || maxPay || 0);
}

export function getJobScreeningAnswerOptions(
  responseType: JobScreeningResponseTypeEnum,
  options?: string[] | null,
): SelectOption[] {
  if (responseType === JobScreeningResponseTypeEnum.RADIO) {
    return (options ?? []).map((option) => ({
      value: option,
      label: option,
    }));
  }
  return JOB_SCREENING_YES_NO_ANSWER_OPTIONS;
}
