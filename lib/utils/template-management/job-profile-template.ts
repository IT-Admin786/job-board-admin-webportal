import { Route } from "next";

import { PATHS } from "@/lib/constants";

export function getJobProfileTemplateUpdateLink(jobProfileTemplateId: string) {
  return PATHS.TEMPLATE_MANAGEMENT.JOB_PROFILE_TEMPLATE_UPDATE.replace(
    ":id",
    jobProfileTemplateId,
  ) as Route;
}
