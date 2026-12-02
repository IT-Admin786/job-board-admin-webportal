import {
  jobProfileScreeningQuestionApiDataSchema,
  jobProfileScreeningQuestionApiSchema,
  JobProfileScreeningQuestionData,
  JobProfileScreeningQuestionQueryParams,
} from "@/lib/schemas/jobs-and-applications/job-profile-screening-question";
import { RequestMethod } from "@/lib/types/api";
import {
  JobProfileScreeningQuestionPayload,
  JobProfileScreeningQuestionPutPayload,
} from "@/lib/types/api/job-profile-screening-question";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function getJobProfileScreeningQuestionsClient(
  query: JobProfileScreeningQuestionQueryParams,
): Promise<ApiPaginationResponse<JobProfileScreeningQuestionData>> {
  try {
    const response = await api({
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
    return handleApiError(e);
  }
}

export async function createJobProfileScreeningQuestion(
  payload: JobProfileScreeningQuestionPayload,
): Promise<ApiResponse<{ jobProfileScreeningQuestionId: string }>> {
  try {
    const response = await api({
      path: "/job-profile-screening-questions",
      method: RequestMethod.POST,
      body: payload,
    });

    return {
      ...response,
      data: response.data
        ? jobProfileScreeningQuestionApiSchema
            .pick({ jobProfileScreeningQuestionId: true })
            .parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateJobProfileScreeningQuestion({
  jobProfileScreeningQuestionId,
  jobProfileScreeningQuestion,
}: JobProfileScreeningQuestionPutPayload): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-profile-screening-questions/${jobProfileScreeningQuestionId}`,
      method: RequestMethod.PUT,
      body: jobProfileScreeningQuestion,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobProfileScreeningQuestion(
  jobProfileScreeningQuestionId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-profile-screening-questions/${jobProfileScreeningQuestionId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateJobProfileScreeningQuestion(
  jobProfileScreeningQuestionId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-profile-screening-questions/${jobProfileScreeningQuestionId}/activate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateJobProfileScreeningQuestion(
  jobProfileScreeningQuestionId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-profile-screening-questions/${jobProfileScreeningQuestionId}/deactivate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
