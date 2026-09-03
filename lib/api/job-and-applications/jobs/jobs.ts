"use server";

import { ApiJob, jobApiDataSchema } from "@/lib/schemas/jobs-and-applications";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

type GetJobParams = {
  search?: string;
  page?: string;
  limit?: string;
  status?: string;
};

export async function getJobs(
  query: GetJobParams,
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
