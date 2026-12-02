import { Route } from "next";

import { PATHS } from "@/lib/constants";

export function getJobProfileQuestionsPath(jobProfileId: string) {
  return PATHS.JOBS_AND_APPLICATIONS.JOB_PROFILE_QUESTIONS.replace(
    ":id",
    jobProfileId,
  ) as Route;
}
