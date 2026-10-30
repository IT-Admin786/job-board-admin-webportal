"use server";

import { JOB_SCREENING_QUESTIONS_FETCH_LIMIT } from "@/lib/constants/jobs-and-applications";
import {
  jobScreeningQuestionApiDataSchema,
  JobScreeningQuestionData,
} from "@/lib/schemas/jobs-and-applications";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobScreeningQuestions(
  jobId: string,
): Promise<ApiPaginationResponse<JobScreeningQuestionData>> {
  try {
    const response = await serverApi({
      path: "/job-screening-questions",
      query: { jobId, limit: JOB_SCREENING_QUESTIONS_FETCH_LIMIT },
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
