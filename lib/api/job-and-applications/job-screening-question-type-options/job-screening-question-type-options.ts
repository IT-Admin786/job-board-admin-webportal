"use server";

import {
  jobScreeningQuestionTypeOptionApiDataSchema,
  JobScreeningQuestionTypeOptionData,
  JobScreeningQuestionTypeOptionQueryParams,
} from "@/lib/schemas/jobs-and-applications/job-screening-question-type-option";
import { debugLog } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobScreeningQuestionTypeOptions(
  query: JobScreeningQuestionTypeOptionQueryParams,
): Promise<ApiPaginationResponse<JobScreeningQuestionTypeOptionData>> {
  try {
    const response = await serverApi({
      path: "/job-screening-question-type-options",
      query,
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionTypeOptionApiDataSchema.parse(response.data)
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
