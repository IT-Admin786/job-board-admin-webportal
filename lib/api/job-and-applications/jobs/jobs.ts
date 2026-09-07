"use server";

import {
  ApiJob,
  jobApiDataSchema,
  jobApiSchema,
} from "@/lib/schemas/jobs-and-applications";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobs(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiJob[]>> {
  try {
    const response = await serverApi({ path: "/jobs", query });

    return {
      ...response,
      data: response?.data ? jobApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getJob(jobId: string): Promise<ApiResponse<ApiJob>> {
  try {
    const response = await serverApi({ path: `/jobs/${jobId}` });

    console.log(response);
    return {
      ...response,
      data: response?.data ? jobApiSchema.parse(response.data) : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
