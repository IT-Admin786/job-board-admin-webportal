"use server";

import {
  ApiJobScreeningQuestionTemplateGroupDetail,
  jobScreeningQuestionTemplateGroupApiDataSchema,
  JobScreeningQuestionTemplateGroupData,
  jobScreeningQuestionTemplateGroupDetailApiSchema,
} from "@/lib/schemas/template-management/job-screening-question-template-group";
import { debugLog, handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobScreeningQuestionTemplateGroups(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<JobScreeningQuestionTemplateGroupData>> {
  try {
    const response = await serverApi({
      path: "/job-screening-question-template-groups",
      query,
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionTemplateGroupApiDataSchema.parse(response.data)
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

export async function getJobScreeningQuestionTemplateGroupById(
  jobScreeningQuestionTemplateGroupId: string,
): Promise<ApiResponse<ApiJobScreeningQuestionTemplateGroupDetail>> {
  try {
    const response = await serverApi({
      path: `/job-screening-question-template-groups/${jobScreeningQuestionTemplateGroupId}`,
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionTemplateGroupDetailApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
