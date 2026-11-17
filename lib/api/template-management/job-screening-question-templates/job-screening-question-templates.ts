"use server";

import {
  ApiJobScreeningQuestionTemplate,
  jobScreeningQuestionTemplateApiSchema,
} from "@/lib/schemas/template-management/job-screening-question-template";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobScreeningQuestionTemplateById(
  jobScreeningQuestionTemplateId: string,
): Promise<ApiResponse<ApiJobScreeningQuestionTemplate>> {
  try {
    const response = await serverApi({
      path: `/job-screening-question-templates/${jobScreeningQuestionTemplateId}`,
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionTemplateApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
