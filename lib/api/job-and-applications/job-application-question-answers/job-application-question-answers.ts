"use server";

import {
  ApiJobApplicationQuestionAnswer,
  jobApplicationQuestionAnswerApiDataSchema,
} from "@/lib/schemas/jobs-and-applications";
import { JobApplicationQuestionAnswerQueryParams } from "@/lib/types/api/job-application-question-answer";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobApplicationQuestionAnswers(
  query: JobApplicationQuestionAnswerQueryParams,
): Promise<ApiPaginationResponse<ApiJobApplicationQuestionAnswer[]>> {
  try {
    const response = await serverApi({
      path: "/job-application-question-answers",
      query,
    });

    return {
      ...response,
      data: response?.data
        ? jobApplicationQuestionAnswerApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
