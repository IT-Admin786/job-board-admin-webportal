import { VariantProps } from "class-variance-authority";
import { Route } from "next";

import { BADGE_VARIANTS, PATHS } from "@/lib/constants";
import { ApiJobApplication } from "@/lib/schemas/jobs-and-applications";
import { JobApplicationStatusEnum } from "@/lib/types/jobs-and-applications";

export function getJobApplicationStatusBadgeVariant(
  status?: JobApplicationStatusEnum | null,
): VariantProps<typeof BADGE_VARIANTS>["variant"] {
  switch (status) {
    case JobApplicationStatusEnum.HIRED:
      return "success";
    case JobApplicationStatusEnum.SHORTLISTED:
      return "default";
    case JobApplicationStatusEnum.REJECTED:
      return "destructive";
    default:
      return "secondary";
  }
}

export function getJobApplicationDetailLink(jobApplicationId: string) {
  return PATHS.JOBS_AND_APPLICATIONS.JOB_APPLICATION_DETAIL.replace(
    ":id",
    jobApplicationId,
  ) as Route;
}

export function getJobApplicantFullName(
  jobApplication: Pick<
    ApiJobApplication,
    "firstName" | "middleName" | "lastName"
  >,
) {
  return [
    jobApplication.firstName,
    jobApplication.middleName,
    jobApplication.lastName,
  ]
    .filter(Boolean)
    .join(" ");
}
