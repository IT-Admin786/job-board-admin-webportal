import {
  ApiJobScreeningQuestion,
  jobScreeningQuestionApiSchema,
} from "@/lib/schemas/jobs-and-applications";
import { RequestMethod } from "@/lib/types/api";
import {
  JobScreeningQuestionCreatePayload,
  JobScreeningQuestionPutPayload,
} from "@/lib/types/api/job-screening-question";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createJobScreeningQuestion(
  payload: JobScreeningQuestionCreatePayload,
): Promise<ApiResponse<ApiJobScreeningQuestion>> {
  try {
    const response = await api<JobScreeningQuestionCreatePayload>({
      path: "/job-screening-questions",
      method: RequestMethod.POST,
      body: payload,
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateJobScreeningQuestion(
  payload: JobScreeningQuestionPutPayload,
): Promise<ApiResponse<ApiJobScreeningQuestion>> {
  try {
    const response = await api({
      path: `/job-screening-questions/${payload.jobScreeningQuestionId}`,
      method: RequestMethod.PUT,
      body: payload.jobScreeningQuestion,
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobScreeningQuestion(
  jobScreeningQuestionId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-screening-questions/${jobScreeningQuestionId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
