import { Route } from "next";

import { PATHS } from "@/lib/constants";

export function getJobBenefitTemplateUpdateLink(jobBenefitTemplateId: string) {
  return PATHS.TEMPLATE_MANAGEMENT.JOB_BENEFIT_TEMPLATE_UPDATE.replace(
    ":id",
    jobBenefitTemplateId,
  ) as Route;
}
