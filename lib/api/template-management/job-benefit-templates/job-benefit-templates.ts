"use server";

import {
  ApiJobBenefitTemplate,
  jobBenefitTemplateApiDataSchema,
  jobBenefitTemplateApiSchema,
  JobBenefitTemplateData,
} from "@/lib/schemas/template-management/job-benefit-template";
import { debugLog, handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobBenefitTemplates(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<JobBenefitTemplateData>> {
  try {
    const response = await serverApi({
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
    debugLog.info("error", e);
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}

export async function getJobBenefitTemplateById(
  jobBenefitTemplateId: string,
): Promise<ApiResponse<ApiJobBenefitTemplate>> {
  try {
    const response = await serverApi({
      path: `/job-benefit-templates/${jobBenefitTemplateId}`,
    });

    return {
      ...response,
      data: response.data
        ? jobBenefitTemplateApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
