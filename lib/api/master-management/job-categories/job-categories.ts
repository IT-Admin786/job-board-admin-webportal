"use server";

import {
  jobCategoryApiDataSchema,
  JobCategoryData,
} from "@/lib/schemas/master-management/job-category";
import { debugLog } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

type GetJobCategoriesParams = {
  search?: string;
  page?: string;
  limit?: string;
  status?: string;
};

export async function getJobCategories(
  query: GetJobCategoriesParams,
): Promise<ApiPaginationResponse<JobCategoryData>> {
  try {
    const response = await serverApi({
      path: "/admin/job-categories",
      query,
    });

    return {
      ...response,
      data: response.data ? jobCategoryApiDataSchema.parse(response.data) : [],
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
