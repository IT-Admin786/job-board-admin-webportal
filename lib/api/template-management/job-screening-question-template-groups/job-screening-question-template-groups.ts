"use server";

import {
  jobScreeningQuestionTemplateGroupApiDataSchema,
  JobScreeningQuestionTemplateGroupData,
} from "@/lib/schemas/template-management/job-screening-question-template-group";
import { debugLog } from "@/lib/utils";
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
