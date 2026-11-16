import {
  ApiJobScreeningQuestionTemplate,
  jobScreeningQuestionTemplateApiDataSchema,
  jobScreeningQuestionTemplateApiSchema,
  JobScreeningQuestionTemplateData,
} from "@/lib/schemas/template-management/job-screening-question-template";
import { RequestMethod } from "@/lib/types/api";
import {
  JobScreeningQuestionOptionTemplateCreatePayload,
  JobScreeningQuestionOptionTemplatePutPayload,
  JobScreeningQuestionTemplateCreatePayload,
  JobScreeningQuestionTemplatePutPayload,
  JobScreeningQuestionTemplateQueryParams,
  JobScreeningTemplateIdealAnswerCreatePayload,
} from "@/lib/types/api/job-screening-question-template";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function getJobScreeningQuestionTemplatesClient(
  query: JobScreeningQuestionTemplateQueryParams,
): Promise<ApiPaginationResponse<JobScreeningQuestionTemplateData>> {
  try {
    const response = await api({
      path: "/job-screening-question-templates",
      query,
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionTemplateApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createJobScreeningQuestionTemplate(
  payload: JobScreeningQuestionTemplateCreatePayload,
): Promise<ApiResponse<ApiJobScreeningQuestionTemplate>> {
  try {
    const response = await api({
      path: "/job-screening-question-templates",
      method: RequestMethod.POST,
      body: payload,
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionTemplateApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateJobScreeningQuestionTemplate(
  payload: JobScreeningQuestionTemplatePutPayload,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-screening-question-templates/${payload.jobScreeningQuestionTemplateId}`,
      method: RequestMethod.PUT,
      body: payload.jobScreeningQuestionTemplate,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobScreeningQuestionTemplate(
  jobScreeningQuestionTemplateId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-screening-question-templates/${jobScreeningQuestionTemplateId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createJobScreeningQuestionOptionTemplate(
  payload: JobScreeningQuestionOptionTemplateCreatePayload,
): Promise<ApiResponse> {
  try {
    return await api({
      path: "/job-screening-question-option-templates",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateJobScreeningQuestionOptionTemplate({
  jobScreeningQuestionOptionTemplateId,
  label,
}: JobScreeningQuestionOptionTemplatePutPayload): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-screening-question-option-templates/${jobScreeningQuestionOptionTemplateId}`,
      method: RequestMethod.PUT,
      body: { label },
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobScreeningQuestionOptionTemplate(
  jobScreeningQuestionOptionTemplateId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-screening-question-option-templates/${jobScreeningQuestionOptionTemplateId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createJobScreeningTemplateIdealAnswer(
  payload: JobScreeningTemplateIdealAnswerCreatePayload,
): Promise<ApiResponse> {
  try {
    return await api({
      path: "/job-screening-template-ideal-answers",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobScreeningTemplateIdealAnswer(
  jobScreeningTemplateIdealAnswerId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-screening-template-ideal-answers/${jobScreeningTemplateIdealAnswerId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
