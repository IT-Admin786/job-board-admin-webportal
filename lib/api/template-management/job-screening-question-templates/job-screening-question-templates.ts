"use server";

import {
  ApiJobScreeningQuestionTemplate,
  jobScreeningQuestionTemplateApiDataSchema,
  jobScreeningQuestionTemplateApiSchema,
  JobScreeningQuestionTemplateData,
} from "@/lib/schemas/template-management/job-screening-question-template";
import { debugLog, handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobScreeningQuestionTemplates(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<JobScreeningQuestionTemplateData>> {
  try {
    const response = await serverApi({
      path: "/job-screening-question-templates",
      query,
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionTemplateApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    debugLog.info("error", e);
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}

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
