"use server";

import {
  ApiJobProfileTemplate,
  jobProfileTemplateApiDataSchema,
  jobProfileTemplateApiSchema,
  JobProfileTemplateData,
} from "@/lib/schemas/template-management/job-profile-template";
import { debugLog, handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobProfileTemplates(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<JobProfileTemplateData>> {
  try {
    const response = await serverApi({
      path: "/job-profile-templates",
      query,
    });

    return {
      ...response,
      data: response.data
        ? jobProfileTemplateApiDataSchema.parse(response.data)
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

export async function getJobProfileTemplateById(
  jobProfileTemplateId: string,
): Promise<ApiResponse<ApiJobProfileTemplate>> {
  try {
    const response = await serverApi({
      path: `/job-profile-templates/${jobProfileTemplateId}`,
    });

    return {
      ...response,
      data: response.data
        ? jobProfileTemplateApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
