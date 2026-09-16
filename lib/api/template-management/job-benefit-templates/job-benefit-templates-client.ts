import {
  ApiJobBenefitTemplate,
  jobBenefitTemplateApiDataSchema,
  JobBenefitTemplateData,
  JobBenefitTemplateFormValues,
} from "@/lib/schemas/template-management/job-benefit-template";
import { RequestMethod } from "@/lib/types/api";
import { JobBenefitTemplatePutPayload } from "@/lib/types/api/job-benefit-template";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function getJobBenefitTemplatesClient(
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<JobBenefitTemplateData>> {
  try {
    const response = await api({
      path: "/job-benefit-templates",
      query,
    });

    return {
      ...response,
      data: response.data
        ? jobBenefitTemplateApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createJobBenefitTemplate(
  payload: JobBenefitTemplateFormValues,
): Promise<ApiResponse<JobBenefitTemplateFormValues>> {
  try {
    return await api<JobBenefitTemplateFormValues>({
      path: "/job-benefit-templates",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateJobBenefitTemplate(
  payload: JobBenefitTemplatePutPayload,
): Promise<ApiResponse<JobBenefitTemplateFormValues>> {
  try {
    return await api<Partial<JobBenefitTemplateFormValues>>({
      path: `/job-benefit-templates/${payload.jobBenefitTemplateId}`,
      method: RequestMethod.PUT,
      body: payload.jobBenefitTemplate,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobBenefitTemplate(
  jobBenefitTemplate: ApiJobBenefitTemplate,
): Promise<ApiResponse<ApiJobBenefitTemplate>> {
  try {
    return await api<ApiJobBenefitTemplate>({
      path: `/job-benefit-templates/${jobBenefitTemplate.jobBenefitTemplateId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateJobBenefitTemplate(
  jobBenefitTemplateId: string,
): Promise<ApiResponse<ApiJobBenefitTemplate>> {
  try {
    return await api<ApiJobBenefitTemplate>({
      path: `/job-benefit-templates/${jobBenefitTemplateId}/activate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateJobBenefitTemplate(
  jobBenefitTemplateId: string,
): Promise<ApiResponse<ApiJobBenefitTemplate>> {
  try {
    return await api<ApiJobBenefitTemplate>({
      path: `/job-benefit-templates/${jobBenefitTemplateId}/deactivate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
