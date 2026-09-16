import {
  ApiJobProfileTemplate,
  jobProfileTemplateApiDataSchema,
  JobProfileTemplateData,
  JobProfileTemplateFormValues,
} from "@/lib/schemas/template-management/job-profile-template";
import { RequestMethod } from "@/lib/types/api";
import { JobProfileTemplatePutPayload } from "@/lib/types/api/job-profile-template";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function getJobProfileTemplatesClient(
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<JobProfileTemplateData>> {
  try {
    const response = await api({
      path: "/job-profile-templates",
      query,
    });

    console.log(response);
    return {
      ...response,
      data: response.data
        ? jobProfileTemplateApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createJobProfileTemplate(
  payload: JobProfileTemplateFormValues,
): Promise<ApiResponse<JobProfileTemplateFormValues>> {
  try {
    return await api<JobProfileTemplateFormValues>({
      path: "/job-profile-templates",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateJobProfileTemplate(
  payload: JobProfileTemplatePutPayload,
): Promise<ApiResponse<JobProfileTemplateFormValues>> {
  try {
    return await api<Partial<JobProfileTemplateFormValues>>({
      path: `/job-profile-templates/${payload.jobProfileTemplateId}`,
      method: RequestMethod.PUT,
      body: payload.jobProfileTemplate,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobProfileTemplate(
  jobProfileTemplate: ApiJobProfileTemplate,
): Promise<ApiResponse<ApiJobProfileTemplate>> {
  try {
    return await api<ApiJobProfileTemplate>({
      path: `/job-profile-templates/${jobProfileTemplate.jobProfileTemplateId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateJobProfileTemplate(
  jobProfileTemplateId: string,
): Promise<ApiResponse<ApiJobProfileTemplate>> {
  try {
    return await api<ApiJobProfileTemplate>({
      path: `/job-profile-templates/${jobProfileTemplateId}/activate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateJobProfileTemplate(
  jobProfileTemplateId: string,
): Promise<ApiResponse<ApiJobProfileTemplate>> {
  try {
    return await api<ApiJobProfileTemplate>({
      path: `/job-profile-templates/${jobProfileTemplateId}/deactivate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
