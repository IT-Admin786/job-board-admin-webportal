import {
  ApiJobScreeningQuestionTypeOption,
  JobScreeningQuestionTypeOptionFormValues,
} from "@/lib/schemas/jobs-and-applications/job-screening-question-type-option";
import { RequestMethod } from "@/lib/types/api";
import { JobScreeningQuestionTypeOptionPutPayload } from "@/lib/types/api/job-screening-question-type-option";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createJobScreeningQuestionTypeOption(
  payload: JobScreeningQuestionTypeOptionFormValues,
): Promise<ApiResponse<JobScreeningQuestionTypeOptionFormValues>> {
  try {
    return await api<JobScreeningQuestionTypeOptionFormValues>({
      path: "/job-screening-question-type-options",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateJobScreeningQuestionTypeOption(
  payload: JobScreeningQuestionTypeOptionPutPayload,
): Promise<ApiResponse<JobScreeningQuestionTypeOptionFormValues>> {
  try {
    return await api<Partial<JobScreeningQuestionTypeOptionFormValues>>({
      path: `/job-screening-question-type-options/${payload.jobScreeningQuestionTypeOptionId}`,
      method: RequestMethod.PUT,
      body: payload.jobScreeningQuestionTypeOption,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobScreeningQuestionTypeOption(
  jobScreeningQuestionTypeOptionId: string,
): Promise<ApiResponse<ApiJobScreeningQuestionTypeOption>> {
  try {
    return await api<ApiJobScreeningQuestionTypeOption>({
      path: `/job-screening-question-type-options/${jobScreeningQuestionTypeOptionId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateJobScreeningQuestionTypeOption(
  jobScreeningQuestionTypeOptionId: string,
): Promise<ApiResponse<ApiJobScreeningQuestionTypeOption>> {
  try {
    return await api<ApiJobScreeningQuestionTypeOption>({
      path: `/job-screening-question-type-options/${jobScreeningQuestionTypeOptionId}/activate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateJobScreeningQuestionTypeOption(
  jobScreeningQuestionTypeOptionId: string,
): Promise<ApiResponse<ApiJobScreeningQuestionTypeOption>> {
  try {
    return await api<ApiJobScreeningQuestionTypeOption>({
      path: `/job-screening-question-type-options/${jobScreeningQuestionTypeOptionId}/deactivate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
