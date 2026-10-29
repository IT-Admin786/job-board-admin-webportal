import {
  ApiJobScreeningQuestionType,
  jobScreeningQuestionTypeApiDataSchema,
  jobScreeningQuestionTypeApiSchema,
  JobScreeningQuestionTypeData,
  JobScreeningQuestionTypeFormValues,
} from "@/lib/schemas/jobs-and-applications/job-screening-question-type";
import { RequestMethod } from "@/lib/types/api";
import { JobScreeningQuestionTypePutPayload } from "@/lib/types/api/job-screening-question-type";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function getJobScreeningQuestionTypesClient(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<JobScreeningQuestionTypeData>> {
  try {
    const response = await api({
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
    return handleApiError(e);
  }
}

export async function getJobScreeningQuestionTypeByIdClient(
  jobScreeningQuestionTypeId: string,
): Promise<ApiResponse<ApiJobScreeningQuestionType>> {
  try {
    const response = await api<ApiJobScreeningQuestionType>({
      path: `/job-screening-question-types/${jobScreeningQuestionTypeId}`,
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionTypeApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createJobScreeningQuestionType(
  payload: JobScreeningQuestionTypeFormValues,
): Promise<ApiResponse<JobScreeningQuestionTypeFormValues>> {
  try {
    return await api<JobScreeningQuestionTypeFormValues>({
      path: "/job-screening-question-types",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateJobScreeningQuestionType(
  payload: JobScreeningQuestionTypePutPayload,
): Promise<ApiResponse<JobScreeningQuestionTypeFormValues>> {
  try {
    return await api<Partial<JobScreeningQuestionTypeFormValues>>({
      path: `/job-screening-question-types/${payload.jobScreeningQuestionTypeId}`,
      method: RequestMethod.PUT,
      body: payload.jobScreeningQuestionType,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobScreeningQuestionType(
  jobScreeningQuestionType: ApiJobScreeningQuestionType,
): Promise<ApiResponse<ApiJobScreeningQuestionType>> {
  try {
    return await api<ApiJobScreeningQuestionType>({
      path: `/job-screening-question-types/${jobScreeningQuestionType.jobScreeningQuestionTypeId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateJobScreeningQuestionType(
  jobScreeningQuestionTypeId: string,
): Promise<ApiResponse<ApiJobScreeningQuestionType>> {
  try {
    return await api<ApiJobScreeningQuestionType>({
      path: `/job-screening-question-types/${jobScreeningQuestionTypeId}/activate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateJobScreeningQuestionType(
  jobScreeningQuestionTypeId: string,
): Promise<ApiResponse<ApiJobScreeningQuestionType>> {
  try {
    return await api<ApiJobScreeningQuestionType>({
      path: `/job-screening-question-types/${jobScreeningQuestionTypeId}/deactivate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
