import { Route } from "next";

import { PATHS } from "@/lib/constants";
import {
  ApiJobScreeningQuestionTemplateGroupDetail,
  JobScreeningQuestionTemplateGroupFormValues,
} from "@/lib/schemas/template-management/job-screening-question-template-group";

export function getJobScreeningQuestionTemplateGroupUpdateLink(
  jobScreeningQuestionTemplateGroupId: string,
) {
  return PATHS.TEMPLATE_MANAGEMENT.JOB_SCREENING_QUESTION_TEMPLATE_GROUP_UPDATE.replace(
    ":id",
    jobScreeningQuestionTemplateGroupId,
  ) as Route;
}

export function toJobScreeningQuestionTemplateGroupFormValues({
  jobProfileId,
  name,
  description,
  items,
}: ApiJobScreeningQuestionTemplateGroupDetail): JobScreeningQuestionTemplateGroupFormValues {
  return {
    jobProfileId,
    name,
    description: description ?? "",
    jobScreeningQuestionTemplateIds: items.map(
      ({ jobScreeningQuestionTemplateId }) => jobScreeningQuestionTemplateId,
    ),
  };
}
