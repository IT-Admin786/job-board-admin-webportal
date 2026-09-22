"use server";

import {
  ApiJobApplication,
  jobApplicationApiDataSchema,
  jobApplicationApiSchema,
} from "@/lib/schemas/jobs-and-applications";
import { JobApplicationQueryParams } from "@/lib/types/api/job-application";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobApplications(
  query: JobApplicationQueryParams,
): Promise<ApiPaginationResponse<ApiJobApplication[]>> {
  try {
    const response = await serverApi({ path: "/job-applications", query });

    return {
      ...response,
      data: response?.data
        ? jobApplicationApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getJobApplication(
  jobApplicationId: string,
): Promise<ApiResponse<ApiJobApplication>> {
  try {
    const response = await serverApi({
      path: `/job-applications/${jobApplicationId}`,
    });

    return {
      ...response,
      data: response?.data
        ? jobApplicationApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
