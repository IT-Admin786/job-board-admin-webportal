import {
  ApiJobScreeningQuestionTemplateGroup,
  ApiJobScreeningQuestionTemplateGroupDetail,
  jobScreeningQuestionTemplateGroupApiSchema,
  jobScreeningQuestionTemplateGroupDetailApiSchema,
} from "@/lib/schemas/template-management/job-screening-question-template-group";
import { RequestMethod } from "@/lib/types/api";
import {
  JobScreeningQuestionTemplateGroupCreatePayload,
  JobScreeningQuestionTemplateGroupItemCreatePayload,
  JobScreeningQuestionTemplateGroupPutPayload,
} from "@/lib/types/api/job-screening-question-template-group";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function getJobScreeningQuestionTemplateGroupByIdClient(
  jobScreeningQuestionTemplateGroupId: string,
): Promise<ApiResponse<ApiJobScreeningQuestionTemplateGroupDetail>> {
  try {
    const response = await api({
      path: `/job-screening-question-template-groups/${jobScreeningQuestionTemplateGroupId}`,
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionTemplateGroupDetailApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createJobScreeningQuestionTemplateGroup(
  payload: JobScreeningQuestionTemplateGroupCreatePayload,
): Promise<ApiResponse<ApiJobScreeningQuestionTemplateGroup>> {
  try {
    const response = await api({
      path: "/job-screening-question-template-groups",
      method: RequestMethod.POST,
      body: payload,
    });

    return {
      ...response,
      data: response.data
        ? jobScreeningQuestionTemplateGroupApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateJobScreeningQuestionTemplateGroup(
  payload: JobScreeningQuestionTemplateGroupPutPayload,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-screening-question-template-groups/${payload.jobScreeningQuestionTemplateGroupId}`,
      method: RequestMethod.PUT,
      body: payload.jobScreeningQuestionTemplateGroup,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobScreeningQuestionTemplateGroup(
  jobScreeningQuestionTemplateGroupId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-screening-question-template-groups/${jobScreeningQuestionTemplateGroupId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createJobScreeningQuestionTemplateGroupItem(
  payload: JobScreeningQuestionTemplateGroupItemCreatePayload,
): Promise<ApiResponse> {
  try {
    return await api({
      path: "/job-screening-question-template-group-items",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobScreeningQuestionTemplateGroupItem(
  jobScreeningQuestionTemplateGroupItemId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-screening-question-template-group-items/${jobScreeningQuestionTemplateGroupItemId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
