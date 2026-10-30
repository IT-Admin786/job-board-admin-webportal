"use server";

import {
  jobScreeningQuestionTypeApiDataSchema,
  JobScreeningQuestionTypeData,
} from "@/lib/schemas/jobs-and-applications/job-screening-question-type";
import { debugLog } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobScreeningQuestionTypes(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<JobScreeningQuestionTypeData>> {
  try {
    const response = await serverApi({
      path: "/job-screening-question-types",
      query,
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionTypeApiDataSchema.parse(response.data)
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
