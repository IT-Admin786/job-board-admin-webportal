"use server";

import { JOB_SCREENING_QUESTIONS_FETCH_LIMIT } from "@/lib/constants/jobs-and-applications";
import {
  jobScreeningQuestionOptionApiDataSchema,
  JobScreeningQuestionOptionData,
} from "@/lib/schemas/jobs-and-applications";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobScreeningQuestionOptions(
  jobScreeningQuestionId: string,
): Promise<ApiPaginationResponse<JobScreeningQuestionOptionData>> {
  try {
    const response = await serverApi({
      path: "/job-screening-question-options",
      query: {
        jobScreeningQuestionId,
        limit: JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
      },
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionOptionApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
