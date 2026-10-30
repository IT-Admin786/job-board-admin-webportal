"use server";

import { JOB_SCREENING_QUESTIONS_FETCH_LIMIT } from "@/lib/constants/jobs-and-applications";
import {
  jobScreeningIdealAnswerApiDataSchema,
  JobScreeningIdealAnswerData,
} from "@/lib/schemas/jobs-and-applications";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobScreeningIdealAnswers(
  jobScreeningQuestionId: string,
): Promise<ApiPaginationResponse<JobScreeningIdealAnswerData>> {
  try {
    const response = await serverApi({
      path: "/job-screening-ideal-answers",
      query: {
        jobScreeningQuestionId,
        limit: JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
      },
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningIdealAnswerApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
