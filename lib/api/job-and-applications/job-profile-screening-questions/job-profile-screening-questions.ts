"use server";

import {
  jobProfileScreeningQuestionApiDataSchema,
  JobProfileScreeningQuestionData,
  JobProfileScreeningQuestionQueryParams,
} from "@/lib/schemas/jobs-and-applications/job-profile-screening-question";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobProfileScreeningQuestions(
  query: JobProfileScreeningQuestionQueryParams,
): Promise<ApiPaginationResponse<JobProfileScreeningQuestionData>> {
  try {
    const response = await serverApi({
      path: "/job-profile-screening-questions",
      query,
    });

    return {
      ...response,
      data: response.data
        ? jobProfileScreeningQuestionApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return { ...handleApiError(e), data: [] };
  }
}
